import React, { useState } from 'react';
import { usePayments } from '../../hooks/usePayments';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ConfirmPayment } from './ConfirmPayment';

interface PaymentFormProps {
    onSuccess: (message: string) => void;
    onError: (message: string) => void;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ onSuccess, onError }) => {
    const { createPayment, currentSession, loading, error, reset } = usePayments();
    const [formData, setFormData] = useState({
        document: '',
        celular: '',
        amount: '',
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

        const paymentData = {
            document: formData.document,
            celular: formData.celular,
            amount: parseFloat(formData.amount),
        };

        const result = await createPayment(paymentData);

        if (result) {
            onSuccess('Pago iniciado. Se ha enviado un token de confirmación a su email.');
        }
    };

    const handlePaymentComplete = () => {
        setFormData({ document: '', celular: '', amount: '' });
        reset();
    };

    if (currentSession) {
        return (
            <ConfirmPayment
                session={currentSession}
                onSuccess={onSuccess}
                onError={onError}
                onComplete={handlePaymentComplete}
            />
        );
    }

    const isFormValid = formData.document && formData.celular && formData.amount && parseFloat(formData.amount) > 0;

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

                    <div className="sm:col-span-2">
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                            Monto del Pago *
                        </label>
                        <div className="mt-1 relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-500 sm:text-sm">$</span>
                            </div>
                            <input
                                type="number"
                                id="amount"
                                name="amount"
                                value={formData.amount}
                                onChange={handleChange}
                                min="0.01"
                                step="0.01"
                                required
                                className="block w-full pl-7 pr-12 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="0.00"
                                disabled={loading}
                            />
                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                <span className="text-gray-500 sm:text-sm">USD</span>
                            </div>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">El sistema generará un token de 6 dígitos para confirmar el pago</p>
                    </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <span className="text-yellow-400">🔒</span>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-yellow-800">Pago Seguro</h3>
                            <div className="mt-2 text-sm text-yellow-700">
                                <p>Para completar el pago, necesitarás confirmarlo con un token de 6 dígitos que se enviará a tu email.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={!isFormValid || loading}
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? (
                            <>
                                <LoadingSpinner size="sm" text="" />
                                <span className="ml-2">Iniciando Pago...</span>
                            </>
                        ) : (
                            'Iniciar Pago'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};