import React, { useState } from 'react';
import { useWallets } from '../../hooks/useWallets';
import { LoadingSpinner } from '../common/LoadingSpinner';

interface BalanceCheckProps {
    onSuccess: (message: string) => void;
    onError: (message: string) => void;
}

export const BalanceCheck: React.FC<BalanceCheckProps> = ({ onSuccess, onError }) => {
    const { checkBalance, wallet, loading, error, reset } = useWallets();
    const [formData, setFormData] = useState({
        document: '',
        celular: '',
    });

    React.useEffect(() => {
        if (error) {
            onError(error);
            reset();
        }
    }, [error, onError, reset]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const result = await checkBalance(formData);

        if (result) {
            onSuccess(`Saldo consultado exitosamente`);
        }
    };

    const handleReset = () => {
        setFormData({ document: '', celular: '' });
        reset();
    };

    const isFormValid = formData.document && formData.celular;

    return (
        <div className="max-w-2xl mx-auto">

            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                        <label htmlFor="document" className="block text-sm font-medium text-gray-700 mb-1">
                            Documento *
                        </label>
                        <input
                            type="text"
                            id="document"
                            name="document"
                            value={formData.document}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Ingrese el documento"
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label htmlFor="celular" className="block text-sm font-medium text-gray-700 mb-1">
                            Celular *
                        </label>
                        <input
                            type="tel"
                            id="celular"
                            name="celular"
                            value={formData.celular}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Ingrese el celular"
                            disabled={loading}
                        />
                    </div>
                </div>

                {wallet && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-blue-800 mb-2">Información de Saldo</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="font-medium text-blue-700">Saldo Actual:</span>
                            </div>
                            <div>
                                <span className="text-blue-900 font-bold text-lg">${parseFloat(wallet.balance.toString()).toFixed(2)}</span>
                            </div>
                            <div>
                                <span className="font-medium text-blue-700">Última Actualización:</span>
                            </div>
                            <div>
                                <span className="text-blue-900">
                                    {wallet.updatedAt ? new Date(wallet.updatedAt).toLocaleString() : 'N/A'}
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex justify-end space-x-4 pt-4">
                    <button
                        type="button"
                        onClick={handleReset}
                        className="px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                        Limpiar
                    </button>
                    <button
                        type="submit"
                        disabled={!isFormValid || loading}
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? (
                            <>
                                <LoadingSpinner size="sm" text="" />
                                <span className="ml-2">Consultando...</span>
                            </>
                        ) : (
                            'Consultar Saldo'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};