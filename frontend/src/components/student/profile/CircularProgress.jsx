import React, { useEffect, useState } from 'react';

const CircularProgress = ({
    value,
    max = 100,
    size = 60,
    strokeWidth = 4,
    color = 'text-indigo-500',
    trackColor = 'text-white/10'
}) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Animate on mount
        const timer = setTimeout(() => setProgress(value), 100);
        return () => clearTimeout(timer);
    }, [value]);

    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (progress / max) * circumference;

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg className="transform -rotate-90 w-full h-full">
                <circle
                    className={trackColor}
                    strokeWidth={strokeWidth}
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
                <circle
                    className={`${color} transition-all duration-1000 ease-out`}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size / 2}
                    cy={size / 2}
                />
            </svg>
            <div className="absolute flex items-center justify-center inset-0">
                <span className="text-sm font-bold text-white">{progress}%</span>
            </div>
        </div>
    );
};

export default CircularProgress;
