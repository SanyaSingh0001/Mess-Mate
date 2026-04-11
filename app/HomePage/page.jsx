import React from 'react';
import Link from 'next/link';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white text-emerald-950 selection:bg-emerald-200 font-sans">

            {/* --- NAVBAR --- */}
            <nav className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto sticky top-0 bg-white/90 backdrop-blur-md z-50 border-b border-emerald-50">
                <div className="flex items-center gap-2 group cursor-pointer">
                    <div className="bg-emerald-600 p-2 rounded-xl text-white text-xl shadow-lg shadow-emerald-200 transition-transform group-hover:rotate-12">🍱</div>
                    <span className="text-2xl font-black tracking-tight italic text-emerald-950">MessMate</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-[11px] font-black uppercase tracking-[0.2em] text-emerald-800/60">
                    <a href="#about" className="hover:text-emerald-600 transition-colors">About</a>
                    <a href="#features" className="hover:text-emerald-600 transition-colors">Features</a>
                    <a href="#contact" className="hover:text-emerald-600 transition-colors">Contact</a>
                    {/* 1. Added Help Button in Nav */}
                    <Link href="/help" className="hover:text-emerald-600 transition-colors flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                        <span className="text-sm">💬</span> Help
                    </Link>
                </div>
                {/* 2. Changed to Login / Sign up */}
                <Link href="/login" className="bg-emerald-950 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-100 hover:-translate-y-0.5">
                    Login / Sign Up
                </Link>
            </nav>

            {/* --- HERO SECTION --- */}
            <header className="relative px-6 pt-16 pb-24 max-w-7xl mx-auto overflow-hidden">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 text-center lg:text-left z-10 animate-in fade-in slide-in-from-left duration-700">
                        <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-4 py-1.5 rounded-full mb-6 shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-emerald-700 text-[10px] font-black uppercase tracking-widest">2026 Hackathon Edition</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-emerald-950 leading-[1.1]">
                            The standard for <span className="text-emerald-600">healthy campus</span> dining.
                        </h1>
                        <p className="text-lg text-emerald-800/80 mt-8 max-w-xl leading-relaxed font-medium">
                            MessMate digitizes your hostel's cafeteria. From AI-powered nutrition plans to
                            real-time skip-meal tracking, we're ending food waste and improving student health.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start">
                            <Link href="/signup" className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-emerald-500 transition-all shadow-2xl shadow-emerald-200 hover:-translate-y-1">
                                Get Started
                            </Link>
                            <Link href="#about" className="bg-white border-2 border-emerald-100 text-emerald-700 px-10 py-4 rounded-2xl font-black text-lg hover:border-emerald-300 hover:bg-emerald-50 transition-all">
                                Our Vision
                            </Link>
                        </div>
                    </div>

                    {/* 3. Redesigned Hero Image Card (Simple & Elegant Veggies Context) */}
                    <div className="flex-1 w-full max-w-md lg:max-w-none animate-in fade-in zoom-in duration-1000 relative">
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl shadow-emerald-200 max-h-[550px] group border-[8px] border-white z-10">
                            {/* Unsplash Image displaying fresh vegetables and clean food */}
                            <img 
                                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80" 
                                alt="Fresh Vegetables and Healthy Food" 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Sleek Gradient Overlay for text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent"></div>
                            
                            <div className="absolute bottom-0 left-0 right-0 p-8">
                                <div className="inline-flex items-center gap-2 bg-emerald-500/80 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm">
                                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                                    Fresh Ingredients
                                </div>
                                <h3 className="text-3xl font-black text-white leading-tight">
                                    Farm fresh meals served <br/><span className="text-emerald-300">every single day.</span>
                                </h3>
                            </div>
                        </div>
                        
                        {/* Decorative background blur */}
                        <div className="absolute top-1/2 right-0 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl z-0 -mr-20 -translate-y-1/2"></div>
                    </div>
                </div>
            </header>

            {/* --- 5. ADDED NEW SECTION: HOW IT WORKS --- */}
            <section className="py-24 bg-emerald-50/50 border-y border-emerald-100/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-emerald-600 mb-2">Simple Process</h2>
                        <h3 className="text-4xl md:text-5xl font-black text-emerald-950 tracking-tight">How MessMate Works</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        <div className="hidden md:block absolute top-1/2 left-10 right-10 h-1 bg-emerald-100 -translate-y-1/2 z-0 rounded-full"></div>
                        
                        {[
                            { step: "01", title: "Check the Menu", desc: "View the real-time daily menu updated by the mess manager right on your dashboard.", icon: "📅" },
                            { step: "02", title: "Eat or Skip", desc: "Inform the kitchen with 1-click if you'll be eating to prevent excess cooking & surplus food waste.", icon: "✅" },
                            { step: "03", title: "Track Health", desc: "Get AI-generated personalized insights on your nutrition and calories consumed weekly.", icon: "🥗" }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-[2rem] border border-emerald-100 shadow-xl shadow-emerald-50 text-center relative z-10 transition-transform hover:-translate-y-2 duration-300">
                                <div className="w-16 h-16 mx-auto bg-emerald-100 text-emerald-700 text-2xl flex items-center justify-center rounded-2xl mb-6 shadow-inner">
                                    {item.icon}
                                </div>
                                <span className="text-emerald-50 text-6xl font-black absolute top-6 right-6 z-0">{item.step}</span>
                                <div className="relative z-10">
                                    <h4 className="text-xl font-extrabold text-emerald-950 mb-3">{item.title}</h4>
                                    <p className="text-emerald-800/70 font-bold text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- EXPANDED ABOUT SECTION --- */}
            <section id="about" className="py-32 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl -ml-48"></div>
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-20 items-center">
                        <div className="flex-1 grid grid-cols-2 gap-5 order-2 lg:order-1">
                            <div className="space-y-5 mt-10">
                                <div className="bg-emerald-600 h-72 rounded-[2.5rem] p-8 text-white flex flex-col justify-between shadow-2xl shadow-emerald-200">
                                    <span className="text-4xl hover:scale-110 transition-transform cursor-pointer">📊</span>
                                    <div>
                                        <p className="text-5xl font-black">30%</p>
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mt-1">Less Waste</p>
                                    </div>
                                </div>
                                <div className="bg-emerald-50/50 h-48 rounded-[2.5rem] flex items-center justify-center text-5xl shadow-sm border border-emerald-100 hover:rotate-3 transition-transform cursor-pointer">🍛</div>
                            </div>
                            <div className="space-y-5">
                                <div className="bg-emerald-50/50 h-48 rounded-[2.5rem] flex items-center justify-center text-5xl shadow-sm border border-emerald-100 hover:-rotate-3 transition-transform cursor-pointer">🥗</div>
                                <div className="bg-emerald-950 h-72 rounded-[2.5rem] p-8 text-white flex flex-col justify-between shadow-2xl">
                                    <span className="text-4xl hover:scale-110 transition-transform cursor-pointer">🤖</span>
                                    <div>
                                        <p className="text-xl font-black text-emerald-300">AI Optimized</p>
                                        <p className="text-xs font-medium text-emerald-100/70 mt-2 leading-relaxed">Personalized health insights built precisely upon your real mess consumption.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 space-y-8 order-1 lg:order-2">
                            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-emerald-600">Our Mission</h2>
                            <h3 className="text-4xl md:text-5xl font-black text-emerald-950 leading-[1.15] tracking-tight">
                                Dining that cares for your <span className="text-emerald-500 italic">health</span> & the <span className="text-emerald-500 italic">planet.</span>
                            </h3>
                            <p className="text-emerald-800/70 leading-relaxed text-lg font-medium">
                                We realized that campus dining was stuck in the past—paper menus, zero feedback, and massive food waste. MessMate was built by students to bridge the gap between mess management and student wellbeing.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex gap-4 p-5 bg-white rounded-2xl border border-emerald-100 shadow-sm hover:border-emerald-300 transition-colors">
                                    <span className="text-2xl pt-1">🌱</span>
                                    <div>
                                        <h4 className="font-extrabold text-emerald-950">Eco-Friendly</h4>
                                        <p className="text-xs font-bold text-emerald-800/60 mt-1">Skip-meal tracking to prevent surplus cooking.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-5 bg-white rounded-2xl border border-emerald-100 shadow-sm hover:border-emerald-300 transition-colors">
                                    <span className="text-2xl pt-1">🦾</span>
                                    <div>
                                        <h4 className="font-extrabold text-emerald-950">Automated</h4>
                                        <p className="text-xs font-bold text-emerald-800/60 mt-1">Real-time alerts for special dinners & notices.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- 5. ADDED NEW SECTION: TESTIMONIALS --- */}
            <section className="py-28 bg-[#f5fbf8] overflow-hidden relative border-y border-emerald-100/60">
                <div className="absolute right-0 bottom-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl -mr-40"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-emerald-600 mb-2 text-center">Wall of Love</h2>
                    <h3 className="text-4xl md:text-5xl font-black text-emerald-950 text-center mb-16 tracking-tight">Loved by students & wardens.</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="bg-white p-10 rounded-[2.5rem] border border-emerald-100 shadow-xl shadow-emerald-50 relative">
                            <div className="text-emerald-200 text-6xl font-serif absolute top-6 right-8">"</div>
                            <div className="flex gap-1 text-amber-400 mb-6 text-xl">★★★★★</div>
                            <p className="text-emerald-950 text-lg font-bold mb-8 leading-relaxed relative z-10">
                                Finally, I can skip meals with one tap and know I'm not wasting food. The AI health insights are surprisingly accurate and help me track my macros!
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-xl shadow-inner">👩‍🎓</div>
                                <div>
                                    <p className="font-extrabold text-emerald-950">Sarah Jenkins</p>
                                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mt-0.5">Computer Science</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-emerald-950 p-10 rounded-[2.5rem] shadow-2xl shadow-emerald-300/30 relative">
                            <div className="text-emerald-800 text-6xl font-serif absolute top-6 right-8">"</div>
                            <div className="flex gap-1 text-amber-400 mb-6 text-xl">★★★★★</div>
                            <p className="text-emerald-50 text-lg font-bold mb-8 leading-relaxed relative z-10">
                                Since our hostel adopted MessMate, our food budget efficiency has increased by 25%. Managing cooking proportions based on skip data is magical.
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-emerald-800 rounded-full flex items-center justify-center text-xl shadow-inner border border-emerald-700">👨‍💼</div>
                                <div>
                                    <p className="font-extrabold text-white">David Miller</p>
                                    <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mt-0.5">Chief Warden</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- CONTACT US SECTION --- */}
            <section id="contact" className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-emerald-950 rounded-[4rem] p-8 md:p-16 flex flex-col lg:flex-row gap-16 relative overflow-hidden shadow-2xl shadow-emerald-100">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl z-0"></div>
                        
                        <div className="flex-1 space-y-8 relative z-10">
                            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-emerald-400">Contact Us</h2>
                            <h3 className="text-5xl font-black text-white leading-tight tracking-tight">
                                Have questions? <br />
                                <span className="text-emerald-400">Let's talk.</span>
                            </h3>
                            <p className="text-emerald-100/70 text-lg font-medium leading-relaxed">
                                Whether you're a warden looking to modernize your dining hall, or a student with a feature request, we're here to listen.
                            </p>
                            <div className="space-y-6 pt-4">
                                <div className="flex items-center gap-5 text-white">
                                    <div className="h-12 w-12 rounded-2xl bg-emerald-900 border border-emerald-800 flex items-center justify-center text-xl shadow-inner">📍</div>
                                    <span className="text-sm font-bold text-emerald-50">LPU Campus, Punjab, India</span>
                                </div>
                                <div className="flex items-center gap-5 text-white">
                                    <div className="h-12 w-12 rounded-2xl bg-emerald-900 border border-emerald-800 flex items-center justify-center text-xl shadow-inner">✉️</div>
                                    <span className="text-sm font-bold text-emerald-50">hello@messmate.io</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 bg-white/5 backdrop-blur-xl border border-emerald-800 p-8 md:p-10 rounded-[3rem] relative z-10 shadow-2xl shadow-black/20">
                            <form className="space-y-6">
                                <div className="space-y-2.5">
                                    <label className="text-[10px] font-black text-emerald-400/80 uppercase tracking-[0.2em] ml-2">Your Name</label>
                                    <input type="text" className="w-full bg-emerald-900/50 border border-emerald-800/80 p-4 font-bold rounded-2xl outline-none focus:border-emerald-400 focus:bg-emerald-900 transition-all text-white placeholder-emerald-100/30" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[10px] font-black text-emerald-400/80 uppercase tracking-[0.2em] ml-2">Email</label>
                                    <input type="email" className="w-full bg-emerald-900/50 border border-emerald-800/80 p-4 font-bold rounded-2xl outline-none focus:border-emerald-400 focus:bg-emerald-900 transition-all text-white placeholder-emerald-100/30" placeholder="john@university.edu" />
                                </div>
                                <div className="space-y-2.5">
                                    <label className="text-[10px] font-black text-emerald-400/80 uppercase tracking-[0.2em] ml-2">Message</label>
                                    <textarea className="w-full bg-emerald-900/50 border border-emerald-800/80 p-4 font-bold rounded-2xl outline-none focus:border-emerald-400 focus:bg-emerald-900 transition-all text-white placeholder-emerald-100/30 h-32 resize-none" placeholder="How can we help?"></textarea>
                                </div>
                                <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-black py-4 rounded-2xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95 text-lg">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- 6. ADVANCED FOOTER --- */}
            <footer className="py-16 bg-emerald-950 border-t-[8px] border-emerald-500 rounded-t-[3rem] text-emerald-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-12">
                        <div className="flex items-center gap-3">
                            <div className="bg-white p-2.5 rounded-xl text-3xl shadow-lg border border-emerald-100">🍱</div>
                            <div>
                                <span className="font-black italic text-white text-2xl tracking-tight">MessMate</span>
                                <p className="text-emerald-400/80 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Smart Campus Dining</p>
                            </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-8 text-[11px] font-black text-emerald-100/80 uppercase tracking-widest">
                            <a href="#about" className="hover:text-emerald-400 transition-colors">Story</a>
                            <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
                            <a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a>
                            <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
                        </div>
                    </div>
                    
                    <div className="border-t border-emerald-800/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <p className="text-emerald-500 text-xs font-bold uppercase tracking-widest">
                            © 2026 MessMate Inc.
                        </p>
                        
                        <div className="bg-emerald-900/60 px-5 py-2.5 rounded-full border border-emerald-800 flex items-center gap-3 shadow-inner">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                            </span>
                            <span className="text-[10px] font-black text-emerald-200 uppercase tracking-widest">Systems Operational</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}