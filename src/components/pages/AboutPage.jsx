import Timeline from '../../views/aboutViews/Timeline';
import Testimonials from '../../views/aboutViews/Testimonials';
import FAQ from '../../views/aboutViews/FAQ';
import Team from '../../views/aboutViews/Team';
import Statistics from '../../views/aboutViews/Statistics';

const AboutPage = () => {
    return (
        <>
            {/* HERO BANNER */}
            <section className="bg-gradient-to-r from-green-600 to-emerald-700 dark:from-gray-800 dark:to-gray-900 py-16 text-white text-center transition-colors">
                <h1 className="text-4xl font-extrabold">About Us</h1>
                <p className="mt-2 text-green-100 dark:text-gray-400 max-w-2xl mx-auto">Learn about our journey, mission, and the people behind Shajar Hope Alliance.</p>
            </section>

            <main className="max-w-screen-xl mx-auto p-6 space-y-16">
                <Timeline />
                <Testimonials />
                <FAQ />
                <Team />
                <Statistics />
            </main>
        </>
    );
};

export default AboutPage;
