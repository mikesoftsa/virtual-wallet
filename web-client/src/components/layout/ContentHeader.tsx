import React from 'react';
import { type MenuItem } from '../../types';


interface ContentHeaderProps {
    activeItem: MenuItem | undefined;
}

export const ContentHeader: React.FC<ContentHeaderProps> = ({ activeItem }) => {
    if (!activeItem) return null;

    const IconComponent = activeItem.icon;

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <IconComponent className="text-2xl mr-3 text-blue-600" />
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{activeItem.name}</h1>
                        <p className="text-gray-600">{activeItem.description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};