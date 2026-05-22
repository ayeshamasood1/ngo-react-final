const Statistics = () => {
    return (
        <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700 dark:text-green-400">Our Impact</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-800 dark:to-gray-700 p-8 rounded-xl shadow-lg border border-green-200 dark:border-gray-600 transition-colors">
                    <p className="text-5xl font-extrabold text-green-700 dark:text-green-400">1000+</p>
                    <p className="mt-2 text-gray-600 dark:text-gray-300 font-medium">Children Educated</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-800 dark:to-gray-700 p-8 rounded-xl shadow-lg border border-green-200 dark:border-gray-600 transition-colors">
                    <p className="text-5xl font-extrabold text-green-700 dark:text-green-400">50+</p>
                    <p className="mt-2 text-gray-600 dark:text-gray-300 font-medium">Projects Completed</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-800 dark:to-gray-700 p-8 rounded-xl shadow-lg border border-green-200 dark:border-gray-600 transition-colors">
                    <p className="text-5xl font-extrabold text-green-700 dark:text-green-400">200+</p>
                    <p className="mt-2 text-gray-600 dark:text-gray-300 font-medium">Volunteers Engaged</p>
                </div>
            </div>
        </section>
    );
};

export default Statistics;
