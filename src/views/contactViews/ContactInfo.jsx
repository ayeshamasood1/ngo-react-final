const ContactInfo = () => {
    return (
        <div className="flex-1 flex flex-col justify-start space-y-5 mt-10 md:mt-0">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl text-center border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="text-3xl mb-2">📧</div>
                <h3 className="font-bold text-green-700 dark:text-green-400 text-lg">Email</h3>
                <p className="text-gray-600 dark:text-gray-300 mt-1">info@shajarhope.org</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl text-center border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="text-3xl mb-2">📞</div>
                <h3 className="font-bold text-green-700 dark:text-green-400 text-lg">Phone</h3>
                <p className="text-gray-600 dark:text-gray-300 mt-1">+92 300 0000000</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl text-center border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="text-3xl mb-2">📍</div>
                <h3 className="font-bold text-green-700 dark:text-green-400 text-lg">Address</h3>
                <p className="text-gray-600 dark:text-gray-300 mt-1">Lahore, Pakistan</p>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl text-center border border-gray-100 dark:border-gray-700 hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="text-3xl mb-2">🕐</div>
                <h3 className="font-bold text-green-700 dark:text-green-400 text-lg">Working Hours</h3>
                <p className="text-gray-600 dark:text-gray-300 mt-1">Mon - Fri: 9 AM - 5 PM</p>
            </div>
        </div>
    );
};

export default ContactInfo;
