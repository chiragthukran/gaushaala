import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CowCard from '../components/CowCard';
import SearchBar from '../components/SearchBar';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Heart, Activity } from 'lucide-react';

import API_URL from '../config';

const Home = () => {
    const [cows, setCows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const searchInputRef = React.useRef(null);

    useEffect(() => {
        if (location.hash === '#search' && searchInputRef.current) {
            // Small timeout to ensure scroll happens first or element is ready
            setTimeout(() => {
                searchInputRef.current.focus();
            }, 100);
        }
    }, [location.hash]);

    useEffect(() => {
        if (user) {
            fetchCows();
        } else {
            setLoading(false);
            setCows([]);
        }
    }, [searchTerm, filterStatus, user]);

    const fetchCows = async () => {
        try {
            // We can filter on client side for now since we fetch all cows for search anyway
            // Or update API. Let's do client side filtering for simplicity if list is small, 
            // but better to do it in render or fetch. 
            // Let's fetch all matching search, then filter by status in render or here.
            // Actually, let's pass it to API if we want to be robust, but for now let's just filter the results.
            const res = await axios.get(`${API_URL}/api/cows?search=${searchTerm}`);
            let data = res.data;
            if (filterStatus !== 'All') {
                data = data.filter(cow => cow.healthStatus === filterStatus);
            }
            setCows(data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const handleSearch = (term) => {
        setSearchTerm(term);
    };

    const handlePublicSearch = (term) => {
        if (term.trim()) {
            navigate(`/cow/${term.trim()}`);
        }
    };

    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent z-0"></div>
                <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-24 text-center">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-dark tracking-tight mb-6">
                        Modern <span className="text-primary">CowShelter</span> Management
                    </h1>


                    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
                        <Link to="/login" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-primary hover:bg-secondary transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                            Manager Login
                            <ArrowRight size={20} className="ml-2" />
                        </Link>
                        <Link to="/register" className="inline-flex items-center justify-center px-8 py-3 border border-gray-200 text-base font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 transition-all shadow-sm hover:shadow-md">
                            Sign Up
                        </Link>
                    </div>


                </div>
            </div>

            {/* Search Section */}
            <div id="search" className="max-w-2xl mx-auto">
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-dark">Find a Cow</h2>
                    <p className="text-gray-500">Search by Tag ID to view details</p>
                </div>
                <SearchBar ref={searchInputRef} onSearch={handleSearch} onSubmit={handlePublicSearch} />

                {user && (
                    <div className="flex justify-center mt-6 gap-2 flex-wrap">
                        {['All', 'Healthy', 'Sick', 'Recovered', 'Under Treatment'].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filterStatus === status
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Results Section */}
            {loading ? (
                <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cows.map((cow) => (
                        <motion.div
                            key={cow._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <CowCard cow={cow} />
                        </motion.div>
                    ))}
                    {cows.length === 0 && (
                        <div className="col-span-full text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                            <p className="text-gray-500">No cows found matching your search.</p>
                        </div>
                    )}
                </div>
            )}
            {/* Features Section */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-gray-100 pt-8 pb-12">
                <div className="flex flex-col items-center">
                    <div className="p-3 bg-blue-50 rounded-full text-blue-600 mb-3">
                        <Shield size={24} />
                    </div>
                    <h3 className="font-bold text-dark">Secure Records</h3>
                    <p className="text-sm text-gray-500">Safe & accessible data</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="p-3 bg-red-50 rounded-full text-red-600 mb-3">
                        <Heart size={24} />
                    </div>
                    <h3 className="font-bold text-dark">Health Tracking</h3>
                    <p className="text-sm text-gray-500">Monitor vital stats</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="p-3 bg-green-50 rounded-full text-green-600 mb-3">
                        <Activity size={24} />
                    </div>
                    <h3 className="font-bold text-dark">Medical History</h3>
                    <p className="text-sm text-gray-500">Complete treatment logs</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
