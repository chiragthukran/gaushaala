import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Search, Edit, Trash2, FileText, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import CowForm from '../components/CowForm';
import TreatmentForm from '../components/TreatmentForm';
import TreatmentActionModal from '../components/TreatmentActionModal';
import DashboardCharts from '../components/DashboardCharts';
import API_URL from '../config';

const AdminDashboard = () => {
    const [cows, setCows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showCowForm, setShowCowForm] = useState(false);
    const [showTreatmentForm, setShowTreatmentForm] = useState(false);
    const [selectedCow, setSelectedCow] = useState(null);
    const [editingCow, setEditingCow] = useState(null);
    const [modifyingTreatment, setModifyingTreatment] = useState(null); // { treatment, cowId }

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchCows();
    }, [searchTerm]);

    const fetchCows = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/cows?search=${searchTerm}`);
            setCows(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleAddCow = async (formData) => {
        try {
            await axios.post(`${API_URL}/api/cows`, formData);
            setShowCowForm(false);
            fetchCows();
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || 'Error adding cow');
        }
    };

    const handleDeleteCow = async (tagId) => {
        if (!window.confirm('Are you sure you want to delete this cow? This action cannot be undone.')) return;
        try {
            await axios.delete(`${API_URL}/api/cows/${tagId}`);
            fetchCows();
        } catch (err) {
            console.error(err);
            alert('Error deleting cow');
        }
    };

    const handleUpdateCow = async (formData) => {
        try {
            await axios.put(`${API_URL}/api/cows/${formData.tagId}`, formData);
            setShowCowForm(false);
            setEditingCow(null);
            fetchCows();
        } catch (err) {
            console.error(err);
            alert('Error updating cow');
        }
    };

    const handleAddTreatment = async (formData) => {
        try {
            await axios.post(`${API_URL}/api/cows/${selectedCow.tagId}/treatments`, formData);
            setShowTreatmentForm(false);
            setSelectedCow(null);
            // Optionally update health status if logic exists
            fetchCows();
        } catch (err) {
            console.error(err);
            alert('Error adding treatment');
        }
    };

    const handleUpdateTreatment = async (treatmentId, updates) => {
        try {
            await axios.put(`${API_URL}/api/cows/${modifyingTreatment.cowId}/treatments/${treatmentId}`, updates);
            setModifyingTreatment(null);
            fetchCows();
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || 'Error updating treatment');
        }
    };

    const openEditModal = (cow) => {
        setEditingCow(cow);
        setShowCowForm(true);
    };

    const openTreatmentModal = (cow) => {
        setSelectedCow(cow);
        setShowTreatmentForm(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-dark">Manager Dashboard</h1>
                    <p className="text-gray-500 mt-1">Welcome back, {user?.username}</p>
                    <p className="text-xs text-gray-400">Shelter ID: {user?.shelterId}</p>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={() => setShowCowForm(true)}
                        className="flex items-center px-4 py-2 bg-primary text-white rounded-xl hover:bg-secondary transition-colors shadow-sm"
                    >
                        <Plus size={20} className="mr-2" />
                        Add New Cow
                    </button>
                </div>
            </div>

            {!loading && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Upcoming Treatments - Moved to Top/Side */}
                    <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <h3 className="text-lg font-bold text-dark mb-4">Upcoming Treatments</h3>
                        <div className="flex overflow-x-auto gap-4 pb-2">
                            {cows.flatMap(c => c.treatments.filter(t => t.status === 'Scheduled').map(t => ({ ...t, cowName: c.name, cowId: c.tagId })))
                                .sort((a, b) => new Date(a.date) - new Date(b.date))
                                .map((treatment, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => setModifyingTreatment({ treatment, cowId: treatment.cowId })}
                                        className="flex-shrink-0 w-64 p-4 bg-gray-50 rounded-lg border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors"
                                    >
                                        <div className="flex items-center mb-2">
                                            <div className="w-2 h-2 rounded-full bg-yellow-400 mr-2"></div>
                                            <span className="text-xs font-bold text-gray-500 uppercase">Due: {new Date(treatment.date).toLocaleDateString()}</span>
                                        </div>
                                        <p className="text-sm font-bold text-dark">{treatment.medicine}</p>
                                        <p className="text-xs text-gray-500 mt-1">Cow: {treatment.cowName} ({treatment.cowId})</p>
                                    </div>
                                ))}
                            {cows.flatMap(c => c.treatments.filter(t => t.status === 'Scheduled')).length === 0 && (
                                <p className="text-sm text-gray-500 w-full text-center py-4">No upcoming treatments scheduled.</p>
                            )}
                        </div>
                    </div>

                    {/* Cow List */}
                    <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                            <div className="relative max-w-xs w-full">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Search className="h-4 w-4 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                                    placeholder="Search cows..."
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cow</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Remarks</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Checkup</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {loading ? (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-4 text-center">Loading...</td>
                                        </tr>
                                    ) : cows.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No cows found.</td>
                                        </tr>
                                    ) : (
                                        cows.map((cow) => (
                                            <tr key={cow._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="h-10 w-10 flex-shrink-0">
                                                            <img className="h-10 w-10 rounded-full object-cover" src={cow.imageUrl || 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'} alt="" />
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-medium text-gray-900">{cow.name}</div>
                                                            <div className="text-sm text-gray-500">ID: {cow.tagId}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${cow.healthStatus === 'Healthy' ? 'bg-green-100 text-green-800' :
                                                        cow.healthStatus === 'Sick' ? 'bg-red-100 text-red-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                        {cow.healthStatus}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {cow.remarks || '-'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {new Date(cow.updatedAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                                    <button
                                                        onClick={() => openTreatmentModal(cow)}
                                                        className="text-primary hover:text-secondary inline-flex items-center"
                                                        title="Add Treatment"
                                                    >
                                                        <FileText size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => openEditModal(cow)}
                                                        className="text-gray-600 hover:text-gray-900 inline-flex items-center"
                                                        title="Edit Details"
                                                    >
                                                        <Edit size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteCow(cow.tagId)}
                                                        className="text-red-500 hover:text-red-700 inline-flex items-center"
                                                        title="Delete Cow"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            {showCowForm && (
                <CowForm
                    cow={editingCow}
                    onSubmit={editingCow ? handleUpdateCow : handleAddCow}
                    onCancel={() => { setShowCowForm(false); setEditingCow(null); }}
                />
            )}

            {showTreatmentForm && (
                <TreatmentForm
                    tagId={selectedCow?.tagId}
                    onSubmit={handleAddTreatment}
                    onCancel={() => { setShowTreatmentForm(false); setSelectedCow(null); }}
                />
            )}

            {modifyingTreatment && (
                <TreatmentActionModal
                    treatment={modifyingTreatment.treatment}
                    onClose={() => setModifyingTreatment(null)}
                    onUpdate={handleUpdateTreatment}
                />
            )}
        </div>
    );
};

export default AdminDashboard;
