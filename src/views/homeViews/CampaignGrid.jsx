import { formatId, truncateText, generateStars, formatCurrency } from '../../utils/stringUtils';

const CampaignGrid = ({ campaigns }) => {
    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            <h2 className="text-center text-3xl font-bold mb-10 text-gray-800 dark:text-white">Active Campaigns</h2>
            <div className="max-w-screen-xl mx-auto grid md:grid-cols-3 gap-6 px-6">
                {campaigns.length === 0 ? (
                    <p className="text-center col-span-3 text-gray-500 dark:text-gray-400 py-10 text-lg">
                        No campaigns found matching your criteria.
                    </p>
                ) : (
                    campaigns.map(c => {
                        const progress = Math.min(Math.round((c.collected / c.goal) * 100), 100);
                        return (
                            <div key={c.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs px-3 py-1 rounded-full font-medium">{c.category}</span>
                                    <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">#{formatId(c.id)}</span>
                                </div>
                                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-1">{c.title}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">📍 {c.location}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{truncateText(c.description, 70)}</p>
                                <div className="text-yellow-500 text-sm mb-3">
                                    {generateStars(c.rating)} <span className="text-gray-400 dark:text-gray-500">({c.rating})</span>
                                </div>
                                <div className="mb-2">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-gray-600 dark:text-gray-400">Progress</span>
                                        <span className={`font-semibold ${progress >= 100 ? 'text-green-600' : 'text-blue-600'}`}>{progress}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                        <div 
                                            className={`h-2.5 rounded-full transition-all duration-700 ${progress >= 100 ? 'bg-green-500' : progress >= 50 ? 'bg-blue-500' : 'bg-yellow-500'}`} 
                                            style={{ width: `${progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className="flex justify-between text-sm mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                                    <span className="text-gray-500 dark:text-gray-400">Goal: Rs {formatCurrency(c.goal)}</span>
                                    <span className="text-green-600 dark:text-green-400 font-semibold">Rs {formatCurrency(c.collected)}</span>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </section>
    );
};

export default CampaignGrid;
