import React from 'react';
import { Building2, Zap } from 'lucide-react';

interface CompanySelectionProps {
    onSelectCompany: (company: 'MESOL' | 'IRI') => void;
}

const CompanySelection: React.FC<CompanySelectionProps> = ({ onSelectCompany }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-blue-50 flex items-center justify-center p-6">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-black text-slate-800 mb-4">
                        Quotation System
                        <span className="text-cyan-500">.</span>
                    </h1>
                    <p className="text-xl text-slate-600 font-medium">
                        Select Your Company
                    </p>
                </div>

                {/* Company Selection Cards */}
                <div className="grid md:grid-cols-2 gap-8">
                    {/* MESOL SOLAR Card */}
                    <button
                        onClick={() => onSelectCompany('MESOL')}
                        className="group relative bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-cyan-500 overflow-hidden"
                    >
                        {/* Background Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        {/* Content */}
                        <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                            {/* Icon */}
                            <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <Zap size={48} className="text-white" />
                            </div>

                            {/* Title */}
                            <div>
                                <h2 className="text-3xl font-black text-slate-800 mb-2">
                                    MESOL (PVT) LTD.
                                </h2>
                                <p className="text-sm text-slate-500 font-medium">
                                    Mesol Quotation System
                                </p>
                            </div>

                            {/* Arrow */}
                            <div className="pt-4">
                                <div className="px-6 py-2 bg-cyan-100 text-cyan-700 rounded-full text-sm font-bold group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                                    Continue →
                                </div>
                            </div>
                        </div>
                    </button>

                    {/* IRI Card */}
                    <button
                        onClick={() => onSelectCompany('IRI')}
                        className="group relative bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-purple-500 overflow-hidden"
                    >
                        {/* Background Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                        {/* Content */}
                        <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                            {/* Icon */}
                            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <Building2 size={48} className="text-white" />
                            </div>

                            {/* Title */}
                            <div>
                                <h2 className="text-3xl font-black text-slate-800 mb-2">
                                    IRI TRADERS
                                </h2>
                                <p className="text-sm text-slate-500 font-medium">
                                    IRI Quotation System
                                </p>
                            </div>

                            {/* Arrow */}
                            <div className="pt-4">
                                <div className="px-6 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-bold group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                    Continue →
                                </div>
                            </div>
                        </div>
                    </button>
                </div>

                {/* Footer */}
                <div className="text-center mt-12">
                    <p className="text-sm text-slate-400">
                        Enterprise Edition • v2.0
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CompanySelection;
