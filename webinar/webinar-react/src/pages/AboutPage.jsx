import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const AboutPage = () => {
    const learningTopics = [
        {
            icon: '⚛️',
            title: 'React Fundamentals',
            description: 'Master components, props, state, and hooks',
        },
        {
            icon: '🎨',
            title: 'Modern UI Development',
            description: 'Build beautiful interfaces with Tailwind CSS',
        },
        {
            icon: '🔄',
            title: 'State Management',
            description: 'Learn Context API and advanced patterns',
        },
        {
            icon: '🌐',
            title: 'API Integration',
            description: 'Fetch and manage data from REST APIs',
        },
        {
            icon: '🚀',
            title: 'Deployment',
            description: 'Deploy your apps to production platforms',
        },
        {
            icon: '💡',
            title: 'Best Practices',
            description: 'Industry-standard code patterns and optimization',
        },
    ];

    const projects = [
        'Todo Application with CRUD operations',
        'Weather App with API integration',
        'E-commerce Product Catalog',
        'Portfolio Website',
        'Blog Platform',
        'Chat Application UI',
        'Dashboard with Charts',
        'Image Gallery with Filters',
        'Calculator App',
        'Quiz Application',
        'Movie Search App',
        'Recipe Finder',
        'Expense Tracker',
        'Notes App with Local Storage',
        'Music Player Interface',
        'Social Media Feed',
        'Authentication Forms',
        'Landing Pages',
        'Admin Panel',
        'And many more...',
    ];

    const whoShouldAttend = [
        {
            icon: '🎓',
            title: 'Students',
            description: 'College students wanting to learn modern web development',
        },
        {
            icon: '💼',
            title: 'Working Professionals',
            description: 'Developers looking to upskill in React',
        },
        {
            icon: '🔰',
            title: 'Beginners',
            description: 'Anyone with basic HTML, CSS, JavaScript knowledge',
        },
        {
            icon: '🚀',
            title: 'Career Switchers',
            description: 'Professionals transitioning to tech careers',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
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
                >
                    {/* Header */}
                    <motion.div variants={itemVariants} className="text-center mb-16">
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            <span className="gradient-text">About This Webinar</span>
                        </h1>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            A comprehensive introduction to React development with hands-on learning
                            and real-world project building
                        </p>
                    </motion.div>

                    {/* What You'll Learn */}
                    <motion.div variants={itemVariants} className="mb-16">
                        <h2 className="text-3xl font-bold mb-8 text-center gradient-text">
                            What You'll Learn
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {learningTopics.map((topic, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className="glass-card p-6 hover:glow-purple transition-all duration-300"
                                >
                                    <div className="text-5xl mb-4">{topic.icon}</div>
                                    <h3 className="text-xl font-semibold mb-2 text-white">{topic.title}</h3>
                                    <p className="text-gray-400">{topic.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* 20+ Projects */}
                    <motion.div variants={itemVariants} className="mb-16">
                        <div className="glass-card p-8 md:p-12">
                            <h2 className="text-3xl font-bold mb-6 text-center gradient-text">
                                20+ Real-World React Applications
                            </h2>
                            <p className="text-gray-300 text-center mb-8 max-w-2xl mx-auto">
                                Get hands-on experience building diverse projects that you can add to your portfolio
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {projects.map((project, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-all"
                                    >
                                        <span className="text-purple-400">✓</span>
                                        <span className="text-gray-300">{project}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Who Should Attend */}
                    <motion.div variants={itemVariants} className="mb-16">
                        <h2 className="text-3xl font-bold mb-8 text-center gradient-text">
                            Who Should Attend?
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {whoShouldAttend.map((audience, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className="glass-card p-6 text-center hover:glow-purple transition-all duration-300"
                                >
                                    <div className="text-5xl mb-4">{audience.icon}</div>
                                    <h3 className="text-xl font-semibold mb-2 text-white">{audience.title}</h3>
                                    <p className="text-gray-400 text-sm">{audience.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* About Mentor */}
                    <motion.div variants={itemVariants} className="mb-16">
                        <div className="glass-card p-8 md:p-12 max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold mb-6 text-center gradient-text">
                                About Your Mentor
                            </h2>
                            <div className="text-center">
                                <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                                    <span className="text-4xl font-bold text-white">M</span>
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Mani</h3>
                                <p className="text-purple-400 mb-4">Self-taught React Developer</p>
                                <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
                                    A passionate student and self-taught React developer who believes in learning by building.
                                    With hands-on experience in creating real-world applications, Mani understands the challenges
                                    beginners face and knows how to make complex concepts simple and practical.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* CTA Section */}
                    <motion.div variants={itemVariants} className="text-center">
                        <div className="glass-card p-8 md:p-12 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border-purple-500/30">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
                                Ready to Start Your React Journey?
                            </h2>
                            <p className="text-xl text-gray-300 mb-8">
                                Join us for this free live webinar and take the first step towards mastering React
                            </p>
                            <Link to="/register" className="btn-primary inline-block">
                                Register Now - Limited Seats! 🚀
                            </Link>
                        </div>
                    </motion.div>
                </motion.div>
            </section>
        </div>
    );
};

export default AboutPage;
