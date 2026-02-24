import React, { useState } from 'react';
import { Layers, RotateCw, CheckCircle, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const StudentFlashcards = () => {
    const [activeDeck, setActiveDeck] = useState(null);
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const decks = [
        {
            id: 1, title: 'Physics Formulas', subject: 'Physics', cardsCount: 50,
            cards: [
                { front: 'Kinetic Energy Formula', back: 'KE = 1/2 * m * v^2' },
                { front: 'Work Done by Constant Force', back: 'W = F * d * cos(θ)' },
                { front: 'Newton\'s Second Law', back: 'F = m * a' }
            ]
        },
        {
            id: 2, title: 'Biology Mnemonics', subject: 'Biology', cardsCount: 120,
            cards: [
                { front: 'Taxonomic Categories (Highest to Lowest)', back: 'King Phillip Came Over For Good Soup (Kingdom, Phylum, Class, Order, Family, Genus, Species)' }
            ]
        }
    ];

    const handleDeckSelect = (deck) => {
        setActiveDeck(deck);
        setCurrentCardIndex(0);
        setIsFlipped(false);
    };

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    const handleResponse = (quality) => {
        setIsFlipped(false);
        toast.success(`Card marked as ${quality}`);

        // Move to next card (Mock spaced repetition)
        if (currentCardIndex < activeDeck.cards.length - 1) {
            setCurrentCardIndex(prev => prev + 1);
        } else {
            toast.success("Deck Completed for today!");
            setActiveDeck(null);
        }
    };

    if (activeDeck) {
        const currentCard = activeDeck.cards[currentCardIndex];
        return (
            <div className="max-w-2xl mx-auto py-10">
                <div className="mb-6 flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold">{activeDeck.title}</h2>
                        <div className="text-textMuted text-sm">Card {currentCardIndex + 1} of {activeDeck.cards.length}</div>
                    </div>
                    <button onClick={() => setActiveDeck(null)} className="text-secondary hover:underline text-sm">Exit Deck</button>
                </div>

                <div
                    onClick={handleFlip}
                    className="perspective-1000 w-full h-80 mb-8 cursor-pointer relative"
                >
                    <div className={`w-full h-full relative transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                        {/* Front */}
                        <div className="absolute w-full h-full glass-card p-8 flex flex-col items-center justify-center text-center backface-hidden">
                            <span className="text-textMuted text-sm uppercase tracking-wide absolute top-4 left-4 border border-white/10 px-2 py-1 rounded">Front</span>
                            <h3 className="text-2xl font-bold">{currentCard.front}</h3>
                            <p className="text-textMuted text-sm mt-8 animate-pulse flex items-center gap-1"><RotateCw size={14} /> Click to flip</p>
                        </div>

                        {/* Back */}
                        <div className="absolute w-full h-full glass-card p-8 flex flex-col items-center justify-center text-center backface-hidden rotate-y-180 bg-surfaceAlt border-primary/30">
                            <span className="text-primary text-sm uppercase tracking-wide absolute top-4 left-4 border border-primary/20 px-2 py-1 rounded">Back</span>
                            <h3 className="text-xl font-bold text-primary">{currentCard.back}</h3>
                        </div>
                    </div>
                </div>

                {isFlipped ? (
                    <div className="flex justify-center gap-4 animate-in fade-in slide-in-from-bottom-4">
                        <button onClick={() => handleResponse('Again')} className="flex-1 py-4 glass-card bg-danger/10 border-danger/30 hover:bg-danger/20 text-danger font-bold rounded-xl flex flex-col items-center gap-1 transition">
                            <XCircle size={20} /> <span className="text-sm">Again</span>
                        </button>
                        <button onClick={() => handleResponse('Hard')} className="flex-1 py-4 glass-card bg-warning/10 border-warning/30 hover:bg-warning/20 text-warning font-bold rounded-xl flex flex-col items-center gap-1 transition">
                            <span className="text-sm mt-5">Hard</span>
                        </button>
                        <button onClick={() => handleResponse('Good')} className="flex-1 py-4 glass-card bg-primary/10 border-primary/30 hover:bg-primary/20 text-primary font-bold rounded-xl flex flex-col items-center gap-1 transition">
                            <span className="text-sm mt-5">Good</span>
                        </button>
                        <button onClick={() => handleResponse('Easy')} className="flex-1 py-4 glass-card bg-success/10 border-success/30 hover:bg-success/20 text-success font-bold rounded-xl flex flex-col items-center gap-1 transition">
                            <CheckCircle size={20} /> <span className="text-sm">Easy</span>
                        </button>
                    </div>
                ) : (
                    <div className="h-[88px]"></div> // Placeholder to prevent layout shift
                )}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <Layers className="text-primary" /> Spaced Repetition Flashcards
                </h2>
                <p className="text-textMuted">Master concepts permanently with smart flashcards.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {decks.map(deck => (
                    <div key={deck.id} onClick={() => handleDeckSelect(deck)} className="glass-card p-6 cursor-pointer hover:border-primary/50 transition group flex flex-col items-center text-center">
                        <div className="w-16 h-16 rounded-full bg-surfaceAlt flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all text-primary">
                            <Layers size={28} />
                        </div>
                        <span className="px-2 py-0.5 text-xs rounded bg-surface border border-white/10 mb-2">{deck.subject}</span>
                        <h3 className="text-xl font-bold mb-1">{deck.title}</h3>
                        <p className="text-textMuted text-sm">{deck.cardsCount} cards due today</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentFlashcards;
