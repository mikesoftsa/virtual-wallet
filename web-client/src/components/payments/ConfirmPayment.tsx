import React, { useState, useEffect } from 'react';
import { usePayments } from '../../hooks/usePayments';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { type PaymentSession } from '../../types';
import { MdAccessTime, MdError } from 'react-icons/md';

interface ConfirmPaymentProps {
    session: PaymentSession;
    onSuccess: (message: string) => void;
    onError: (message: string) => void;
    onComplete: () => void;
}

export const ConfirmPayment: React.FC<ConfirmPaymentProps> = ({
    session,
    onSuccess,
    onError,
    onComplete,
}) => {
    const { confirmPayment, loading, error, reset } = usePayments();
    const [token, setToken] = useState('');
    const [timeLeft, setTimeLeft] = useState(600);

    React.useEffect(() => {
        if (error) {
            onError(error);
            reset();
        }
    }, [error, onError, reset]);

    useEffect(() => {
        if (timeLeft <= 0) return;

        const timer = setTimeout(() => {
            setTimeLeft(timeLeft - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [timeLeft]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const confirmData = {
            sessionId: session.sessionId,
            token: token,
        };

        const result = await confirmPayment(confirmData);

        if (result?.success) {
            onSuccess('Pago confirmado exitosamente');
            onComplete();
        }
    };

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    };

    const isTokenValid = token.length === 6;

    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Confirmar Pago</h2>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                    <h3 className="text-lg font-semibold text-blue-800 mb-2">Información del Pago</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="font-medium text-blue-700">Monto:</span>
                        </div>
                        <div>
                            <span className="text-blue-900 font-bold">${session.amount.toFixed(2)}</span>
                        </div>
                        <div>
                            <span className="font-medium text-blue-700">Email:</span>
                        </div>
                        <div>
                            <span className="text-blue-900">{session.customerEmail}</span>
                        </div>
                        <div>
                            <span className="font-medium text-blue-700">Session ID:</span>
                        </div>
                        <div>
                            <span className="text-blue-900 font-mono text-xs">{session.sessionId}</span>
                        </div>
                    </div>
                </div>

                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <MdAccessTime className="text-yellow-500 text-lg mr-2" />
                            <span className="text-yellow-800 font-medium">Tiempo restante:</span>
                        </div>
                        <span className={`text-lg font-bold ${timeLeft < 60 ? 'text-red-600' : 'text-yellow-600'}`}>
                            {formatTime(timeLeft)}
                        </span>
                    </div>
                    {timeLeft < 60 && (
                        <p className="mt-2 text-sm text-yellow-700">
                            ¡Apúrate! El token expirará pronto.
                        </p>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="token" className="block text-sm font-medium text-gray-700 mb-2">
                            Token de Confirmación (6 dígitos)
                        </label>
                        <input
                            type="text"
                            id="token"
                            value={token}
                            onChange={(e) => setToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
                            required
                            maxLength={6}
                            pattern="[0-9]{6}"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center text-2xl font-mono tracking-widest"
                            placeholder="000000"
                            disabled={loading}
                        />
                        <p className="mt-2 text-sm text-gray-500">
                            Ingresa el token de 6 dígitos que se envió a tu email
                        </p>
                    </div>

                    <div className="flex justify-end space-x-4 pt-4">
                        <button
                            type="button"
                            onClick={onComplete}
                            className="px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={!isTokenValid || loading || timeLeft <= 0}
                            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {loading ? (
                                <>
                                    <LoadingSpinner size="sm" text="" />
                                    <span className="ml-2">Confirmando...</span>
                                </>
                            ) : (
                                'Confirmar Pago'
                            )}
                        </button>
                    </div>
                </form>

                {timeLeft <= 0 && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-center">
                            <MdError className="text-red-500 text-lg mr-2" />
                            <span className="text-red-800 font-medium">El token ha expirado</span>
                        </div>
                        <p className="mt-1 text-sm text-red-700">
                            Por favor, inicia un nuevo proceso de pago.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};