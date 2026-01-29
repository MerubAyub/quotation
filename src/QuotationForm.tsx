import React, { useState } from "react";
import { User, Calendar, Search, Plus, Trash2, Printer, Package, FileText, Wallet, ArrowRight, Sparkles, RefreshCw, CheckCircle, Mail, Phone, MapPin, Loader2, ChevronDown, X } from 'lucide-react';

// --- MOCK DATA FOR DEMO ---


const WAREHOUSES_MESOL = [
    "Mesol Site Area", "Mesol Moch Goth", "Mesol Port Qasim", "Mesol Lahore",
    "Mesol Hauksbay", "Mesol Gul Bai", "Mesol Jhangir"
];

const WAREHOUSES_IRI = [
    "IRI – Site Area", "IRI – Port Qasim", "IRI – Lahore",
    "IRI – Hawksbay", "IRI – Moch Goth"
];

const SALES_PERSONS = [
    "Mesol",
    "Shoeb SB Pak Pap",
    "Asim",
    "Sayam Khaliq",
    "Abid Zahoor",
    "Sajid Lhr",
    "Aftab Asif",
    "Operator"
];

const PRODUCT_MASTER_LIST = [
    // Jinko Panels
    { brand: "Jinko", name: "S.P 580 N Jinko", wattage: 580, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 580W Bifacial", wattage: 580, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 585W Bifacial Short Wire", wattage: 585, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 585W Bifacial BDX", wattage: 585, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 585W Bifacial", wattage: 585, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 585W Mono", wattage: 585, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 590W Bifacial", wattage: 590, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 590W Bifacial Short Wire", wattage: 590, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 610W Bifacial", wattage: 610, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 620W Bifacial", wattage: 620, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 640W Bifacial", wattage: 640, category: "Solar Panels" },
    { brand: "Jinko", name: "Jinko 720W Bifacial", wattage: 720, category: "Solar Panels" },

    // Trina Panels
    { brand: "Trina", name: "Trina 575W Mono", wattage: 575, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 585W Bifacial", wattage: 585, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 590W Bifacial", wattage: 590, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 600W Bifacial", wattage: 600, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 600W Mono", wattage: 600, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 605W Bifacial", wattage: 605, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 610W Bifacial", wattage: 610, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 615W Bifacial", wattage: 615, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 615W Mono", wattage: 615, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 620W Bifacial", wattage: 620, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 620W Mono", wattage: 620, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 705W Bifacial", wattage: 705, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 710W Bifacial", wattage: 710, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 715W Bifacial", wattage: 715, category: "Solar Panels" },
    { brand: "Trina", name: "Trina 720W Bifacial", wattage: 720, category: "Solar Panels" },

    // Astro
    { brand: "Astro", name: "Astro 575W Bifacial", wattage: 575, category: "Solar Panels" },
    { brand: "Astro", name: "Astro 585W Bifacial", wattage: 585, category: "Solar Panels" },
    { brand: "Astro", name: "Astro 590W Bifacial", wattage: 590, category: "Solar Panels" },

    // Mesol Alpha
    { brand: "Mesol", name: "Mesol Alpha 585W Bifacial", wattage: 585, category: "Solar Panels" },
    { brand: "Mesol", name: "Mesol Alpha 585W Mono", wattage: 585, category: "Solar Panels" },
    { brand: "Mesol", name: "S.P 585W MESOL ALPHA Pujing", wattage: 585, category: "Solar Panels" },
    { brand: "Mesol", name: "Mesol Alpha 620W Bifacial", wattage: 620, category: "Solar Panels" },
    { brand: "Mesol", name: "Mesol Alpha 710W Bifacial", wattage: 710, category: "Solar Panels" },
    { brand: "Mesol", name: "Mesol Alpha 715W Bifacial", wattage: 715, category: "Solar Panels" },

    // Tongwei
    { brand: "Tongwei", name: "Tongwei 605W Bifacial", wattage: 605, category: "Solar Panels" },
    { brand: "Tongwei", name: "Tongwei 615W Bifacial", wattage: 615, category: "Solar Panels" },
    { brand: "Tongwei", name: "Tongwei 620W Bifacial", wattage: 620, category: "Solar Panels" },

    // Aiko
    { brand: "Aiko", name: "Aiko 590W Mono", wattage: 590, category: "Solar Panels" },
    { brand: "Aiko", name: "Aiko 605W Bifacial", wattage: 605, category: "Solar Panels" },
    { brand: "Aiko", name: "Aiko 615W Mono", wattage: 615, category: "Solar Panels" },
    { brand: "Aiko", name: "Aiko 620W Mono", wattage: 620, category: "Solar Panels" },
    { brand: "Aiko", name: "Aiko 625W Mono", wattage: 625, category: "Solar Panels" },
    { brand: "Aiko", name: "Aiko 635W Bifacial", wattage: 635, category: "Solar Panels" },

    // Inverters
    { brand: "Inverters", name: "Inverter VFD 11KW", wattage: 11000, category: "Inverters" },
    { brand: "Inverters", name: "Chint Inverter 20KW", wattage: 20000, category: "Inverters" },

    // Accessories
    { brand: "Accessories", name: "Chint BMS", wattage: 0, category: "Accessories" },
    { brand: "Accessories", name: "Chint Battery", wattage: 0, category: "Accessories" },
];

// --- API CONFIGURATION ---
const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5005/api";

// --- ASYNC AUTOCOMPLETE COMPONENT ---
// --- TYPES ---
interface Customer {
    partner_id: number;
    name: string;
    reporting_main_customer_id?: number | null;
    reporting_main_customer_name?: string | null;
}

// --- CUSTOMER CREATE MODAL ---
const CustomerCreateModal = ({ isOpen, onClose, onSuccess, mainCustomerId, label }: {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (customer: Customer) => void;
    mainCustomerId?: number | null;
    label: string;
}) => {
    const [name, setName] = useState("");

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name) return;

        // Generate local customer ID using timestamp
        const localId = Date.now();

        // Create customer object locally
        const newCustomer: Customer = {
            partner_id: localId,
            name: name.trim(),
            reporting_main_customer_id: mainCustomerId || null,
            reporting_main_customer_name: null // Will be set by parent if needed
        };

        // Call success callback immediately (no backend call)
        onSuccess(newCustomer);
        onClose();
        setName("");
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-100 animate-in zoom-in-95 duration-200">
                <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-4 flex items-center justify-between text-white">
                    <h3 className="font-bold text-lg">Create {label}</h3>
                    <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
                        <X size={20} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1 ml-1">Full Name *</label>
                        <div className="relative">
                            <User size={14} className="absolute left-3 top-3.5 text-slate-400" />
                            <input
                                autoFocus
                                required
                                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-sm font-medium"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                placeholder="Enter Name..."
                            />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={!name}
                            className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl font-bold shadow-lg shadow-cyan-200/50 hover:shadow-xl hover:shadow-cyan-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            <CheckCircle size={18} /> Create & Select
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- ASYNC AUTOCOMPLETE COMPONENT ---
const AsyncAutocomplete = ({ label, placeholder, value, onChange, disabled, searchEndpoint, dependencyParam, newCustomer }: {
    label: string;
    placeholder: string;
    value: string;
    onChange: (item: Customer) => void;
    disabled?: boolean;
    searchEndpoint?: string;
    dependencyParam?: string;
    newCustomer?: Customer | null;
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [results, setResults] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(false);
    const wrapperRef = React.useRef<HTMLDivElement>(null);

    // Add new customer to results when created
    React.useEffect(() => {
        if (newCustomer) {
            setResults(prev => {
                // Check if customer already exists
                const exists = prev.some(c => c.partner_id === newCustomer.partner_id);
                if (exists) return prev;
                // Add to top of list
                return [newCustomer, ...prev];
            });
        }
    }, [newCustomer]);

    // Debounce Search
    React.useEffect(() => {
        const timer = setTimeout(() => {
            if (isOpen) {
                fetchResults(search);
            }
        }, 300);
        return () => clearTimeout(timer); // Cleanup on effect re-run
    }, [search, isOpen, dependencyParam]);

    const fetchResults = async (q: string) => {
        setLoading(true);
        try {
            let url = `${API_BASE}${searchEndpoint}?limit=20`;
            if (q) url += `&q=${encodeURIComponent(q)}`;
            if (dependencyParam) url += `&${dependencyParam}`;

            const res = await fetch(url);
            const data = await res.json();
            setResults(data.results || []);
        } catch (err) {
            console.error("Search failed", err);
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div ref={wrapperRef} className={`relative ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">{label}</label>
            <div
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between cursor-text focus-within:ring-4 focus-within:ring-cyan-100 focus-within:border-cyan-400 transition-all"
                onClick={() => { if (!disabled) setIsOpen(true); }}
            >
                <span className={`flex-1 font-medium ${value ? 'text-slate-700' : 'text-slate-400'}`}>
                    {value || placeholder}
                </span>
                <ChevronDown size={16} className="text-slate-400" />
            </div>

            {isOpen && !disabled && (
                <div className="absolute z-50 w-full mt-2 bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <div className="p-2 border-b border-slate-50">
                        <div className="flex items-center px-3 py-2 bg-slate-50 rounded-lg">
                            <Search size={14} className="text-slate-400 mr-2" />
                            <input
                                autoFocus
                                className="bg-transparent w-full text-sm font-medium outline-none text-slate-700 placeholder:text-slate-400"
                                placeholder="Type to search..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            {loading && <Loader2 size={14} className="animate-spin text-cyan-500" />}
                        </div>
                    </div>
                    <div className="max-h-60 overflow-y-auto p-1">
                        {results.length > 0 ? (
                            results.map((item) => (
                                <div
                                    key={item.partner_id}
                                    className="px-4 py-2.5 hover:bg-cyan-50 cursor-pointer text-sm font-medium text-slate-700 rounded-lg transition-colors flex items-center justify-between group"
                                    onClick={() => {
                                        onChange(item); // Pass full item object
                                        setIsOpen(false);
                                        setSearch("");
                                    }}
                                >
                                    <span>{item.name}</span>
                                    {item.reporting_main_customer_name && (
                                        <span className="text-[10px] text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                                            Parent: {item.reporting_main_customer_name}
                                        </span>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="px-4 py-8 text-center text-slate-400 text-xs">
                                {loading ? "Searching..." : "No customers found"}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

// --- SYNC AUTOCOMPLETE COMPONENT (FOR PRODUCTS) ---
const SyncAutocomplete = ({ value, onChange, options, placeholder }: {
    value: string;
    onChange: (value: string) => void;
    options: typeof PRODUCT_MASTER_LIST;
    placeholder?: string;
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState("");
    const wrapperRef = React.useRef<HTMLDivElement>(null);

    // Filter options based on search
    const filteredOptions = options.filter(opt =>
        opt.name.toLowerCase().includes(search.toLowerCase())
    );

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div ref={wrapperRef} className="relative w-full">
            <div className="relative">
                <input
                    type="text"
                    className="w-full p-2 bg-transparent border-b border-transparent group-hover:border-cyan-200 focus:border-cyan-500 focus:bg-white outline-none transition-all font-bold text-slate-700 text-sm placeholder:text-slate-300"
                    placeholder={placeholder || "Select Product..."}
                    value={isOpen ? search : value}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        if (!isOpen) setIsOpen(true);
                    }}
                    onFocus={() => {
                        setSearch(""); // Clear to search fresh
                        setIsOpen(true);
                    }}
                />
                <div className="absolute right-2 top-2.5 text-slate-400 pointer-events-none">
                    <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </div>

            {isOpen && (
                <div className="absolute left-0 top-full z-[100] mt-1 w-[300px] bg-white rounded-xl shadow-2xl border border-slate-100 max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-200 custom-scrollbar">
                    {filteredOptions.length > 0 ? (
                        filteredOptions.map((item, i) => (
                            <div
                                key={i}
                                onClick={() => {
                                    onChange(item.name);
                                    setIsOpen(false);
                                    setSearch("");
                                }}
                                className="px-4 py-2.5 hover:bg-cyan-50 cursor-pointer border-b border-slate-50 last:border-0 transition-colors"
                            >
                                <div className="font-bold text-slate-700 text-sm">{item.name}</div>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-[10px] font-bold text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded">{item.brand}</span>
                                    <span className="text-[10px] text-slate-400">{item.wattage}W</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="px-4 py-4 text-center text-slate-400 text-xs font-medium">
                            No products found
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

interface QuotationFormProps {
    company: 'MESOL' | 'IRI';
    onBack: () => void;
}

const QuotationForm: React.FC<QuotationFormProps> = ({ company, onBack }) => {
    const activeWarehouses = company === 'IRI' ? WAREHOUSES_IRI : WAREHOUSES_MESOL;

    // --- STATE ---
    const [formData, setFormData] = useState<{
        main_customer: { name: string; email: string; phone: string; address: string; partner_id: number | null };
        third_party_customer: { name: string; partner_id: number | null } | null;
        ntn_cnic: string;
        registered_iris: string;
        filer_status: string;
        customer_type: string;
        company: string;
        sales_person: string;
        warehouse: string;
        reserve_inventory: string;
        reservation_date: string;
        reservation_warehouse: string;
        valid_till: string;
        business_activities: string;
        invoice_from: string;
        items: any[];
    }>({
        main_customer: { name: "", email: "", phone: "", address: "", partner_id: null },
        third_party_customer: null,
        ntn_cnic: "",
        registered_iris: "no",
        filer_status: "active",
        customer_type: "retailer",
        company: company, // Initialize with prop
        sales_person: "Khan",
        warehouse: activeWarehouses[0],
        reserve_inventory: "no",
        reservation_date: "",
        reservation_warehouse: activeWarehouses[0],
        valid_till: "",
        business_activities: "",
        invoice_from: company === 'IRI' ? 'IRI TRADERS' : 'MESOL (PVT) LTD.',
        items: [],
    });



    // Separate loading states for better UI UX
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSyncing, setIsSyncing] = useState(false);
    const [responseMsg, setResponseMsg] = useState<string | null>(null);
    const [createModal, setCreateModal] = useState<{ open: boolean; type: "main" | "third_party" }>({ open: false, type: "main" });

    // Track newly created customers for dropdown cache
    const [newMainCustomer, setNewMainCustomer] = useState<Customer | null>(null);
    const [newThirdPartyCustomer, setNewThirdPartyCustomer] = useState<Customer | null>(null);

    // Webhook environment selector
    const [webhookEnv, setWebhookEnv] = useState<"test" | "production">("production");

    // --- HANDLERS ---
    const handleInputChange = (field: string, value: any) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleDeepChange = (parent: "main_customer" | "third_party_customer", field: string, value: any) => {
        setFormData((prev) => {
            if (parent === 'third_party_customer' && prev.third_party_customer === null) {
                // If initializing third party
                return {
                    ...prev,
                    third_party_customer: { name: "", partner_id: null, [field]: value }
                };
            }
            // For main_customer, it's never null based on init state, but type safety check
            if (prev[parent]) {
                return {
                    ...prev,
                    [parent]: { ...prev[parent]!, [field]: value },
                };
            }
            return prev;
        });
    };

    const addItem = () => {
        setFormData((prev) => ({
            ...prev,
            items: [
                ...prev.items,
                { product_id: "", name: "", wattage: 0, category: "", quantity: 1, price_per_watt: 0 },
            ],
        }));
    };

    const updateItem = (index: number, field: string, value: any) => {
        setFormData((prev) => {
            const newItems = [...prev.items];
            newItems[index] = { ...newItems[index], [field]: value };

            if (field === "name") {
                const product = PRODUCT_MASTER_LIST.find((p) => p.name === value);
                if (product) {
                    newItems[index].wattage = product.wattage;
                    newItems[index].category = product.category;
                }
            }
            return { ...prev, items: newItems };
        });
    };

    const removeItem = (index: number) => {
        setFormData((prev) => ({
            ...prev,
            items: prev.items.filter((_, i) => i !== index),
        }));
    };

    // --- MANUAL SYNC ---
    // --- MANUAL SYNC ---
    const handleManualSync = async () => {
        // No password prompt needed
        setIsSyncing(true);
        try {
            const res = await fetch(`${API_BASE}/customers/sync`, {
                method: 'POST',
                // No headers needed
            });

            if (res.status === 403) {
                alert("Unauthorized: Invalid Admin Secret");
                return;
            }

            const data = await res.json();
            if (data.success) {
                alert(`Sync Complete!\nStatus: ${data.last_sync_status.toUpperCase()}\nRecords: ${data.total_records}\nLast Sync: ${new Date(data.last_sync_at).toLocaleString()}`);
            } else {
                alert(`Sync Failed!\nError: ${data.error || data.last_error_message}\nPreserved Records: ${data.total_records}\nLast Successful Sync: ${data.last_sync_at ? new Date(data.last_sync_at).toLocaleString() : 'Never'}`);
            }
        } catch (err) {
            alert("Sync Failed: Network Error");
        } finally {
            setIsSyncing(false);
        }
    };

    // --- CALCULATIONS ---
    const calculateTotals = () => {
        let totalWatts = 0;
        let baseAmount = 0;
        let totalGST = 0;

        // Tax Rates
        const getGSTRate = (category, registered) => {
            const isReg = registered === "yes";
            if (category === "Solar Panels") return isReg ? 0.10 : 0.14;
            return isReg ? 0.18 : 0.22;
        };

        const itemsWithCalcs = formData.items.map((item) => {
            const lineWatts = item.wattage * item.quantity;
            const effectivePrice = item.wattage > 0 ? (item.wattage * item.price_per_watt) : item.price_per_watt;
            const lineAmount = effectivePrice * item.quantity;

            const gstRate = getGSTRate(item.category, formData.registered_iris);
            const gstAmount = lineAmount * gstRate;

            totalWatts += lineWatts;
            baseAmount += lineAmount;
            totalGST += gstAmount;

            return { ...item, lineWatts, lineAmount, gstAmount, gstRate };
        });

        const getAITRate = (type, filer) => {
            if (type === "end_user") return 0.0; // 0% AIT for End User

            const isActive = filer === "active";

            // "Other" type is always 0.1% regardless of status
            if (type === "other") {
                return 0.001;
            }

            if (["wholesaler", "distributor"].includes(type)) {
                return isActive ? 0.001 : 0.02; // 0.1% or 2%
            } else {
                return isActive ? 0.005 : 0.025; // 0.5% or 2.5% (Retailer)
            }
        };

        const basePlusGST = baseAmount + totalGST;
        const aitRate = getAITRate(formData.customer_type, formData.filer_status);
        const aitAmount = basePlusGST * aitRate;
        const grandTotal = basePlusGST + aitAmount;

        const uniqueRates = [...new Set(itemsWithCalcs.map(i => i.gstRate))];
        const displayGSTRate = uniqueRates.length === 1 ? uniqueRates[0] : null;

        return { items: itemsWithCalcs, totalWatts, baseAmount, totalGST, basePlusGST, aitAmount, grandTotal, aitRate, displayGSTRate };
    };

    const totals = calculateTotals();

    // --- CONFIGURATION ---
    // --- CONFIGURATION ---
    const API_BASE = "http://localhost:5005/api";
    const ACTIVE_WEBHOOK = `${API_BASE}/proxy-webhook`;

    // --- SUBMISSION ---
    const handleSubmit = async () => {
        setIsSubmitting(true);
        setResponseMsg(null);

        // Determine Effective Customer
        let effectiveId = formData.main_customer.partner_id;
        let effectiveSource = "main";
        if (formData.third_party_customer && formData.third_party_customer.partner_id) {
            effectiveId = formData.third_party_customer.partner_id;
            effectiveSource = "third_party";
        }

        try {
            const payload = {
                // Customer Data
                main_customer_id: formData.main_customer.partner_id,
                main_customer_name: formData.main_customer.name,
                customer_email: formData.main_customer.email,
                customer_phone: formData.main_customer.phone,
                customer_address: formData.main_customer.address,
                third_party_customer_id: formData.third_party_customer?.partner_id || null,
                third_party_customer_name: formData.third_party_customer?.name || null,

                // Effective Customer (For Commercial/Invoice)
                effective_customer_id: effectiveId,
                effective_customer_source: effectiveSource,

                // Other Fields
                ntn_cnic: formData.ntn_cnic,
                sales_person: formData.sales_person,
                registered_iris: formData.registered_iris,
                filer_status: formData.filer_status,
                customer_type: formData.customer_type,
                company: formData.company,
                warehouse: formData.warehouse,
                reserve_inventory: formData.reserve_inventory,
                reservation_date: formData.reservation_date,
                reservation_warehouse: formData.reservation_warehouse,
                valid_till: formData.valid_till,

                // New Fields
                business_activities: formData.business_activities,
                invoice_from: formData.invoice_from,

                // Items & Totals
                items: totals.items.map(item => ({
                    product_id: item.product_id,
                    name: item.name,
                    quantity: item.quantity,
                    price_unit: item.price_per_watt,
                    tax_id: item.gstRate
                })),

                totals: {
                    grandTotal: totals.grandTotal,
                    totalWatts: totals.totalWatts,
                    baseAmount: totals.baseAmount,
                    totalGST: totals.totalGST
                },

                meta: {
                    submittedAt: new Date().toISOString(),
                    environment: webhookEnv
                }
            };

            console.log("=== WEBHOOK SUBMISSION ===");
            console.log("Environment:", webhookEnv);
            console.log("URL:", ACTIVE_WEBHOOK);
            console.log("Payload:", JSON.stringify(payload, null, 2));

            const response = await fetch(ACTIVE_WEBHOOK, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload)
            });

            console.log("Response Status:", response.status);
            console.log("Response OK:", response.ok);

            const responseText = await response.text();
            console.log("Response Body:", responseText);

            if (response.ok) {
                setResponseMsg(`✅ Order sent successfully to ${webhookEnv.toUpperCase()}`);
            } else {
                setResponseMsg(`❌ Failed: ${response.status} ${response.statusText}`);
                console.error("Webhook Error:", response.statusText, responseText);
            }
        } catch (error) {
            console.error("=== SUBMISSION ERROR ===");
            console.error("Error:", error);
            setResponseMsg(`❌ Network Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-100 via-slate-50 to-white min-h-screen font-sans selection:bg-cyan-200 selection:text-cyan-900 border-t-4 border-cyan-500">

            {/* HEADER */}
            <div className="bg-white/80 backdrop-blur-xl sticky top-0 z-40 border-b border-slate-200/60 shadow-sm supports-[backdrop-filter]:bg-white/60">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {/* Logo - Only show for MESOL */}
                        {company === 'MESOL' && (
                            <>
                                <div className="relative">
                                    <img src="/logo.png" alt="Mesol Solar" className="h-12 w-auto object-contain" />
                                </div>
                                <div className="hidden md:block w-px h-8 bg-slate-200 mx-1"></div>
                            </>
                        )}
                        <div>
                            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                                {company === 'IRI' ? 'IRI ' : ''}Quotation System<span className="text-cyan-500">.</span>
                            </h1>
                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest hidden sm:block">Enterprise Edition</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* BACK BUTTON */}
                        <button
                            onClick={onBack}
                            title="Back to Company Selection"
                            className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-all border border-slate-200 hover:border-cyan-300"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m12 19-7-7 7-7" />
                                <path d="M19 12H5" />
                            </svg>
                            <span className="text-xs font-bold">Back</span>
                        </button>

                        {/* MANUAL SYNC BUTTON */}
                        <button
                            onClick={handleManualSync}
                            title="Manual Sync Customers"
                            disabled={isSyncing}
                            className={`hidden md:flex flex-col items-end mr-2 hover:bg-slate-50 p-1 rounded transition-colors cursor-pointer ${isSyncing ? 'opacity-50' : ''}`}
                        >
                            <span className="text-[10px] font-bold text-cyan-600 uppercase tracking-wider flex items-center gap-1">
                                <RefreshCw size={10} className={isSyncing ? "animate-spin" : ""} /> {isSyncing ? "Syncing..." : "Sync"}
                            </span>
                            <span className="text-sm font-bold text-slate-700">{formData.sales_person}</span>
                        </button>

                        {/* Webhook Environment Toggle */}
                        <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                            <button
                                onClick={() => setWebhookEnv("test")}
                                className={`px-3 py-1.5 text-xs font-bold rounded transition-all ${webhookEnv === "test"
                                    ? "bg-orange-500 text-white shadow-md"
                                    : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                TEST
                            </button>
                            <button
                                onClick={() => setWebhookEnv("production")}
                                className={`px-3 py-1.5 text-xs font-bold rounded transition-all ${webhookEnv === "production"
                                    ? "bg-green-600 text-white shadow-md"
                                    : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                PROD
                            </button>
                        </div>

                        <button className="p-2.5 text-slate-400 hover:text-cyan-600 hover:bg-cyan-50 rounded-lg transition-all border border-transparent hover:border-cyan-100">
                            <Printer size={20} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10">

                {/* LEFT FORM SECTION */}
                <div className="lg:col-span-8 space-y-8">

                    {/* Section 1: Customer */}
                    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden group hover:shadow-2xl hover:shadow-cyan-100/50 transition-all duration-300">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-5 flex items-center gap-3 text-white relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/10 noise-bg"></div>
                            <div className="absolute bottom-0 left-0 w-full h-px bg-white/20"></div>

                            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm shadow-inner">
                                <User size={20} className="text-white" />
                            </div>
                            <div>
                                <h2 className="font-bold text-lg tracking-wide text-white">Customer Details</h2>
                                <p className="text-xs text-cyan-100 font-medium opacity-80">Manage client information</p>
                            </div>
                        </div>

                        <div className="p-8 grid md:grid-cols-2 gap-x-8 gap-y-6">
                            <div className="space-y-2">
                                <AsyncAutocomplete
                                    label="Main Customer"
                                    placeholder="Search customer..."
                                    value={formData.main_customer.name}
                                    searchEndpoint="/customers/search"
                                    newCustomer={newMainCustomer}
                                    onChange={(item) => {
                                        handleDeepChange("main_customer", "name", item.name);
                                        handleDeepChange("main_customer", "partner_id", item.partner_id);
                                        // Reset Third Party when Main changes
                                        setFormData(prev => ({
                                            ...prev,
                                            third_party_customer: null
                                        }));
                                    }}
                                />
                                <button
                                    onClick={() => setCreateModal({ open: true, type: "main" })}
                                    className="flex items-center gap-1.5 text-[10px] font-bold text-cyan-600 hover:text-cyan-700 transition-colors uppercase tracking-wider ml-1"
                                >
                                    <Plus size={12} /> Create Main Customer
                                </button>
                            </div>
                            <div className="space-y-2">
                                <AsyncAutocomplete
                                    label="Third Party (Optional)"
                                    placeholder="Select third party..."
                                    value={formData.third_party_customer?.name || ""}
                                    searchEndpoint="/customers/search"
                                    newCustomer={newThirdPartyCustomer}
                                    onChange={(item) => {
                                        setFormData(prev => ({
                                            ...prev,
                                            third_party_customer: { name: item.name, partner_id: item.partner_id }
                                        }));
                                    }}
                                />
                                <button
                                    disabled={!formData.main_customer.partner_id}
                                    onClick={() => setCreateModal({ open: true, type: "third_party" })}
                                    className="flex items-center gap-1.5 text-[10px] font-bold text-cyan-600 hover:text-cyan-700 transition-colors uppercase tracking-wider ml-1 disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <Plus size={12} /> Create Third Party
                                </button>
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">NTN / CNIC</label>
                                <input
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium placeholder:text-slate-400"
                                    value={formData.ntn_cnic}
                                    onChange={(e) => handleInputChange("ntn_cnic", e.target.value)}
                                    placeholder="0000000-0"
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Company</label>
                                <div className="relative">
                                    <select
                                        disabled
                                        className="w-full p-3 bg-slate-100 border border-slate-200 rounded-xl outline-none text-slate-500 font-bold appearance-none cursor-not-allowed opacity-75"
                                        value={formData.company}
                                    >
                                        <option value="MESOL">MESOL (PVT) LTD.</option>
                                        <option value="IRI">IRI TRADERS</option>
                                    </select>
                                    <div className="absolute right-3 top-3.5 text-slate-400 pointer-events-none">
                                        <ArrowRight size={16} className="rotate-90" />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Sales Person</label>
                                <div className="relative">
                                    <select
                                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium appearance-none"
                                        value={formData.sales_person}
                                        onChange={(e) => handleInputChange("sales_person", e.target.value)}
                                    >
                                        {SALES_PERSONS.map(p => <option key={p} value={p}>{p}</option>)}
                                    </select>
                                    <div className="absolute right-3 top-3.5 text-slate-400 pointer-events-none">
                                        <ArrowRight size={16} className="rotate-90" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Details Row */}
                        <div className="px-8 pb-6 grid md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Email (Optional)</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium placeholder:text-slate-400"
                                        value={formData.main_customer.email}
                                        onChange={(e) => handleDeepChange("main_customer", "email", e.target.value)}
                                        placeholder="client@example.com"
                                    />
                                    <div className="absolute left-3 top-3.5 text-slate-400 pointer-events-none">
                                        <Mail size={16} />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Phone (Optional)</label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium placeholder:text-slate-400"
                                        value={formData.main_customer.phone}
                                        onChange={(e) => handleDeepChange("main_customer", "phone", e.target.value)}
                                        placeholder="0300-1234567"
                                    />
                                    <div className="absolute left-3 top-3.5 text-slate-400 pointer-events-none">
                                        <Phone size={16} />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Address (Optional)</label>
                                <div className="relative">
                                    <input
                                        className="w-full p-3 pl-10 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium placeholder:text-slate-400"
                                        value={formData.main_customer.address}
                                        onChange={(e) => handleDeepChange("main_customer", "address", e.target.value)}
                                        placeholder="City, Street, etc."
                                    />
                                    <div className="absolute left-3 top-3.5 text-slate-400 pointer-events-none">
                                        <MapPin size={16} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Logistics & Compliance */}
                    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden group hover:shadow-2xl hover:shadow-cyan-100/50 transition-all duration-300">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-5 flex items-center gap-3 text-white relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/10"></div>
                            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm shadow-inner">
                                <FileText size={20} className="text-white" />
                            </div>
                            <div>
                                <h2 className="font-bold text-lg tracking-wide text-white">Compliance & Logistics</h2>
                                <p className="text-xs text-cyan-100 font-medium opacity-80">Tax settings and inventory</p>
                            </div>
                        </div>

                        <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Registered IRIS?</label>
                                <select
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium"
                                    value={formData.registered_iris}
                                    onChange={(e) => handleInputChange("registered_iris", e.target.value)}
                                >
                                    <option value="yes">Yes</option>
                                    <option value="no">No</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Filer Status</label>
                                <div className="flex bg-slate-50 rounded-xl p-1.5 border border-slate-200">
                                    {['active', 'inactive'].map((status) => (
                                        <button
                                            key={status}
                                            onClick={() => handleInputChange("filer_status", status)}
                                            className={`flex-1 py-2 text-xs font-bold rounded-lg capitalize transition-all ${formData.filer_status === status ? 'bg-white text-cyan-600 shadow-sm ring-1 ring-cyan-100' : 'text-slate-400 hover:text-slate-600'
                                                }`}
                                        >
                                            {status}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Customer Type</label>
                                <select
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium"
                                    value={formData.customer_type}
                                    onChange={(e) => handleInputChange("customer_type", e.target.value)}
                                >
                                    <option value="retailer">Retailer</option>
                                    <option value="wholesaler">Wholesaler/Distributor</option>
                                    <option value="end_user">End User</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            {/* Warehouse & Reservation */}
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Warehouse</label>
                                <select
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium"
                                    value={formData.warehouse}
                                    onChange={(e) => handleInputChange("warehouse", e.target.value)}
                                >
                                    {activeWarehouses.map(w => <option key={w} value={w}>{w}</option>)}
                                </select>
                            </div>

                            {/* NEW: Valid Till Field - Moved here */}
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Valid Till</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Sparkles size={14} className="text-slate-400 group-focus-within:text-cyan-500 transition-colors" />
                                    </div>
                                    <input
                                        type="datetime-local"
                                        className="w-full pl-9 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 text-xs font-medium text-slate-700 transition-all outline-none shadow-sm hover:border-cyan-200"
                                        value={formData.valid_till}
                                        onChange={(e) => handleInputChange("valid_till", e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* RESERVE INVENTORY TOGGLE */}
                            <div className="bg-cyan-50/50 p-4 rounded-xl border border-cyan-100/50 md:col-span-2 lg:col-span-1">
                                <div className="flex items-center justify-between mb-4">
                                    <label className="text-[10px] font-bold text-cyan-800 uppercase tracking-wider flex items-center gap-1.5">
                                        <Package size={12} /> Reserve Inventory?
                                    </label>
                                    <div className="flex bg-white rounded-lg p-1 border border-cyan-100 shadow-sm">
                                        <button
                                            onClick={() => handleInputChange("reserve_inventory", "yes")}
                                            className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${formData.reserve_inventory === "yes"
                                                ? "bg-cyan-500 text-white shadow-sm"
                                                : "text-slate-400 hover:text-cyan-600"
                                                }`}
                                        >
                                            YES
                                        </button>
                                        <button
                                            onClick={() => handleInputChange("reserve_inventory", "no")}
                                            className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${formData.reserve_inventory === "no"
                                                ? "bg-slate-700 text-white shadow-sm"
                                                : "text-slate-400 hover:text-slate-600"
                                                }`}
                                        >
                                            NO
                                        </button>
                                    </div>
                                </div>

                                {formData.reserve_inventory === "yes" && (
                                    <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2">
                                        <div>
                                            <label className="block text-[10px] font-bold text-cyan-600 uppercase mb-1">Reserved Till</label>
                                            <input
                                                type="date"
                                                className="w-full p-2.5 bg-white border border-cyan-200 rounded-lg text-sm text-cyan-900 focus:ring-2 focus:ring-cyan-400 outline-none transition-shadow shadow-sm"
                                                value={formData.reservation_date}
                                                onChange={(e) => handleInputChange("reservation_date", e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-bold text-cyan-600 uppercase mb-1">Reservation Warehouse</label>
                                            <select
                                                className="w-full p-2.5 bg-white border border-cyan-200 rounded-lg text-sm text-cyan-900 focus:ring-2 focus:ring-cyan-400 outline-none transition-shadow shadow-sm"
                                                value={formData.reservation_warehouse}
                                                onChange={(e) => handleInputChange("reservation_warehouse", e.target.value)}
                                            >
                                                {activeWarehouses.map(w => <option key={w} value={w}>{w}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* New Fields Row */}
                        <div className="px-8 pb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-slate-100 pt-6">
                            {/* Business Activities */}
                            <div>
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Business Activities</label>
                                <input
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium placeholder:text-slate-400"
                                    value={formData.business_activities}
                                    onChange={(e) => handleInputChange("business_activities", e.target.value)}
                                    placeholder="e.g., Solar Panel Trading"
                                />
                            </div>
                        </div>

                        {/* Invoice From Row */}
                        <div className="px-8 pb-6">
                            <div className="max-w-md">
                                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Invoice From</label>
                                <select
                                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-cyan-100 focus:border-cyan-400 transition-all outline-none text-slate-700 font-medium"
                                    value={formData.invoice_from}
                                    onChange={(e) => handleInputChange("invoice_from", e.target.value)}
                                >
                                    <option value={company === 'IRI' ? 'IRI TRADERS' : 'MESOL (PVT) LTD.'}>{company === 'IRI' ? 'IRI TRADERS' : 'MESOL (PVT) LTD.'}</option>
                                    <option value="No Invoice Cash Payment">No Invoice Cash Payment</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Products */}
                    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
                        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-5 flex items-center justify-between text-white shadow-sm relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/10"></div>
                            <div className="flex items-center gap-3 relative z-10">
                                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm shadow-inner">
                                    <Package size={20} className="text-white" />
                                </div>
                                <div>
                                    <h2 className="font-bold text-lg tracking-wide">Product Lines</h2>
                                    <p className="text-xs text-cyan-100 font-medium opacity-80">Add items to quotation</p>
                                </div>
                            </div>
                            <div className="relative z-10">
                                <span className="text-xs font-bold bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-white shadow-sm">
                                    {formData.items.length} Items
                                </span>
                            </div>
                        </div>

                        <div className="p-0 overflow-x-auto min-h-[300px]">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-50/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                                    <tr>
                                        <th className="px-6 py-4 w-[35%]">Product Details</th>
                                        <th className="px-4 py-4 text-center">Watts</th>
                                        <th className="px-4 py-4 text-center">Qty</th>
                                        <th className="px-4 py-4 text-right">Price / Unit</th>
                                        <th className="px-4 py-4 text-center text-cyan-600">GST %</th>
                                        <th className="px-4 py-4 text-right">Total</th>
                                        <th className="px-4 py-4 w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {totals.items.map((item, idx) => (
                                        <tr key={idx} className="hover:bg-cyan-50/30 transition-colors group">
                                            <td className="px-6 py-3">
                                                <SyncAutocomplete
                                                    value={item.name}
                                                    onChange={(val) => updateItem(idx, "name", val)}
                                                    options={PRODUCT_MASTER_LIST}
                                                />
                                                <div className="text-[10px] text-slate-400 mt-1 pl-2 font-medium bg-slate-100 inline-block px-2 py-0.5 rounded-full">{item.category}</div>
                                            </td>
                                            <td className="px-4 py-3 text-center text-sm font-medium text-slate-600">{item.wattage}W</td>
                                            <td className="px-4 py-3 text-center">
                                                <input
                                                    type="number"
                                                    className="w-20 text-center p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-cyan-500 transition-all outline-none font-bold text-slate-700"
                                                    value={item.quantity}
                                                    onChange={(e) => updateItem(idx, "quantity", parseInt(e.target.value) || 0)}
                                                />
                                            </td>
                                            <td className="px-4 py-3 text-right">
                                                <input
                                                    type="number"
                                                    className="w-24 text-right p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-cyan-500 transition-all outline-none font-medium text-slate-700"
                                                    value={item.price_per_watt}
                                                    onChange={(e) => updateItem(idx, "price_per_watt", parseFloat(e.target.value) || 0)}
                                                />
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <div className="flex justify-center">
                                                    <span className="text-[10px] font-bold text-cyan-700 bg-cyan-100/50 border border-cyan-100 px-2 py-1 rounded-md min-w-[3rem]">
                                                        {(item.gstRate * 100).toFixed(0)}%
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-right font-bold text-slate-700">
                                                {item.lineAmount.toLocaleString()}
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <button onClick={() => removeItem(idx)} className="text-slate-300 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg">
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {formData.items.length === 0 && (
                                        <tr>
                                            <td colSpan={7} className="px-6 py-16 text-center">
                                                <div className="flex flex-col items-center gap-3 animate-in fade-in zoom-in duration-500">
                                                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-2 shadow-inner">
                                                        <Package size={32} className="text-slate-300" />
                                                    </div>
                                                    <h3 className="text-slate-900 font-bold">No products added</h3>
                                                    <p className="text-slate-500 text-sm max-w-xs mx-auto">Start building your quotation by adding products from the master list.</p>
                                                    <button onClick={addItem} className="mt-2 text-cyan-600 font-bold hover:text-cyan-700 flex items-center gap-1 transition-colors">
                                                        <Plus size={16} /> Add First Item
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="p-4 bg-slate-50/50 border-t border-slate-100 backdrop-blur-sm">
                            <button
                                onClick={addItem}
                                className="w-full py-4 border-2 border-dashed border-cyan-200/60 bg-white text-cyan-700 font-bold rounded-xl hover:bg-cyan-50 hover:border-cyan-300 hover:shadow-md transition-all flex justify-center items-center gap-2 group"
                            >
                                <div className="bg-cyan-100 p-1 rounded-full group-hover:scale-110 transition-transform">
                                    <Plus size={16} className="text-cyan-700" />
                                </div>
                                Add New Product Line
                            </button>
                        </div>
                    </div>
                </div>

                {/* RIGHT SUMMARY SECTION */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="sticky top-28 space-y-6">
                        <div className="bg-white rounded-3xl shadow-xl shadow-cyan-900/10 border border-slate-100 overflow-hidden relative group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 via-pink-500 to-cyan-500"></div>

                            <div className="bg-gradient-to-br from-cyan-600 via-blue-600 to-blue-700 px-6 py-10 text-white text-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4">
                                    <Wallet size={120} />
                                </div>
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

                                <h3 className="text-[10px] font-bold text-cyan-100 uppercase tracking-[0.2em] mb-3 relative z-10 flex items-center justify-center gap-2">
                                    <Sparkles size={12} className="text-cyan-300" /> Total Quotation Value
                                </h3>
                                <div className="text-5xl font-black tracking-tighter relative z-10 flex items-center justify-center drop-shadow-md">
                                    <span className="text-2xl font-medium opacity-80 mr-2 self-start mt-2">PKR</span>
                                    {totals.grandTotal.toLocaleString()}
                                </div>
                            </div>

                            <div className="p-8 space-y-5 bg-white">
                                {/* Summary Lines */}
                                <div className="space-y-3 pb-6 border-b border-slate-100">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 font-medium">Total Watts</span>
                                        <span className="font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full text-xs">{totals.totalWatts.toLocaleString()} W</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500 font-medium">Total Items</span>
                                        <span className="font-bold text-slate-700">{formData.items.reduce((a, b) => a + b.quantity, 0)}</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600">Base Amount</span>
                                        <span className="font-bold text-slate-900">{totals.baseAmount.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600">
                                            GST Total
                                            {totals.displayGSTRate !== null ? ` (${(totals.displayGSTRate * 100).toFixed(0)}%)` : ""}
                                        </span>
                                        <span className="font-bold text-red-500">+{totals.totalGST.toLocaleString()}</span>
                                    </div>

                                    <div className="flex justify-between items-center pt-3 border-t border-dashed border-slate-200">
                                        <span className="text-sm font-bold text-cyan-900">Base + GST</span>
                                        <span className="font-bold text-cyan-900">{totals.basePlusGST.toLocaleString()}</span>
                                    </div>

                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600">AIT ({(totals.aitRate * 100).toFixed(1)}%)</span>
                                        <span className="font-bold text-amber-600">+{totals.aitAmount.toLocaleString()}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className="w-full mt-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-2xl font-bold shadow-xl shadow-cyan-200/80 transition-all flex justify-center items-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-[0.98] group relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                    {isSubmitting ? "Processing..." : <><CheckCircle size={20} className="relative z-10" /> <span className="relative z-10">Confirm & Create Order</span></>}
                                </button>
                                {responseMsg && (
                                    <div className="text-center text-xs font-bold text-green-600 bg-green-50 p-3 rounded-xl animate-in fade-in border border-green-100 flex items-center justify-center gap-2">
                                        <CheckCircle size={14} /> {responseMsg}
                                    </div>
                                )}
                            </div>

                            <div className="bg-slate-50/80 px-8 py-5 text-center border-t border-slate-100">
                                <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                                    By clicking confirm, you agree to the sales terms and conditions.
                                    <br />Generated via Mesol Quotation Engine v2.0
                                </p>
                            </div>
                        </div>

                        {/* Help Card */}
                        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-start gap-3">
                            <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
                                <Sparkles size={16} />
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-slate-800">Need Help?</h4>
                                <p className="text-[10px] text-slate-500 mt-1">Contact support at <span className="text-cyan-600 cursor-pointer">support@mesol.com</span> for assistance with rates.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div >

            <CustomerCreateModal
                isOpen={createModal.open}
                label={createModal.type === "main" ? "Main Customer" : "Third Party"}
                mainCustomerId={createModal.type === "third_party" ? formData.main_customer.partner_id : null}
                onClose={() => setCreateModal({ ...createModal, open: false })}
                onSuccess={(customer) => {
                    if (createModal.type === "main") {
                        handleDeepChange("main_customer", "name", customer.name);
                        handleDeepChange("main_customer", "partner_id", customer.partner_id);
                        setFormData(prev => ({ ...prev, third_party_customer: null }));
                        setNewMainCustomer(customer); // Add to dropdown cache
                    } else {
                        setFormData(prev => ({
                            ...prev,
                            third_party_customer: { name: customer.name, partner_id: customer.partner_id }
                        }));
                        setNewThirdPartyCustomer(customer); // Add to dropdown cache
                    }
                }}
            />
        </div >
    );
};

export default QuotationForm;
