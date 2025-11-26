import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import TreatmentHistory from '../components/TreatmentHistory';
import PrintableQRCode from '../components/PrintableQRCode';
import { ArrowLeft, Activity, Tag, Calendar, QrCode } from 'lucide-react';

import API_URL from '../config';

const CowProfile = () => {
    const { tagId } = useParams();
    const [cow, setCow] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showQR, setShowQR] = useState(false);

    useEffect(() => {
        const fetchCow = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/cows/${tagId}`);
                setCow(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchCow();
    }, [tagId]);

    if (loading) {
        return (
            <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (!cow) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-700">Cow not found</h2>
                <Link to="/" className="text-primary hover:underline mt-4 inline-block">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <Link to="/" className="inline-flex items-center text-gray-500 hover:text-primary transition-colors">
                    <ArrowLeft size={20} className="mr-2" />
                    Back to List
                </Link>
                <button
                    onClick={() => setShowQR(true)}
                    className="inline-flex items-center px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-colors"
                >
                    <QrCode size={18} className="mr-2" />
                    Get QR Code
                </button>
            </div>

            {showQR && <PrintableQRCode cow={cow} onClose={() => setShowQR(false)} />}

            <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100 mb-8">
                <div className="md:flex">
                    <div className="md:w-1/2 h-64 md:h-auto relative">
                        <img
                            src={cow.imageUrl || 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
                            alt={cow.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-sm font-bold text-primary shadow-sm flex items-center">
                            <Tag size={16} className="mr-1.5" />
                            ID: {cow.tagId}
                        </div>
                    </div>
                    <div className="p-8 md:w-1/2">
                        <div className="flex justify-between items-start mb-4">
                            <h1 className="text-3xl font-bold text-dark">{cow.name}</h1>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${cow.healthStatus === 'Healthy' ? 'bg-green-100 text-green-800' :
                                cow.healthStatus === 'Sick' ? 'bg-red-100 text-red-800' :
                                    'bg-yellow-100 text-yellow-800'
                                }`}>
                                {cow.healthStatus}
                            </span>
                        </div>

                        <div className="space-y-4 text-gray-600">
                            <div className="flex items-center">
                                <span className="font-semibold w-24">Breed:</span>
                                <span>{cow.breed}</span>
                            </div>
                            <div className="flex items-center">
                                <span className="font-semibold w-24">Age:</span>
                                <span>{cow.age} years</span>
                            </div>
                            <div className="flex items-center">
                                <span className="font-semibold w-24 flex items-center">
                                    <Calendar size={16} className="mr-1.5 text-gray-400" />
                                    Added:
                                </span>
                                <span>{new Date(cow.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center">
                                <span className="font-semibold w-24 flex items-center">
                                    <Activity size={16} className="mr-1.5 text-gray-400" />
                                    Updated:
                                </span>
                                <span>{new Date(cow.updatedAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Scheduled Treatments Section */}
            {cow.treatments.some(t => t.status === 'Scheduled') && (
                <div className="mb-8 bg-yellow-50 border border-yellow-100 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-yellow-800 mb-4 flex items-center">
                        <Calendar className="mr-2" size={20} />
                        Upcoming Treatments
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {cow.treatments.filter(t => t.status === 'Scheduled').map((treatment, index) => (
                            <div key={index} className="bg-white p-4 rounded-xl border border-yellow-100 shadow-sm">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="font-bold text-dark">{treatment.medicine}</span>
                                    <span className="text-xs font-bold text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">
                                        Due: {new Date(treatment.date).toLocaleDateString()}
                                    </span>
                                </div>
                                {treatment.description && (
                                    <p className="text-sm text-gray-600 mb-2">{treatment.description}</p>
                                )}
                                <div className="text-xs text-gray-400">
                                    Prescribed by: {treatment.vetName || 'N/A'}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-dark px-2">Treatment Record</h2>
                <TreatmentHistory treatments={cow.treatments} />
            </div>
        </div>
    );
};

export default CowProfile;
