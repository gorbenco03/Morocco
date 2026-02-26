import React, { useEffect, useState } from 'react';
import { tripData } from './data/tripData';
import './styles/globals.css';
import { TodoList } from './components/TodoList';
import { Itinerary } from './components/Itinerary';
import { Copy, MapPin, Trash2, Sparkles } from 'lucide-react';

interface ExpenseItem {
    id: string;
    label: string;
    amount: number;
    note: string;
}

const EXPENSES_STORAGE_KEY = 'morocco-trip-expenses';

const App: React.FC = () => {
    const [copyStatus, setCopyStatus] = useState<string | null>(null);
    const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
    const [expenseForm, setExpenseForm] = useState({ label: '', amount: '', note: '' });

    useEffect(() => {
        const raw = localStorage.getItem(EXPENSES_STORAGE_KEY);

        if (!raw) {
            return;
        }

        try {
            const parsed = JSON.parse(raw);

            if (!Array.isArray(parsed)) {
                return;
            }

            const normalized = parsed
                .filter((item): item is ExpenseItem => (
                    item &&
                    typeof item.id === 'string' &&
                    typeof item.label === 'string' &&
                    typeof item.amount === 'number' &&
                    Number.isFinite(item.amount) &&
                    typeof item.note === 'string'
                ));

            setExpenses(normalized);
        } catch {
            localStorage.removeItem(EXPENSES_STORAGE_KEY);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(expenses));
    }, [expenses]);

    const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);

    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopyStatus(id);
        setTimeout(() => setCopyStatus(null), 2000);
    };

    const addExpense = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const label = expenseForm.label.trim();
        const amount = Number.parseFloat(expenseForm.amount);

        if (!label || Number.isNaN(amount) || amount <= 0) {
            return;
        }

        setExpenses((prev) => [
            ...prev,
            {
                id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
                label,
                amount,
                note: expenseForm.note.trim(),
            },
        ]);

        setExpenseForm({ label: '', amount: '', note: '' });
    };

    const removeExpense = (id: string) => {
        setExpenses((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <div className="min-h-screen">
            {/* Premium Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-terra/10 blur-[120px] rounded-full animate-shine" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full animate-shine" style={{ animationDelay: '2s' }} />
                </div>

                <div className="relative z-10 w-full max-w-6xl flex flex-col items-center text-center">
                    <div className="animate-in flex flex-col items-center">
                        <div className="mb-6 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-gold" />
                            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-sand/60">Adventure of a Lifetime</span>
                        </div>

                        <h1 className="text-6xl sm:text-8xl md:text-[10rem] font-black leading-[0.8] mb-8 tracking-tighter">
                            <span className="block text-xl sm:text-3xl font-serif italic text-gold font-normal tracking-[0.2em] mb-4">Marele Trip</span>
                            <span className="gradient-text">MAROC</span>
                        </h1>

                        <div className="flex flex-col md:flex-row items-center gap-6 text-sand/80">
                            <div className="flex items-center gap-2 text-xl font-serif italic">
                                {tripData.dates}
                            </div>
                            <div className="h-px w-12 bg-white/20 hidden md:block" />
                            <div className="flex flex-wrap justify-center gap-4">
                                {tripData.locations.slice(0, 4).map((l, i) => (
                                    <span key={i} className="text-xs uppercase tracking-widest font-bold text-ochre">{l}</span>
                                ))}
                                <span className="text-xs uppercase tracking-widest font-bold text-sand/30">& many more</span>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-12 animate-float">
                        <div className="w-[1px] h-16 bg-gradient-to-b from-gold/50 to-transparent mx-auto" />
                        <span className="text-[10px] uppercase tracking-[0.5em] text-gold mt-4 block">Scroll to explore</span>
                    </div>
                </div>
            </section>

            <main className="max-w-6xl mx-auto px-6 space-y-32 pb-40">

                {/* Sightseeing Progress */}
                <section className="animate-in" style={{ animationDelay: '0.2s' }}>
                    <TodoList />
                </section>

                {/* Accommodations - Fixed addresses & Copy functionality */}
                <section className="animate-in" style={{ animationDelay: '0.3s' }}>
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-4xl font-serif text-gold mb-2">Cazări & Riaduri</h2>
                            <p className="text-sand/40 text-sm uppercase tracking-[0.2em] font-medium">Baza ta pentru fiecare noapte</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {tripData.stays.map((stay, i) => (
                                <div key={i} className="glass-card p-8 group flex flex-col justify-between">
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-start">
                                            <span className="px-3 py-1 rounded-lg bg-gold/10 text-gold text-[10px] font-bold uppercase tracking-widest">{stay.period}</span>
                                            <span className="text-gold/50 font-serif italic">{stay.price}</span>
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-serif text-white group-hover:text-gold transition-colors">{stay.name}</h3>
                                            <p className="text-ochre text-sm font-medium tracking-wide flex items-center gap-1.5 mt-1">
                                                <MapPin className="w-3.5 h-3.5" /> {stay.location}
                                            </p>
                                        </div>
                                        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.05] relative space-y-3">
                                            <p className="text-xs text-sand/40 leading-relaxed pr-8">{stay.address}</p>
                                            <button
                                                onClick={() => copyToClipboard(stay.address, `stay-${i}`)}
                                                className="absolute top-4 right-4 text-white/20 hover:text-gold transition-colors"
                                                title="Copy Address"
                                            >
                                                <Copy className="w-4 h-4" />
                                            </button>
                                            {copyStatus === `stay-${i}` && (
                                                <span className="absolute bottom-2 right-4 text-[10px] text-terra animate-pulse">Copiat!</span>
                                            )}
                                        </div>
                                    </div>
                                    {stay.special && (
                                        <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-2 text-gold">
                                            <Sparkles className="w-4 h-4" />
                                            <span className="text-sm font-serif italic">{stay.special}</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Interactive Itinerary */}
                <section className="animate-in" style={{ animationDelay: '0.4s' }}>
                    <Itinerary />
                </section>

                {/* Expenses Tracker */}
                <section className="animate-in" style={{ animationDelay: '0.5s' }}>
                    <div className="glass-card p-8 sm:p-10 bg-white/[0.02] border-gold/20 relative overflow-hidden space-y-8">
                        <div>
                            <h2 className="text-4xl font-serif text-gold mb-2">Cheltuieli Trip</h2>
                            <p className="text-sand/50 text-sm leading-relaxed">
                                Adaugă toate cheltuielile pe măsură ce apar și vezi totalul în timp real.
                            </p>
                        </div>

                        <form onSubmit={addExpense} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <input
                                type="text"
                                placeholder="Ex: Cină Marrakech"
                                value={expenseForm.label}
                                onChange={(event) => setExpenseForm((prev) => ({ ...prev, label: event.target.value }))}
                                className="md:col-span-2 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-sand/30 focus:outline-none focus:border-gold/50"
                            />
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                placeholder="Sumă (lei)"
                                value={expenseForm.amount}
                                onChange={(event) => setExpenseForm((prev) => ({ ...prev, amount: event.target.value }))}
                                className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-sand/30 focus:outline-none focus:border-gold/50"
                            />
                            <button
                                type="submit"
                                className="rounded-xl bg-gold/20 border border-gold/30 text-gold font-semibold px-4 py-3 hover:bg-gold/30 transition-colors"
                            >
                                Adaugă
                            </button>
                            <input
                                type="text"
                                placeholder="Notiță (opțional)"
                                value={expenseForm.note}
                                onChange={(event) => setExpenseForm((prev) => ({ ...prev, note: event.target.value }))}
                                className="md:col-span-4 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-sand/30 focus:outline-none focus:border-gold/50"
                            />
                        </form>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                            <div className="lg:col-span-1">
                                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-gold/10 border border-gold/20">
                                    <p className="text-sm font-medium text-gold/80">Total cheltuit</p>
                                    <div className="h-8 w-px bg-gold/20" />
                                    <p className="text-3xl font-black text-gold">{totalExpenses.toFixed(2)} lei</p>
                                </div>
                            </div>

                            <div className="lg:col-span-2 space-y-3">
                                {expenses.length === 0 ? (
                                    <p className="text-sand/50 text-sm">Nu ai cheltuieli introduse încă.</p>
                                ) : (
                                    expenses.map((item) => (
                                        <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex items-start justify-between gap-4">
                                            <div>
                                                <p className="text-white font-medium">{item.label}</p>
                                                {item.note && <p className="text-xs text-sand/50 mt-1">{item.note}</p>}
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <p className="text-gold font-semibold whitespace-nowrap">{item.amount.toFixed(2)} lei</p>
                                                <button
                                                    type="button"
                                                    onClick={() => removeExpense(item.id)}
                                                    className="text-white/40 hover:text-terra transition-colors"
                                                    title="Șterge cheltuiala"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <footer className="relative py-32 mt-20 border-t border-white/5 flex flex-col items-center text-center px-6">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-20 bg-gradient-to-b from-gold to-transparent" />
                <h2 className="text-5xl md:text-7xl font-serif italic gradient-text mb-4">Bon Voyage!</h2>
                <p className="text-[12px] tracking-[0.6em] uppercase text-ochre font-black mb-12">Marocul de neuitat te așteaptă 🎂</p>

                <div className="flex gap-4 opacity-40">
                    <div className="w-8 h-8 rounded-full border border-white/20" />
                    <div className="w-8 h-8 rounded-full border border-white/20" />
                    <div className="w-8 h-8 rounded-full border border-white/20" />
                </div>
            </footer>
        </div>
    );
};

export default App;
