import React, { useState, useEffect } from 'react';
import { tripData } from '../data/tripData';
import { MapPin, CheckCircle, Circle } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const TodoList: React.FC = () => {
    const [visited, setVisited] = useState<string[]>(() => {
        const saved = localStorage.getItem('morocco-visited');
        return saved ? JSON.parse(saved) : [];
    });

    const places = tripData.itinerary.flatMap(day =>
        day.events.map(event => ({
            id: `${day.day}-${event.title}`,
            title: event.title,
            day: day.day
        }))
    );

    useEffect(() => {
        localStorage.setItem('morocco-visited', JSON.stringify(visited));
    }, [visited]);

    const togglePlace = (id: string) => {
        setVisited(prev =>
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        );
    };

    return (
        <div className="space-y-8">
            <div className="flex items-end justify-between">
                <div>
                    <h2 className="text-4xl font-serif text-gold mb-2 tracking-tight">Obiective Trip</h2>
                    <p className="text-sand/40 text-sm uppercase tracking-[0.2em] font-medium">Bifează locurile pe care le-ai vizitat</p>
                </div>
                <div className="text-right">
                    <span className="text-3xl font-serif text-gold">{visited.length}</span>
                    <span className="text-sand/20 text-xl font-serif"> / {places.length}</span>
                </div>
            </div>

            <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar mask-fade-right">
                {places.map((place) => (
                    <button
                        key={place.id}
                        onClick={() => togglePlace(place.id)}
                        className={cn(
                            "shrink-0 glass-card p-4 min-w-[200px] flex items-start gap-4 text-left transition-all",
                            visited.includes(place.id) ? "border-terra/40 bg-terra/5" : "hover:border-gold/30"
                        )}
                    >
                        <div className="mt-1">
                            {visited.includes(place.id) ? (
                                <CheckCircle className="w-5 h-5 text-terra" />
                            ) : (
                                <Circle className="w-5 h-5 text-white/10" />
                            )}
                        </div>
                        <div>
                            <p className="text-[10px] text-ochre uppercase tracking-widest font-bold mb-1">Ziua {place.day}</p>
                            <h4 className={cn(
                                "font-serif text-base leading-tight transition-all",
                                visited.includes(place.id) ? "text-terra/80 line-through" : "text-white"
                            )}>
                                {place.title}
                            </h4>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};
