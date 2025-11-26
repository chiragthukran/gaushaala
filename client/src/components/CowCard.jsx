import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Activity } from 'lucide-react';

const CowCard = ({ cow }) => {
    return (
        <Link to={`/cows/${cow.tagId}`} className="block group">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                <div className="aspect-w-16 aspect-h-9 bg-gray-200 relative overflow-hidden h-48">
                    <img
                        src={cow.imageUrl || 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
                        alt={cow.name}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-semibold text-primary shadow-sm">
                        ID: {cow.tagId}
                    </div>
                </div>
                <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-dark group-hover:text-primary transition-colors">{cow.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${cow.healthStatus === 'Healthy' ? 'bg-green-100 text-green-800' :
                                cow.healthStatus === 'Sick' ? 'bg-red-100 text-red-800' :
                                    'bg-yellow-100 text-yellow-800'
                            }`}>
                            {cow.healthStatus}
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm mb-4">{cow.breed} • {cow.age} years old</p>

                    <div className="flex items-center text-sm text-gray-400">
                        <Activity size={16} className="mr-1" />
                        <span>Last checkup: {new Date(cow.updatedAt).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default CowCard;
