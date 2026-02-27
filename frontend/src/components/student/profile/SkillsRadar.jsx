import React, { useMemo } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

const SkillsRadar = ({ testStats, streakStats }) => {
    const data = useMemo(() => {
        if (!testStats) return [];

        let physics = 0, chemistry = 0, bioMaths = 0;

        const getAcc = (sub) => {
            const row = testStats.subjectAccuracy?.find(s => s.subject === sub);
            return row ? row.accuracy : 0;
        };

        physics = getAcc('Physics');
        chemistry = getAcc('Chemistry');
        // Handle target exam (Biology vs Maths)
        const bio = getAcc('Biology');
        const maths = getAcc('Maths');
        bioMaths = Math.max(bio, maths);
        const bioMathsLabel = testStats.examBreakdown?.JEE > testStats.examBreakdown?.NEET ? 'Maths' : 'Biology';

        // Speed score (time per question). If 1 min per q = 100 score, if 3 min = 10 score
        const totalQ = testStats.totalQuestions || 1;
        const totalMins = testStats.totalTimeMinutes || 0;
        const minsPerQ = totalMins / totalQ;
        let speedScore = 100 - (minsPerQ * 20);
        if (speedScore < 10) speedScore = 10;
        if (speedScore > 100) speedScore = 100;
        if (totalQ === 0) speedScore = 0;

        // Consistency score based on active days vs total streak
        const consistency = Math.min((streakStats?.totalActiveDays || 0) * 2, 100); // Mock scale

        return [
            { subject: 'Physics', A: physics, fullMark: 100 },
            { subject: 'Chemistry', A: chemistry, fullMark: 100 },
            { subject: bioMathsLabel, A: bioMaths, fullMark: 100 },
            { subject: 'Speed', A: Math.round(speedScore), fullMark: 100 },
            { subject: 'Consistency', A: consistency, fullMark: 100 },
        ];
    }, [testStats, streakStats]);

    if (!data || data.length === 0) return null;

    return (
        <div className="w-full h-64 mt-6">
            <h3 className="text-white font-semibold mb-2">Skills Radar</h3>
            <div className="w-full h-full bg-white/5 rounded-xl border border-white/10 p-4">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                        <PolarGrid stroke="#ffffff33" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
                            itemStyle={{ color: '#818cf8' }}
                            formatter={(value) => [`${value}/100`, 'Score']}
                        />
                        <Radar name="Skills" dataKey="A" stroke="#818cf8" fill="#818cf8" fillOpacity={0.5} />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default SkillsRadar;
