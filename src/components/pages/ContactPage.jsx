import ContactForm from '../../views/contactViews/ContactForm';
import ContactInfo from '../../views/contactViews/ContactInfo';

const ContactPage = () => {
    return (
        <>
            {/* HERO */}
            <section className="bg-gradient-to-r from-green-600 to-emerald-700 dark:from-gray-800 dark:to-gray-900 py-16 text-white text-center transition-colors">
                <h1 className="text-4xl font-extrabold">Get In Touch</h1>
                <p className="mt-2 text-green-100 dark:text-gray-400 max-w-2xl mx-auto">Have questions or want to join our cause? Reach out through the form below.</p>
            </section>

            {/* CONTACT SECTION */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-6 md:flex md:items-start md:gap-10">
                    <ContactForm />
                    <ContactInfo />
                </div>
            </section>
        </>
    );
};

export default ContactPage;
