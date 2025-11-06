import React, { useState, useEffect, useCallback } from 'react';
import { useCustomers } from '../../hooks/useCustomers';
import { LoadingSpinner } from '../common/LoadingSpinner';
import type { CreateCustomerRequest } from '../../types';

interface CustomerFormProps {
    onSuccess: (message: string) => void;
    onError: (message: string) => void;
}

const INITIAL_FORM_DATA: CreateCustomerRequest = {
    document: '',
    names: '',
    email: '',
    celular: '',
};

export const CustomerForm: React.FC<CustomerFormProps> = ({ onSuccess, onError }) => {
    const { createCustomer, loading, error, reset } = useCustomers();
    const [formData, setFormData] = useState<CreateCustomerRequest>(INITIAL_FORM_DATA);

    useEffect(() => {
        if (error) {
            onError(error);
            reset();
        }
    }, [error, onError, reset]);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const result = await createCustomer(formData);

        if (result) {
            onSuccess('Cliente registrado exitosamente');
            setFormData(INITIAL_FORM_DATA);
            reset();
        }
    };

    const isFormValid = Boolean(
        formData.document.trim() &&
        formData.names.trim() &&
        formData.email.trim() &&
        formData.celular.trim()
    );

    return (
        <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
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
                        <label htmlFor="names" className="block text-sm font-medium text-gray-700 mb-1">
                            Nombres Completos *
                        </label>
                        <input
                            type="text"
                            id="names"
                            name="names"
                            value={formData.names}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Ingrese los nombres completos"
                            disabled={loading}
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email *
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Ingrese el email"
                            disabled={loading}
                        />
                    </div>
                </div>

                <div className="flex justify-end pt-4">
                    <button
                        type="submit"
                        disabled={!isFormValid || loading}
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {loading ? (
                            <>
                                <LoadingSpinner size="sm" text="" />
                                <span className="ml-2">Registrando...</span>
                            </>
                        ) : (
                            'Registrar Cliente'
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};