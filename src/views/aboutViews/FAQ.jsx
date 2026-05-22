import { useState } from 'react';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border dark:border-gray-700 rounded-xl overflow-hidden">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left p-4 font-bold bg-green-50 dark:bg-gray-800 hover:bg-green-100 dark:hover:bg-gray-700 focus:outline-none accordion-btn text-gray-800 dark:text-white transition-colors"
            >
                {question}
            </button>
            {isOpen && (
                <div className="p-4 accordion-content bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                    {answer}
                </div>
            )}
        </div>
    );
};

const FAQ = () => {
    const faqs = [
        {
            question: "How can I volunteer?",
            answer: "Fill out our contact form or join one of our upcoming community projects."
        },
        {
            question: "How can I donate?",
            answer: "Donations can be made via our secure online form or through direct bank transfer."
        },
        {
            question: "Where do you operate?",
            answer: "We currently operate across Multan, Lahore, and Karachi with plans for further expansion."
        }
    ];

    return (
        <section>
            <h2 className="text-3xl font-bold mb-6 text-green-700 dark:text-green-400">Frequently Asked Questions</h2>
            <div className="space-y-3">
                {faqs.map((faq, index) => (
                    <FAQItem key={index} question={faq.question} answer={faq.answer} />
                ))}
            </div>
        </section>
    );
};

export default FAQ;
