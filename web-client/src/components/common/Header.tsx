import React from 'react';
import { MdAccountBalanceWallet } from 'react-icons/md';

export const Header: React.FC = () => {
    return (
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 flex items-center">
                            <MdAccountBalanceWallet className="text-2xl text-blue-600 mr-2" />
                            <h1 className="text-2xl font-bold text-gray-900">Billetera Virtual</h1>
                        </div>
                        <nav className="hidden md:ml-8 md:flex space-x-8">
                            <span className="text-gray-500 text-sm">Sistema de Pagos Seguro</span>
                        </nav>
                    </div>
                </div>
            </div>
        </header>
    );
};