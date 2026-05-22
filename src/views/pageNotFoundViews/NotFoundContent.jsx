import { Link } from 'react-router-dom';

const NotFoundContent = () => {
    return (
        <section className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <h1 className="text-9xl font-extrabold text-green-700 dark:text-green-400 mb-4">404</h1>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Page Not Found</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md">
                Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link to="/" className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors font-medium">
                Return to Home
            </Link>
        </section>
    );
};

export default NotFoundContent;
