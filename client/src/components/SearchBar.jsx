import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = React.forwardRef(({ onSearch, onSubmit }, ref) => {
    return (
        <div className="relative max-w-md mx-auto w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
                ref={ref}
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm transition-shadow shadow-sm hover:shadow-md"
                placeholder="Search by Cow ID..."
                onChange={(e) => onSearch && onSearch(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && onSubmit) {
                        onSubmit(e.target.value);
                    }
                }}
            />
        </div>
    );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
