import 'dotenv/config'; // Load env vars
import express from 'express';
import cors from 'cors';
import cron from 'node-cron';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// --- CONFIGURATION ---
const PORT = process.env.PORT || 5005;
const WEBHOOK_URL_PROD = process.env.WEBHOOK_URL_PROD;
const WEBHOOK_URL_TEST = process.env.WEBHOOK_URL_TEST;
const N8N_API_KEY = process.env.N8N_API_KEY;
const ADMIN_SECRET = process.env.ADMIN_SECRET;

if (!WEBHOOK_URL_PROD || !ADMIN_SECRET) {
    console.error("[CONFIG] Missing required env vars! Check server/.env");
    process.exit(1);
}

// Determine directory for DB
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);// --- CACHE & STORAGE ---
const CACHE_FILE = path.join(__dirname, 'customers_cache.json');
let cache = {
    customers: [],
    meta: {
        last_sync_at: null,
        last_sync_status: "unknown", // success | failed
        last_error_message: null,
        total_records: 0
    }
};

// Load Cache on Startup
if (fs.existsSync(CACHE_FILE)) {
    try {
        const data = fs.readFileSync(CACHE_FILE, 'utf8');
        cache = JSON.parse(data);
        console.log(`[DB] Loaded ${cache.customers.length} customers.`);
    } catch (err) {
        console.error("[DB] Failed to load cache", err);
    }
}

function saveCache() {
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2));
}

// 0. Helper to add customer to cache locally
function addCustomerToCache(customer) {
    const now = new Date().toISOString();
    const newEntry = {
        partner_id: customer.id,
        name: customer.name,
        reporting_main_customer_id: customer.reporting_main_customer_id || null,
        reporting_main_customer_name: customer.reporting_main_customer_name || null,
        updated_at: now
    };

    // Check if already exists
    const index = cache.customers.findIndex(c => c.partner_id === newEntry.partner_id);
    if (index === -1) {
        cache.customers.unshift(newEntry); // Add to top
        cache.meta.total_records = cache.customers.length;
        saveCache();
    } else {
        // Update existing
        cache.customers[index] = { ...cache.customers[index], ...newEntry };
        saveCache();
    }
    return newEntry;
}

// --- SERVER SETUP ---
const app = express();
app.use(cors());
app.use(express.json());

// --- SYNC LOGIC ---
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function fetchWithRetry(url, retries = 2) { // Reduced retries default
    const delays = [2000, 5000]; // 2s, 5s (Much faster feedback)

    for (let i = 0; i <= retries; i++) {
        try {
            console.log(`[SYNC] Attempt ${i + 1}/${retries + 1}...`);
            const response = await axios.get(url, {
                timeout: 60000 // 60s timeout (n8n might be slow)
            });
            return response.data;
        } catch (err) {
            // Fail fast on client errors (4xx) - Retrying won't fix 404/403/400
            if (err.response && err.response.status >= 400 && err.response.status < 500) {
                throw err;
            }

            if (i === retries) throw err;

            const delay = delays[i] || 5000;
            console.warn(`[SYNC] Failed. Retrying in ${delay / 1000}s... Error: ${err.message}`);
            await wait(delay);
        }
    }
}

async function runSync(url = WEBHOOK_URL_PROD) {
    console.log(`[SYNC] Starting sync...`);
    const startTime = Date.now();
    const now = new Date().toISOString();

    try {
        const fetchedCustomers = await fetchWithRetry(url, 3);

        let dataToProcess = fetchedCustomers;

        // Handle wrapped response (e.g. { customers: [...] })
        if (!Array.isArray(fetchedCustomers) && fetchedCustomers.customers && Array.isArray(fetchedCustomers.customers)) {
            dataToProcess = fetchedCustomers.customers;
        }

        if (!Array.isArray(dataToProcess)) {
            throw new Error("Invalid response format: Expected array");
        }

        // Normalize Data
        const normalized = dataToProcess.map(item => {
            // Normalize "x_studio_reporting_main_customer"
            let rmc_id = null;
            let rmc_name = null;
            const rmc = item.x_studio_reporting_main_customer;

            if (Array.isArray(rmc) && rmc.length === 2) {
                rmc_id = rmc[0];
                rmc_name = rmc[1];
            }

            return {
                partner_id: item.id,
                name: item.name || "Unknown",
                reporting_main_customer_id: rmc_id,
                reporting_main_customer_name: rmc_name,
                updated_at: now
            };
        });

        // UPDATE CACHE (Success Only)
        cache.customers = normalized;
        cache.meta = {
            last_sync_at: now,
            last_sync_status: "success",
            last_error_message: null,
            total_records: normalized.length
        };
        saveCache();

        const duration = Date.now() - startTime;
        console.log(`[SYNC] Completed. Processed ${normalized.length} records in ${duration}ms.`);
        return { success: true, count: normalized.length, ...cache.meta };

    } catch (error) {
        console.error(`[SYNC] FINAL FAILURE: ${error.message}`);

        // Update Meta Status Only (Do NOT wipe customers)
        cache.meta.last_sync_status = "failed";
        cache.meta.last_error_message = error.message;
        // cache.meta.last_sync_at remains unchanged from last success
        saveCache();

        return {
            success: false,
            error: error.message,
            last_sync_status: "failed",
            total_records: cache.customers.length // Return existing count
        };
    }
}

// --- SCHEDULED JOB ---
// 07:00 AM Daily (Asia/Karachi)
cron.schedule('0 7 * * *', () => {
    runSync(WEBHOOK_URL_PROD);
}, {
    scheduled: true,
    timezone: "Asia/Karachi"
});

// --- API ENDPOINTS ---

// 1. Manual Sync Trigger (Admin Protected)
// 1. Manual Sync Trigger (Public Access)
app.post('/api/customers/sync', async (req, res) => {
    // No auth check required anymore
    const url = process.env.WEBHOOK_URL_SYNC;

    if (!url) {
        return res.status(500).json({ error: "Sync webhook URL not configured." });
    }

    const result = await runSync(url);
    if (result.success) {
        res.json(result);
    } else {
        res.status(500).json(result);
    }
});

// 2. Create Main Customer (On-the-fly)
app.post('/api/customers/create', async (req, res) => {
    const { name, phone, email, nic_ntn } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    try {
        const createUrl = process.env.WEBHOOK_URL_CREATE || WEBHOOK_URL_PROD.replace(/\/webhook\/[^\/]+$/, '/webhook/create-customer');

        const response = await axios.post(createUrl, {
            name, phone, email, nic_ntn,
            is_company: false,
            type: "contact"
        }, {
            headers: { 'x-api-key': N8N_API_KEY }
        });

        const newCustomer = response.data;
        if (!newCustomer.id) {
            throw new Error("Invalid response from Odoo: Missing ID");
        }

        const cached = addCustomerToCache(newCustomer);
        res.json({ success: true, customer: cached });
    } catch (err) {
        console.error("[CREATE] Failed:", err.message);
        res.status(500).json({ error: "Failed to create customer in Odoo", details: err.message });
    }
});

// 3. Create Third Party (On-the-fly)
app.post('/api/customers/create-third-party', async (req, res) => {
    const { main_customer_id, name, phone, email, nic_ntn } = req.body;
    if (!name || !main_customer_id) return res.status(400).json({ error: "Name and main_customer_id are required" });

    try {
        const createUrl = process.env.WEBHOOK_URL_CREATE || WEBHOOK_URL_PROD.replace(/\/webhook\/[^\/]+$/, '/webhook/create-customer');

        const response = await axios.post(createUrl, {
            name, phone, email, nic_ntn,
            main_customer_id,
            is_company: false,
            type: "contact"
        }, {
            headers: { 'x-api-key': N8N_API_KEY }
        });

        const newCustomer = response.data;
        if (!newCustomer.id) {
            throw new Error("Invalid response from Odoo: Missing ID");
        }

        const cached = addCustomerToCache(newCustomer);
        res.json({ success: true, customer: cached });
    } catch (err) {
        console.error("[CREATE-3PD] Failed:", err.message);
        res.status(500).json({ error: "Failed to create third party in Odoo", details: err.message });
    }
});

// 2. Main Customer Search
app.get('/api/customers/search', (req, res) => {
    const q = (req.query.q || '').toLowerCase();
    const limit = Math.min(parseInt(req.query.limit) || 20, 50);

    if (q.length > 0 && q.length < 2) {
        return res.status(400).json({ error: "Query too short (min 2 chars)" });
    }

    // Filter
    const matches = cache.customers
        .filter(c => {
            if (!q) return true; // Return all if no query
            return c.name.toLowerCase().includes(q);
        })
        // Sort: StartsWith > Contains > Alphabetical
        .sort((a, b) => {
            const aName = a.name.toLowerCase();
            const bName = b.name.toLowerCase();
            const aStarts = aName.startsWith(q);
            const bStarts = bName.startsWith(q);

            if (aStarts && !bStarts) return -1;
            if (!aStarts && bStarts) return 1;
            return aName.localeCompare(bName);
        })
        .slice(0, limit);

    res.json({
        q,
        limit,
        meta: cache.meta,
        results: matches
    });
});

// 3. Third Party Search
app.get('/api/customers/third-party-search', (req, res) => {
    const mainId = parseInt(req.query.main_customer_id);
    const q = (req.query.q || '').toLowerCase();
    const limit = Math.min(parseInt(req.query.limit) || 20, 50);

    if (!mainId) {
        return res.status(400).json({ error: "main_customer_id is required" });
    }

    // Filter by Parent ID
    let matches = cache.customers.filter(c => c.reporting_main_customer_id === mainId);

    // Optional Name Filter
    if (q) {
        matches = matches.filter(c => c.name.toLowerCase().includes(q));
    }

    // Sort
    matches.sort((a, b) => a.name.localeCompare(b.name));

    res.json({
        main_customer_id: mainId,
        q,
        limit,
        last_sync_at: cache.meta.last_sync_at,
        results: matches.slice(0, limit)
    });
});

// 4. Proxy Webhook (Bypass CORS)
app.post('/api/proxy-webhook', async (req, res) => {
    const payload = req.body;
    const environment = payload.meta?.environment || 'production';

    // Select URL based on environment
    // Reload env vars to ensure we have latest (optional, but good for dev)
    const targetUrl = environment === 'test' ? process.env.WEBHOOK_URL_TEST : process.env.WEBHOOK_URL_PROD;

    if (!targetUrl) {
        return res.status(500).json({ error: "Webhook URL not configured on server." });
    }

    console.log(`[PROXY] Forwarding to ${environment}: ${targetUrl}`);

    try {
        const response = await axios.post(targetUrl, payload, {
            headers: {
                'Content-Type': 'application/json',
                // Add n8n auth header if needed, currently not used based on previous code
            }
        });

        res.json(response.data);
    } catch (err) {
        console.error(`[PROXY] Failed: ${err.message}`);
        // Return the error from n8n if available, or a generic one
        res.status(err.response?.status || 500).json({
            error: "Webhook forwarding failed",
            details: err.message,
            n8n_response: err.response?.data
        });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});

