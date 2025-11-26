import React from 'react';
import { Calendar, Pill, User } from 'lucide-react';

const TreatmentHistory = ({ treatments }) => {
    if (!treatments || treatments.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                No treatment history recorded.
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {treatments.sort((a, b) => new Date(b.date) - new Date(a.date)).map((treatment, index) => (
                <div key={index} className="relative pl-8 pb-6 border-l-2 border-gray-200 last:border-0 last:pb-0">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm"></div>
                    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                        <div className="flex flex-wrap justify-between items-start mb-2 gap-2">
                            <div className="flex items-center text-sm text-gray-500 font-medium">
                                <Calendar size={14} className="mr-1.5" />
                                {new Date(treatment.date).toLocaleDateString()}
                            </div>
                            {treatment.vetName && (
                                <div className="flex items-center text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
                                    <User size={12} className="mr-1" />
                                    Vet: {treatment.vetName}
                                </div>
                            )}
                        </div>
                        <div className="flex items-start mb-2">
                            <Pill size={16} className="mr-2 text-primary mt-1 flex-shrink-0" />
                            <h4 className="font-semibold text-dark">{treatment.medicine}</h4>
                        </div>
                        {treatment.description && (
                            <p className="text-gray-600 text-sm ml-6">{treatment.description}</p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TreatmentHistory;
