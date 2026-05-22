const Timeline = () => {
    return (
        <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700 dark:text-green-400">Our Journey</h2>
            <div className="relative border-l-2 border-green-300 dark:border-green-700 ml-4">
                <div className="mb-8 ml-6">
                    <span className="bg-green-600 text-white rounded-full px-3 py-1 text-sm font-bold">2015</span>
                    <p className="mt-2 text-gray-700 dark:text-gray-300">Founded our NGO with a mission to help underprivileged communities.</p>
                </div>
                <div className="mb-8 ml-6">
                    <span className="bg-green-600 text-white rounded-full px-3 py-1 text-sm font-bold">2017</span>
                    <p className="mt-2 text-gray-700 dark:text-gray-300">First community clean water project completed.</p>
                </div>
                <div className="mb-8 ml-6">
                    <span className="bg-green-600 text-white rounded-full px-3 py-1 text-sm font-bold">2020</span>
                    <p className="mt-2 text-gray-700 dark:text-gray-300">Expanded services to three new regions across Pakistan.</p>
                </div>
                <div className="mb-8 ml-6">
                    <span className="bg-green-600 text-white rounded-full px-3 py-1 text-sm font-bold">2024</span>
                    <p className="mt-2 text-gray-700 dark:text-gray-300">Launched digital campaign management platform.</p>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
