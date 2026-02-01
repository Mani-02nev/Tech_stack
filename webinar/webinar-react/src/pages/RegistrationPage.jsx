import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const RegistrationPage = () => {
    const navigate = useNavigate();
    const [seatsData, setSeatsData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        dob: '',
        email: '',
        whatsapp: '',
        status: '',
        college: '',
        year: '',
    });

    const [errors, setErrors] = useState({});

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

    const validateField = (name, value) => {
        let error = '';

        switch (name) {
            case 'name':
                if (!value.trim()) {
                    error = 'Name is required';
                } else if (value.trim().length < 3) {
                    error = 'Name must be at least 3 characters';
                }
                break;

            case 'dob':
                if (!value) {
                    error = 'Date of birth is required';
                } else {
                    const age = new Date().getFullYear() - new Date(value).getFullYear();
                    if (age < 10 || age > 100) {
                        error = 'Please enter a valid date of birth';
                    }
                }
                break;

            case 'email':
                if (!value) {
                    error = 'Email is required';
                } else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(value)) {
                    error = 'Only Gmail addresses are allowed';
                }
                break;

            case 'whatsapp':
                if (!value) {
                    error = 'WhatsApp number is required';
                } else if (!/^[6-9]\d{9}$/.test(value)) {
                    error = 'Enter a valid 10-digit Indian mobile number';
                }
                break;

            case 'status':
                if (!value) {
                    error = 'Please select your current status';
                }
                break;

            case 'college':
                if (formData.status === 'Student' && !value.trim()) {
                    error = 'College name is required for students';
                }
                break;

            case 'year':
                if (formData.status === 'Student' && !value) {
                    error = 'Current year is required for students';
                }
                break;

            default:
                break;
        }

        return error;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Clear error for this field
        setErrors((prev) => ({
            ...prev,
            [name]: '',
        }));

        // Clear college and year if status changes to Working Professional
        if (name === 'status' && value === 'Working Professional') {
            setFormData((prev) => ({
                ...prev,
                college: '',
                year: '',
            }));
            setErrors((prev) => ({
                ...prev,
                college: '',
                year: '',
            }));
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        const error = validateField(name, value);
        setErrors((prev) => ({
            ...prev,
            [name]: error,
        }));
    };

    const validateForm = () => {
        const newErrors = {};
        Object.keys(formData).forEach((key) => {
            const error = validateField(key, formData[key]);
            if (error) {
                newErrors[key] = error;
            }
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!validateForm()) {
            setError('Please fix all errors before submitting');
            return;
        }

        if (seatsData?.isFull) {
            setError('Sorry, all seats are full!');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Registration failed');
            }

            setSuccess(true);
            // Navigate to confirmation page after 2 seconds
            setTimeout(() => {
                navigate('/confirmation', { state: { userData: data.data } });
            }, 2000);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen pt-20 flex items-center justify-center">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="glass-card p-12 text-center max-w-md"
                >
                    <div className="text-6xl mb-6">✅</div>
                    <h2 className="text-3xl font-bold gradient-text mb-4">Success!</h2>
                    <p className="text-gray-300">Redirecting to confirmation page...</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-20">
            <section className="section-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-2xl mx-auto"
                >
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="gradient-text">Register Now</span>
                        </h1>
                        <p className="text-gray-300 text-lg">
                            Secure your spot for the React Mastery Webinar
                        </p>
                    </div>

                    {/* Seats Availability */}
                    {seatsData && (
                        <div className="glass-card p-4 mb-8 text-center">
                            {seatsData.isFull ? (
                                <p className="text-red-400 font-semibold">
                                    🔴 Sorry, all seats are full!
                                </p>
                            ) : (
                                <p className="text-green-400 font-semibold">
                                    ✅ {seatsData.availableSeats} seats available out of {seatsData.totalSeats}
                                </p>
                            )}
                        </div>
                    )}

                    {/* Registration Form */}
                    <div className="glass-card p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Full Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Full Name <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`input-field ${errors.name ? 'ring-2 ring-red-500' : ''}`}
                                    placeholder="Enter your full name"
                                    disabled={seatsData?.isFull}
                                />
                                {errors.name && (
                                    <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                                )}
                            </div>

                            {/* Date of Birth */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Date of Birth <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="date"
                                    name="dob"
                                    value={formData.dob}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`input-field ${errors.dob ? 'ring-2 ring-red-500' : ''}`}
                                    disabled={seatsData?.isFull}
                                />
                                {errors.dob && (
                                    <p className="text-red-400 text-sm mt-1">{errors.dob}</p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Email (Gmail only) <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`input-field ${errors.email ? 'ring-2 ring-red-500' : ''}`}
                                    placeholder="your.email@gmail.com"
                                    disabled={seatsData?.isFull}
                                />
                                {errors.email && (
                                    <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                                )}
                            </div>

                            {/* WhatsApp Number */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    WhatsApp Number <span className="text-red-400">*</span>
                                </label>
                                <input
                                    type="tel"
                                    name="whatsapp"
                                    value={formData.whatsapp}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`input-field ${errors.whatsapp ? 'ring-2 ring-red-500' : ''}`}
                                    placeholder="9876543210"
                                    maxLength="10"
                                    disabled={seatsData?.isFull}
                                />
                                {errors.whatsapp && (
                                    <p className="text-red-400 text-sm mt-1">{errors.whatsapp}</p>
                                )}
                            </div>

                            {/* Current Status */}
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Current Status <span className="text-red-400">*</span>
                                </label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    className={`input-field ${errors.status ? 'ring-2 ring-red-500' : ''}`}
                                    disabled={seatsData?.isFull}
                                >
                                    <option value="">Select your status</option>
                                    <option value="Student">Student</option>
                                    <option value="Working Professional">Working Professional</option>
                                </select>
                                {errors.status && (
                                    <p className="text-red-400 text-sm mt-1">{errors.status}</p>
                                )}
                            </div>

                            {/* Conditional Fields for Students */}
                            {formData.status === 'Student' && (
                                <>
                                    {/* College Name */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">
                                            College Name <span className="text-red-400">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="college"
                                            value={formData.college}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            className={`input-field ${errors.college ? 'ring-2 ring-red-500' : ''}`}
                                            placeholder="Enter your college name"
                                            disabled={seatsData?.isFull}
                                        />
                                        {errors.college && (
                                            <p className="text-red-400 text-sm mt-1">{errors.college}</p>
                                        )}
                                    </div>

                                    {/* Current Year */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">
                                            Current Year <span className="text-red-400">*</span>
                                        </label>
                                        <select
                                            name="year"
                                            value={formData.year}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            className={`input-field ${errors.year ? 'ring-2 ring-red-500' : ''}`}
                                            disabled={seatsData?.isFull}
                                        >
                                            <option value="">Select your year</option>
                                            <option value="1st Year">1st Year</option>
                                            <option value="2nd Year">2nd Year</option>
                                            <option value="3rd Year">3rd Year</option>
                                            <option value="4th Year">4th Year</option>
                                        </select>
                                        {errors.year && (
                                            <p className="text-red-400 text-sm mt-1">{errors.year}</p>
                                        )}
                                    </div>
                                </>
                            )}

                            {/* Error Message */}
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-red-500/10 border border-red-500 rounded-lg p-4"
                                >
                                    <p className="text-red-400 text-sm">{error}</p>
                                </motion.div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading || seatsData?.isFull}
                                className={`w-full btn-primary ${(loading || seatsData?.isFull) ? 'opacity-50 cursor-not-allowed' : ''
                                    }`}
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center">
                                        <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                                fill="none"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            />
                                        </svg>
                                        Registering...
                                    </span>
                                ) : seatsData?.isFull ? (
                                    'Registration Closed'
                                ) : (
                                    'Complete Registration'
                                )}
                            </button>

                            {/* Privacy Note */}
                            <p className="text-xs text-gray-500 text-center">
                                By registering, you agree to receive webinar updates via email and WhatsApp.
                                Your information will be kept confidential.
                            </p>
                        </form>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default RegistrationPage;
