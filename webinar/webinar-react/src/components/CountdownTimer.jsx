import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CountdownTimer = () => {
    const targetDate = new Date('2026-02-08T19:00:00+05:30'); // Feb 8, 7 PM IST

    const calculateTimeLeft = () => {
        const difference = targetDate - new Date();

        if (difference > 0) {
            return {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }

        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const TimeBox = ({ value, label }) => (
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-card p-4 md:p-6 min-w-[80px] md:min-w-[100px]"
        >
            <div className="text-3xl md:text-5xl font-bold gradient-text">
                {String(value).padStart(2, '0')}
            </div>
            <div className="text-xs md:text-sm text-gray-400 mt-2 uppercase tracking-wider">
                {label}
            </div>
        </motion.div>
    );

    return (
        <div className="flex gap-3 md:gap-4 justify-center items-center flex-wrap">
            <TimeBox value={timeLeft.days} label="Days" />
            <div className="text-3xl md:text-5xl text-purple-500 font-bold">:</div>
            <TimeBox value={timeLeft.hours} label="Hours" />
            <div className="text-3xl md:text-5xl text-purple-500 font-bold">:</div>
            <TimeBox value={timeLeft.minutes} label="Minutes" />
            <div className="text-3xl md:text-5xl text-purple-500 font-bold">:</div>
            <TimeBox value={timeLeft.seconds} label="Seconds" />
        </div>
    );
};

export default CountdownTimer;
