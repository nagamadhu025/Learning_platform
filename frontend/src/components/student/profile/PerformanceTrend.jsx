import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { format, parseISO } from 'date-fns';

const PerformanceTrend = ({ data }) => {
    const formattedData = useMemo(() => {
        if (!data) return [];
        return data.map(item => ({
            ...item,
            displayDate: format(new Date(item.date), 'MMM dd')
        }));
    }, [data]);

    return (
        <div className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-6">Performance Trend</h3>
            <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={formattedData} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                        <XAxis
                            dataKey="displayDate"
                            tick={{ fill: '#9ca3af', fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                            dy={10}
                        />
                        <YAxis
                            domain={[0, 100]}
                            tick={{ fill: '#9ca3af', fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.75rem', color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                            labelStyle={{ color: '#9ca3af', marginBottom: '8px' }}
                            formatter={(value, name, props) => {
                                return [`${value}%`, props.payload.testName];
                            }}
                        />
                        <ReferenceLine y={60} stroke="#facc15" strokeDasharray="3 3" opacity={0.5} label={{ position: 'top', value: 'Target', fill: '#facc15', fontSize: 10 }} />

                        <Line
                            type="monotone"
                            dataKey="score"
                            stroke="#818cf8"
                            strokeWidth={3}
                            dot={{ fill: '#4f46e5', stroke: '#818cf8', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, fill: '#fff', stroke: '#4f46e5' }}
                            isAnimationActive={true}
                            animationDuration={1500}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default PerformanceTrend;
