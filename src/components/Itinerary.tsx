import React, { useState } from 'react';
import { tripData } from '../data/tripData';
import { ChevronDown, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const Itinerary: React.FC = () => {
    const [expandedDay, setExpandedDay] = useState<number | null>(1);
    const [copyStatus, setCopyStatus] = useState<string | null>(null);

    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopyStatus(id);
        setTimeout(() => setCopyStatus(null), 2000);
    };

    return (
        <div className="space-y-10">
            <div className="text-center md:text-left">
                <h2 className="text-4xl font-serif text-gold mb-2 tracking-tight">Programul Adventurei</h2>
                <p className="text-sand/40 text-sm uppercase tracking-[0.2em] font-medium">Fiecare zi, pas cu pas prin Maroc</p>
            </div>

            <div className="space-y-6">
                {tripData.itinerary.map((day) => (
                    <div key={day.day} className="glass-card overflow-hidden group">
                        <button
                            onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                            className="w-full p-8 flex flex-col md:flex-row md:items-center gap-6 text-left"
                        >
                            <div className={cn(
                                "w-14 h-14 rounded-2xl flex items-center justify-center font-serif text-2xl font-bold shrink-0 transition-transform group-hover:scale-110",
                                day.day === 3 ? "bg-gold text-night shadow-[0_0_30px_rgba(223,189,105,0.3)]" : "bg-white/5 text-gold border border-white/10"
                            )}>
                                {day.day}
                            </div>
                            <div className="flex-1">
                                <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-ochre/70 mb-2 block">{day.date}</span>
                                <h3 className="text-2xl text-white font-serif leading-tight">{day.title}</h3>
                            </div>
                            <div className={cn(
                                "hidden md:block p-3 rounded-full bg-white/5 border border-white/10 transition-transform duration-500",
                                expandedDay === day.day && "rotate-180"
                            )}>
                                <ChevronDown className="w-5 h-5" />
                            </div>
                        </button>

                        {expandedDay === day.day && (
                            <div className="px-8 pb-10 space-y-12 animate-in border-t border-white/[0.05] pt-10 mt-2">
                                <div className="relative pl-8 sm:pl-12 space-y-10">
                                    <div className="absolute left-[13px] sm:left-[17px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-gold/40 via-gold/10 to-transparent" />

                                    {day.events.map((event, idx) => (
                                        <div key={idx} className="relative">
                                            <div className="absolute -left-[24px] sm:-left-[30px] top-1.5 w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_15px_var(--gold-glow)]" />
                                            <div className="space-y-4">
                                                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                                    <span className="text-[11px] font-black font-sans text-gold bg-gold/10 px-2 py-0.5 rounded-md self-start">{event.time}</span>
                                                    <h4 className="text-xl text-white font-serif">{event.title}</h4>
                                                </div>
                                                <p className="text-base text-sand/50 leading-relaxed max-w-2xl">{event.description}</p>

                                                {(event.coords || event.address) && (
                                                    <div className="flex flex-wrap gap-2 pt-1">
                                                        {event.coords && (
                                                            <button
                                                                onClick={() => copyToClipboard(event.coords!, `${idx}-coords`)}
                                                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs hover:border-gold/40 hover:bg-gold/5 transition-all"
                                                            >
                                                                <Navigation className="w-3.5 h-3.5 text-gold" />
                                                                <span className="font-medium text-sand/80">{copyStatus === `${idx}-coords` ? 'Copiat!' : event.coords}</span>
                                                                <Copy className="w-3 h-3 opacity-30" />
                                                            </button>
                                                        )}
                                                        {event.address && (
                                                            <button
                                                                onClick={() => copyToClipboard(event.address!, `${idx}-addr`)}
                                                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs hover:border-gold/40 hover:bg-gold/5 transition-all text-left"
                                                            >
                                                                <MapPin className="w-3.5 h-3.5 text-ochre" />
                                                                <span className="font-medium text-sand/80 truncate max-w-[200px]">
                                                                    {copyStatus === `${idx}-addr` ? 'Adresă copiată!' : event.address}
                                                                </span>
                                                                <Copy className="w-3 h-3 opacity-30" />
                                                            </button>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
