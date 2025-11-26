import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-6 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center text-gray-500 text-sm font-medium">
                <span>Developed by Save-Earth</span>
                <Heart size={16} className="ml-2 text-red-500 fill-current" />
            </div>
        </footer>
    );
};

export default Footer;
