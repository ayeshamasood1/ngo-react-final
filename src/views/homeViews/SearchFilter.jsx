const SearchFilter = ({
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    onTotalFunds,
    onFindCampaign,
    onCheckStatus
}) => {
    const filters = [
        { id: 'all', label: 'All' },
        { id: 'multan', label: '📍 Multan' },
        { id: 'lahore', label: '📍 Lahore' },
        { id: 'karachi', label: '📍 Karachi' },
        { id: 'high', label: '⬆ High Goal' },
        { id: 'low', label: '⬇ Low Goal' },
        { id: 'funded', label: '✅ Fully Funded' },
        { id: 'half', label: '🔄 Half Funded' },
        { id: 'sort_goal', label: '📊 Sort by Goal' },
        { id: 'top_rated', label: '⭐ Top Rated' },
        { id: 'recent', label: '🕐 Recently Added' }
    ];

    return (
        <section className="py-10 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-screen-xl mx-auto px-6">
                <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">Explore Campaigns</h2>
                <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full md:w-1/2 mx-auto block border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white p-3 rounded-xl mb-6 focus:ring-2 focus:ring-green-400 focus:outline-none transition-colors" 
                    placeholder="🔍 Search by name, location, or category..." 
                />
                
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {filters.map(f => (
                        <button 
                            key={f.id}
                            onClick={() => setActiveFilter(f.id)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                                activeFilter === f.id 
                                    ? 'bg-green-700 text-white ring-2 ring-green-400 ring-offset-2 dark:ring-offset-gray-900' 
                                    : 'bg-green-600 text-white hover:bg-green-700'
                            }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>
                
                <div className="flex flex-wrap justify-center gap-2">
                    <button onClick={onTotalFunds} className="bg-green-600 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-green-700 transition-all">💰 Total Funds</button>
                    <button onClick={onFindCampaign} className="bg-green-600 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-green-700 transition-all">🔍 Find Campaign</button>
                    <button onClick={onCheckStatus} className="bg-green-600 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-green-700 transition-all">📊 Check Status</button>
                </div>
            </div>
        </section>
    );
};

export default SearchFilter;
