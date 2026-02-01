import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import CountdownTimer from '../components/CountdownTimer';

const LandingPage = () => {
    const [seatsData, setSeatsData] = useState(null);

    useEffect(() => {
        fetchSeatsData();
    }, []);

    const fetchSeatsData = async () => {
        try {
            const response = await fetch('/api/seats');
            const data = await response.json();
            setSeatsData(data);
        } catch (error) {
            console.error('Error fetching seats:', error);
        }
    };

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

    const highlights = [
        {
            icon: '🗣️',
            title: 'Tamil Language',
            description: 'Learn in your native language',
        },
        {
            icon: '📜',
            title: 'E-Certificate',
            description: 'Get certified after completion',
        },
        {
            icon: '🎥',
            title: 'Live Session',
            description: 'Interactive live webinar',
        },
        {
            icon: '⚛️',
            title: '20+ Projects',
            description: 'Real-world React applications',
        },
    ];

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="section-container">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center"
                >
                    {/* Badge */}
                    <motion.div variants={itemVariants} className="inline-block mb-6">
                        <div className="glass-card px-6 py-2 inline-flex items-center space-x-2">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
                            </span>
                            <span className="text-sm font-medium">Live Webinar • Feb 8, 2026</span>
                        </div>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
                    >
                        <span className="gradient-text">React Mastery Webinar</span>
                        <br />
                        <span className="text-white">Build 20+ Real World Apps</span>
                    </motion.h1>

                    {/* Mentor Info */}
                    <motion.div variants={itemVariants} className="mb-8">
                        <p className="text-xl md:text-2xl text-gray-300 mb-2">
                            Learn from <span className="text-purple-400 font-semibold">Mani</span>
                        </p>
                        <p className="text-gray-400">
                            Self-taught React Developer • Student • Real-world Project Builder
                        </p>
                    </motion.div>

                    {/* Countdown Timer */}
                    <motion.div variants={itemVariants} className="mb-12">
                        <h3 className="text-lg md:text-xl text-gray-300 mb-6">Webinar Starts In:</h3>
                        <CountdownTimer />
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
                    >
                        <Link to="/register" className="btn-primary w-full sm:w-auto">
                            Register Now - It's Free! 🚀
                        </Link>
                        <Link to="/about" className="btn-secondary w-full sm:w-auto">
                            Learn More
                        </Link>
                    </motion.div>

                    {/* Seats Availability */}
                    {seatsData && (
                        <motion.div variants={itemVariants} className="mb-12">
                            <div className="glass-card inline-block px-6 py-3">
                                <p className="text-sm text-gray-300">
                                    {seatsData.isFull ? (
                                        <span className="text-red-400 font-semibold">🔴 All Seats Full!</span>
                                    ) : (
                                        <>
                                            <span className="text-green-400 font-semibold">
                                                {seatsData.availableSeats} Seats Available
                                            </span>
                                            <span className="text-gray-500 mx-2">•</span>
                                            <span className="text-gray-400">
                                                {seatsData.registeredSeats}/{seatsData.totalSeats} Registered
                                            </span>
                                        </>
                                    )}
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {/* Webinar Details */}
                    <motion.div variants={itemVariants} className="glass-card p-8 max-w-3xl mx-auto mb-16">
                        <h3 className="text-2xl font-bold mb-6 gradient-text">Webinar Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">📅</span>
                                <div>
                                    <p className="font-semibold text-white">Date</p>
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
                                    <p className="font-semibold text-white">Mode</p>
                                    <p className="text-gray-400">Live on Zoom</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-3">
                                <span className="text-2xl">⏱️</span>
                                <div>
                                    <p className="font-semibold text-white">Duration</p>
                                    <p className="text-gray-400">1 Hour</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Key Highlights */}
                    <motion.div variants={itemVariants}>
                        <h3 className="text-3xl font-bold mb-8 gradient-text">Why Attend?</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {highlights.map((highlight, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className="glass-card p-6 text-center hover:glow-purple transition-all duration-300"
                                >
                                    <div className="text-5xl mb-4">{highlight.icon}</div>
                                    <h4 className="text-xl font-semibold mb-2 text-white">{highlight.title}</h4>
                                    <p className="text-gray-400 text-sm">{highlight.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Coming Soon Banner */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-16 glass-card p-8 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border-purple-500/30"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold mb-3 gradient-text">
                            🎓 Coming Soon
                        </h3>
                        <p className="text-xl text-gray-300">
                            1 Month React Master Class
                        </p>
                        <p className="text-gray-400 mt-2">
                            Deep dive into React with comprehensive hands-on training
                        </p>
                    </motion.div>
                </motion.div>
            </section>
        </div>
    );
};

export default LandingPage;
