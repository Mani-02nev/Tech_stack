import { motion } from 'framer-motion';
import { useLocation, Navigate } from 'react-router-dom';

const ConfirmationPage = () => {
    const location = useLocation();
    const userData = location.state?.userData;

    // Redirect to home if no user data
    if (!userData) {
        return <Navigate to="/" replace />;
    }

    const whatsappGroupLink = 'https://chat.whatsapp.com/F0DRqAYW7mR5mZIAID3FeK?mode=gi_c';

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5 },
        },
    };

    return (
        <div className="min-h-screen pt-20">
            <section className="section-container">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-3xl mx-auto text-center"
                >
                    {/* Success Animation */}
                    <motion.div
                        variants={itemVariants}
                        className="mb-8"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                                type: 'spring',
                                stiffness: 260,
                                damping: 20,
                                delay: 0.2,
                            }}
                            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center"
                        >
                            <svg
                                className="w-12 h-12 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={3}
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </motion.div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="gradient-text">Registration Successful! 🎉</span>
                        </h1>
                        <p className="text-xl text-gray-300">
                            Welcome aboard, <span className="text-purple-400 font-semibold">{userData.name}</span>!
                        </p>
                    </motion.div>

                    {/* Confirmation Details */}
                    <motion.div variants={itemVariants} className="glass-card p-8 mb-8">
                        <h2 className="text-2xl font-bold mb-6 gradient-text">
                            You're All Set!
                        </h2>
                        <div className="space-y-4 text-left">
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">✉️</span>
                                <div>
                                    <p className="font-semibold text-white">Confirmation Email</p>
                                    <p className="text-gray-400">
                                        A confirmation email has been sent to{' '}
                                        <span className="text-purple-400">{userData.email}</span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">📅</span>
                                <div>
                                    <p className="font-semibold text-white">Webinar Date</p>
                                    <p className="text-gray-400">February 8, 2026</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">⏰</span>
                                <div>
                                    <p className="font-semibold text-white">Time</p>
                                    <p className="text-gray-400">7:00 PM - 8:00 PM IST</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">🌐</span>
                                <div>
                                    <p className="font-semibold text-white">Platform</p>
                                    <p className="text-gray-400">Zoom (Link will be shared via WhatsApp)</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Next Steps */}
                    <motion.div variants={itemVariants} className="glass-card p-8 mb-8">
                        <h2 className="text-2xl font-bold mb-6 gradient-text">
                            Next Steps
                        </h2>
                        <div className="space-y-4 text-left">
                            <div className="flex items-start space-x-3">
                                <span className="text-purple-400 font-bold">1.</span>
                                <div>
                                    <p className="font-semibold text-white">Join WhatsApp Group</p>
                                    <p className="text-gray-400 text-sm">
                                        Get instant updates, reminders, and the Zoom link
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-purple-400 font-bold">2.</span>
                                <div>
                                    <p className="font-semibold text-white">Check Your Email</p>
                                    <p className="text-gray-400 text-sm">
                                        Look for the confirmation email (check spam folder too)
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-purple-400 font-bold">3.</span>
                                <div>
                                    <p className="font-semibold text-white">Mark Your Calendar</p>
                                    <p className="text-gray-400 text-sm">
                                        Set a reminder for February 8, 2026 at 7:00 PM IST
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-purple-400 font-bold">4.</span>
                                <div>
                                    <p className="font-semibold text-white">Prepare Questions</p>
                                    <p className="text-gray-400 text-sm">
                                        Think about what you want to learn about React
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* WhatsApp CTA */}
                    <motion.div
                        variants={itemVariants}
                        className="glass-card p-8 bg-gradient-to-r from-green-900/30 to-emerald-900/30 border-green-500/30"
                    >
                        <h2 className="text-2xl font-bold mb-4 text-white">
                            📱 Join Our WhatsApp Group
                        </h2>
                        <p className="text-gray-300 mb-6">
                            Stay connected and get all updates, reminders, and the Zoom link directly on WhatsApp
                        </p>
                        <a
                            href={whatsappGroupLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/50"
                        >
                            <svg
                                className="w-6 h-6 mr-2"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            Join WhatsApp Group Now
                        </a>
                    </motion.div>

                    {/* Footer Message */}
                    <motion.div variants={itemVariants} className="mt-8">
                        <p className="text-gray-400">
                            See you at the webinar! Get ready to master React! 🚀
                        </p>
                    </motion.div>
                </motion.div>
            </section>
        </div>
    );
};

export default ConfirmationPage;
