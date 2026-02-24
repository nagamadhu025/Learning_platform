/**
 * Analyzes test attempt to group by weak topics
 * 
 * @param {Array} answers - Array of answered question objects { question, isCorrect }
 * @param {Array} allQuestions - Populated question documents to track mapping
 * @returns {Array} - [{ topic: "Algebra", accuracy: 0.33 }]
 */
const analyzeWeaknesses = (answers) => {
    const topicStats = {};

    answers.forEach((ans) => {
        const topic = ans.question.topic || 'General';

        if (!topicStats[topic]) {
            topicStats[topic] = { total: 0, correct: 0 };
        }

        topicStats[topic].total += 1;
        if (ans.isCorrect) {
            topicStats[topic].correct += 1;
        }
    });

    const weaknesses = [];

    for (const topic in topicStats) {
        const stat = topicStats[topic];
        const accuracy = stat.total > 0 ? (stat.correct / stat.total) : 0;

        // Only flag as a weakness if accuracy is below 60%
        if (accuracy < 0.6) {
            weaknesses.push({
                topic,
                accuracy,
                totalTested: stat.total
            });
        }
    }

    // Sort by lowest accuracy first
    return weaknesses.sort((a, b) => a.accuracy - b.accuracy);
};

module.exports = analyzeWeaknesses;
