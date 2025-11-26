import React, { useState } from 'react';
import { X, Calendar, CheckCircle, Clock } from 'lucide-react';

const TreatmentActionModal = ({ treatment, onClose, onUpdate }) => {
    const [status, setStatus] = useState(treatment.status);
    const [date, setDate] = useState(treatment.date ? new Date(treatment.date).toISOString().split('T')[0] : '');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await onUpdate(treatment._id, { status, date });
        setLoading(false);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                    <h3 className="text-lg font-bold text-dark">Modify Treatment</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Medicine</label>
                        <div className="text-dark font-bold">{treatment.medicine}</div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <div className="flex space-x-2">
                            <button
                                type="button"
                                onClick={() => setStatus('Scheduled')}
                                className={`flex-1 py-2 px-4 rounded-lg border ${status === 'Scheduled'
                                    ? 'bg-yellow-50 border-yellow-200 text-yellow-700'
                                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                                    } flex items-center justify-center transition-colors`}
                            >
                                <Clock size={18} className="mr-2" />
                                Scheduled
                            </button>
                            <button
                                type="button"
                                onClick={() => setStatus('Completed')}
                                className={`flex-1 py-2 px-4 rounded-lg border ${status === 'Completed'
                                    ? 'bg-green-50 border-green-200 text-green-700'
                                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                                    } flex items-center justify-center transition-colors`}
                            >
                                <CheckCircle size={18} className="mr-2" />
                                Completed
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TreatmentActionModal;
