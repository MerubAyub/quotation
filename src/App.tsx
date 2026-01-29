import { useState } from 'react';
import QuotationForm from './QuotationForm';
import CompanySelection from './CompanySelection';

function App() {
  const [selectedCompany, setSelectedCompany] = useState<'MESOL' | 'IRI' | null>(null);

  // Show company selection if no company is selected
  if (!selectedCompany) {
    return <CompanySelection onSelectCompany={setSelectedCompany} />;
  }

  // Show quotation form with selected company
  return (
    <div className="min-h-screen bg-gray-50">
      <QuotationForm company={selectedCompany} onBack={() => setSelectedCompany(null)} />
    </div>
  );
}

export default App;
