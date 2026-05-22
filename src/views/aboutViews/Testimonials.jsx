const Testimonials = () => {
    return (
        <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700 dark:text-green-400">What People Say</h2>
            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 border border-gray-100 dark:border-gray-700 transition-colors hover:shadow-xl">
                    <p className="italic text-gray-600 dark:text-gray-300">"Thanks to this NGO, I have completed my education and now I am helping others."</p>
                    <p className="mt-4 font-bold text-green-600 dark:text-green-400">– Ali, Volunteer</p>
                </div>
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 border border-gray-100 dark:border-gray-700 transition-colors hover:shadow-xl">
                    <p className="italic text-gray-600 dark:text-gray-300">"They helped me get proper schooling when I had no resources. Forever grateful!"</p>
                    <p className="mt-4 font-bold text-green-600 dark:text-green-400">– Sara, Beneficiary</p>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
