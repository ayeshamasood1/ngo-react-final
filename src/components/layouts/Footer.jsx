import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-green-700 dark:bg-gray-900 text-white py-10 transition-colors duration-300">
            <div className="max-w-screen-xl mx-auto px-6">
                <div className="grid md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-3">Shajar Hope Alliance</h3>
                        <p className="text-green-100 dark:text-gray-400">Empowering education through generosity. Together we build a brighter future.</p>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-3">Quick Links</h3>
                        <ul className="space-y-2 text-green-100 dark:text-gray-400">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                            <li><Link to="/manage" className="hover:text-white transition-colors">Manage Campaigns</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-3">Contact Info</h3>
                        <ul className="space-y-2 text-green-100 dark:text-gray-400">
                            <li>📧 info@shajarhope.org</li>
                            <li>📞 +92 300 0000000</li>
                            <li>📍 Lahore, Pakistan</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-green-600 dark:border-gray-700 mt-8 pt-6 text-center text-green-100 dark:text-gray-500 text-sm">
                    © 2026 Shajar Hope Alliance. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
