import { Link } from 'react-router-dom';

const HeroSection = () => {
    return (
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800 py-20 transition-colors duration-300">
            <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 items-center gap-10 px-6">
                <div>
                    <span className="bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-sm px-4 py-1 rounded-full font-medium">🌱 Making a Difference</span>
                    <h1 className="text-5xl font-extrabold mt-4 text-gray-900 dark:text-white leading-tight">
                        Empowering Her <span className="text-green-600 dark:text-green-400">Bright Future</span>
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-4 text-lg">
                        A centralized platform connecting donors with students. Support education, healthcare, and community development across Pakistan.
                    </p>
                    <div className="mt-6 flex gap-3">
                        <Link to="/manage" className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors font-medium">
                            Start a Campaign
                        </Link>
                        <Link to="/about" className="border-2 border-green-600 text-green-700 dark:text-green-400 px-6 py-3 rounded-xl hover:bg-green-50 dark:hover:bg-gray-800 transition-colors font-medium">
                            Learn More
                        </Link>
                    </div>
                </div>
                <div className="flex justify-center">
                    <img src="/img/logo.png.png" className="w-64 drop-shadow-2xl" alt="Shajar Hope Alliance Logo" />
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
