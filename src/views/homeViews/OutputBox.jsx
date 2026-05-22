const OutputBox = ({ message }) => {
    return (
        <div className="max-w-screen-xl mx-auto px-6 mb-10">
            <h2 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">System Messages</h2>
            <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 transition-colors min-h-[100px] flex items-center">
                {!message ? (
                    <p className="text-sm text-gray-500 dark:text-gray-400 italic">Click an admin button above (Total Funds, Find, or Check Status) to see results here.</p>
                ) : (
                    <div className="flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <span className="text-4xl">{message.icon}</span>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white">{message.title}</h4>
                            <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                                {message.content}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OutputBox;

