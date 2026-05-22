const ContactForm = () => {
    return (
        <div className="flex-1 bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 transition-colors">
            <h2 className="text-2xl font-bold text-green-700 dark:text-green-400 mb-6">Send us a Message</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Your Name</label>
                    <input type="text" className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none" placeholder="John Doe" required />
                </div>
                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                    <input type="email" className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none" placeholder="john@example.com" required />
                </div>
                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Subject</label>
                    <input type="text" className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none" placeholder="Subject" required />
                </div>
                <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                    <textarea rows="4" className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none" placeholder="Your message..." required></textarea>
                </div>
                <button type="submit" className="bg-green-600 text-white px-6 py-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium">Send Message</button>
            </form>
        </div>
    );
};

export default ContactForm;
