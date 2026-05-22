const Team = () => {
    return (
        <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700 dark:text-green-400">Meet Our Team</h2>
            <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 text-center border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1">
                    <div className="w-24 h-24 bg-green-100 dark:bg-green-900 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">👩‍💼</div>
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white">Ayesha Masood</h3>
                    <p className="text-green-600 dark:text-green-400">Founder & Director</p>
                </div>
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 text-center border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1">
                    <div className="w-24 h-24 bg-green-100 dark:bg-green-900 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">👨‍💼</div>
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white">Nadir Latif Butt</h3>
                    <p className="text-green-600 dark:text-green-400">Project Manager</p>
                </div>
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 text-center border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1">
                    <div className="w-24 h-24 bg-green-100 dark:bg-green-900 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">👩‍🏫</div>
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white">Iqra Tanveer</h3>
                    <p className="text-green-600 dark:text-green-400">Community Coordinator</p>
                </div>
            </div>
        </section>
    );
};

export default Team;
