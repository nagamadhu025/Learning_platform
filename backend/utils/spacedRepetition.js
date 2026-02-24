/**
 * SuperMemo-2 Spaced Repetition Algorithm
 * 
 * @param {number} quality - Rating from 0 to 5 (0: complete blackout, 5: perfect response)
 * @param {number} interval - Previous interval in days
 * @param {number} repetition - Number of times the flashcard has been successfully reviewed
 * @param {number} efactor - Previous easiness factor (default 2.5)
 * @returns {object} - { interval, repetition, efactor, dueDate }
 */
const calculateSM2 = (quality, interval, repetition, efactor) => {
    let newInterval;
    let newRepetition;
    let newEfactor;

    if (quality >= 3) {
        if (repetition === 0) {
            newInterval = 1;
        } else if (repetition === 1) {
            newInterval = 6;
        } else {
            newInterval = Math.round(interval * efactor);
        }
        newRepetition = repetition + 1;
    } else {
        newRepetition = 0;
        newInterval = 1;
    }

    newEfactor = efactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));

    // E-factor should not fall below 1.3
    if (newEfactor < 1.3) newEfactor = 1.3;

    // Calculate new due date
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + newInterval);

    return {
        interval: newInterval,
        repetition: newRepetition,
        efactor: newEfactor,
        dueDate,
    };
};

module.exports = calculateSM2;
