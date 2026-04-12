import React from 'react';
import Link from 'next/link';

const AboutPage = () => {
    const values = [
        {
            title: "Eco-Sustainability",
            desc: "Our 'Skip Meal' system empowers messes to predict consumption patterns, reducing daily food waste by up to 30%.",
            icon: "♻️",
            bg: "bg-emerald-50",
            border: "border-emerald-100",
            text: "text-emerald-700"
        },
        {
            title: "AI-Driven Health",
            desc: "The Health Analyzer syncs with your current mess menu to generate personalized nutrition plans powered by Gemini.",
            icon: "🥗",
            bg: "bg-teal-50",
            border: "border-teal-100",
            text: "text-teal-700"
        },
        {
            title: "Digital Accountability",
            desc: "A centralized issue tracker and feedback loop ensures hygiene and quality standards are never compromised.",
            icon: "⚖️",
            bg: "bg-[#F2FBF7]",
            border: "border-emerald-50",
            text: "text-emerald-800"
        }
    ];

    return (
        <div className="min-h-screen bg-white font-sans selection:bg-emerald-100">
            {/* Navigation - Emerald Theme */}
            <nav className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto sticky top-0 bg-white/80 backdrop-blur-md z-50">
                <Link href="/HomePage" className="flex items-center gap-2 group">
                    <div className="bg-emerald-500 p-2 rounded-xl text-white text-xl shadow-lg shadow-emerald-100 group-hover:rotate-12 transition-transform">🍱</div>
                    <span className="text-2xl font-black tracking-tight text-gray-900 italic">MessMate</span>
                </Link>
                <div className="flex items-center gap-6">
                    <Link href="/login" className="text-sm font-bold text-gray-500 hover:text-emerald-600 transition-colors">
                        Sign In
                    </Link>
                    <Link href="/signup" className="bg-gray-900 text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-emerald-600 transition-all shadow-md">
                        Join Now
                    </Link>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-16">
                {/* Hero Section */}
                <div className="text-center mb-24 animate-in fade-in slide-in-from-bottom duration-700">
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.3em] border border-emerald-100">
                        Our Mission
                    </span>
                    <h1 className="text-5xl md:text-6xl font-black text-gray-900 mt-8 leading-[1.1] max-w-4xl mx-auto tracking-tight">
                        Revolutionizing campus dining through <span className="text-emerald-600">Green Tech.</span>
                    </h1>
                    <p className="text-gray-500 mt-8 text-lg max-w-2xl mx-auto leading-relaxed font-medium">
                        MessMate is an intelligent ecosystem built to digitize the hostel experience—focusing on student wellness, operational efficiency, and massive waste reduction.
                    </p>
                </div>

                {/* Content Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                    <div className="space-y-8">
                        <h2 className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.4em]">The Background</h2>
                        <h3 className="text-3xl font-extrabold text-gray-900 leading-tight">Why we built MessMate?</h3>
                        <p className="text-gray-600 leading-relaxed font-medium">
                            Manual mess management leads to unpredictable food quantities and zero transparency. We saw an opportunity to bridge the gap between busy wardens and students who care about their nutrition.
                        </p>
                        <p className="text-gray-600 leading-relaxed font-medium">
                            Inspired by global management standards, we localized <strong>MessMate</strong> for the Indian hostel ecosystem, combining administrative logic with generative AI.
                        </p>
                        
                        <div className="pt-6">
                            <div className="flex items-center gap-5 bg-[#F2FBF7] p-6 rounded-[2rem] border border-emerald-50 shadow-sm">
                                <div className="h-14 w-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-emerald-200">🚀</div>
                                <div>
                                    <p className="font-black text-gray-900 tracking-tight">Our Vision</p>
                                    <p className="text-sm text-emerald-800/60 font-medium">To be the digital backbone of every hostel mess in India.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Visual Grid - Matching Signup Card Style */}
                    <div className="grid grid-cols-2 gap-4 relative">
                        <div className="absolute -z-10 w-64 h-64 bg-emerald-100/40 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="bg-gray-900 h-72 rounded-[3rem] flex flex-col items-center justify-center text-white p-8 text-center shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform"></div>
                            <span className="text-5xl mb-6">📊</span>
                            <p className="font-bold tracking-tight">Data-Driven Sustainability</p>
                        </div>
                        <div className="bg-[#F2FBF7] h-72 rounded-[3rem] border-2 border-emerald-50 flex flex-col items-center justify-center p-8 text-center shadow-sm mt-8">
                            <span className="text-5xl mb-6">🍛</span>
                            <p className="font-bold text-gray-800 tracking-tight">Zero-Waste Engineering</p>
                        </div>
                    </div>
                </div>

                {/* Core Pillars */}
                <div className="mb-32">
                    <h2 className="text-[11px] font-black text-center text-emerald-600 uppercase tracking-[0.4em] mb-12">The Pillars</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((val, i) => (
                            <div key={i} className={`${val.bg} ${val.border} border-2 p-10 rounded-[2.5rem] transition-all hover:shadow-xl hover:shadow-emerald-50 group`}>
                                <span className="text-4xl group-hover:scale-110 transition-transform inline-block mb-8">{val.icon}</span>
                                <h3 className="text-xl font-black text-gray-900 mb-4 tracking-tight">{val.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed font-medium">{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Team/Hackathon Section - Mint Inverted */}
                <div className="bg-emerald-600 rounded-[4rem] p-16 text-center text-white overflow-hidden relative shadow-2xl shadow-emerald-200">
                    <div className="relative z-10">
                        <span className="text-[10px] font-black uppercase tracking-[0.5em] opacity-60">2026 Hackathon Project</span>
                        <h2 className="text-4xl font-black mb-6 mt-4">Built for students, by students.</h2>
                        <p className="text-emerald-50 max-w-xl mx-auto mb-12 leading-relaxed font-medium opacity-90">
                            Developed during an intense hackathon, MessMate solves the everyday friction between university administration and student life.
                        </p>
                        <Link href="/signup" className="bg-white text-emerald-600 px-10 py-4 rounded-2xl font-black text-sm hover:bg-gray-900 hover:text-white transition-all shadow-xl">
                            Join the Movement
                        </Link>
                    </div>
                    {/* Decorative Mint Circles */}
                    <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
                </div>
            </main>

            {/* Professional Footer */}
            <footer className="border-t border-gray-100 py-12 text-center bg-gray-50/30">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="bg-emerald-500 h-6 w-6 rounded-lg text-white text-[10px] flex items-center justify-center">🍱</div>
                    <span className="font-black italic text-gray-900 tracking-tight text-sm">MessMate</span>
                </div>
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">© 2026 MessMate • Optimized for Healthy Living</p>
            </footer>
        </div>
    );
};

export default AboutPage;