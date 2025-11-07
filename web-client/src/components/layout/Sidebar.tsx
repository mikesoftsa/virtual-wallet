import React from 'react';
import { MdAttachMoney, MdPersonAdd, MdCreditCard, MdAccountBalanceWallet } from 'react-icons/md';
import { type TabType, type MenuItem } from '../../types';

interface MenuSection {
    title: string;
    items: MenuItem[];
}

interface SidebarProps {
    activeTab: TabType;
    onTabChange: (tab: TabType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
    const menuSections: MenuSection[] = [
        {
            title: 'Gestión de Clientes',
            items: [
                {
                    id: 'register',
                    name: 'Registrar Cliente',
                    icon: MdPersonAdd,
                    description: 'Registrar nuevo cliente en el sistema',
                }
            ]
        },
        {
            title: 'Operaciones de Billetera',
            items: [
                {
                    id: 'charge',
                    name: 'Recargar Billetera',
                    icon: MdAttachMoney,
                    description: 'Agregar saldo a la billetera virtual',
                },
                {
                    id: 'balance',
                    name: 'Consultar Saldo',
                    icon: MdAccountBalanceWallet,
                    description: 'Ver saldo actual de la billetera',
                }
            ]
        },
        {
            title: 'Sistema de Pagos',
            items: [
                {
                    id: 'pay',
                    name: 'Realizar Pago',
                    icon: MdCreditCard,
                    description: 'Pagar con token de confirmación'
                }
            ]
        }
    ];

    const handleItemClick = (itemId: TabType) => {
        onTabChange(itemId);
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 sticky top-8">
            <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Menú Principal</h2>
                <p className="text-sm text-gray-500 mt-1">Selecciona una operación</p>
            </div>

            <nav className="p-4 space-y-6">
                {menuSections.map((section, sectionIndex) => (
                    <div key={sectionIndex}>
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                            {section.title}
                        </h3>
                        <ul className="space-y-2">
                            {section.items.map((item) => {
                                const isActive = activeTab === item.id;
                                const IconComponent = item.icon;

                                return (
                                    <li key={item.id}>
                                        <button
                                            onClick={() => handleItemClick(item.id)}
                                            className={`w-full flex items-center px-3 py-3 text-sm rounded-lg transition-all duration-200 ${isActive
                                                ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm'
                                                : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                                                }`}
                                            aria-current={isActive ? 'page' : undefined}
                                        >
                                            <IconComponent className="text-xl mr-3 flex-shrink-0" />
                                            <div className="flex-1 text-left min-w-0">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-medium">{item.name}</span>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-1">{item.description}</p>
                                            </div>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>
        </div>
    );
};