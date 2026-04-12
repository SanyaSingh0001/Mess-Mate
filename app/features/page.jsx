import React from 'react';
import Link from 'next/link';

export default function FeaturesPage() {
    <Link href="/HomePage" className="flex items-center gap-2 group">
                    <div className="bg-emerald-500 p-2 rounded-xl text-white text-xl shadow-lg shadow-emerald-100 group-hover:rotate-12 transition-transform">🍱</div>
                    <span className="text-2xl font-black tracking-tight text-gray-900 italic">MessMate</span>
    </Link>
    const mainFeatures = [
        {
            title: "AI Nutrition Analysis",
            desc: "Our 'MessMate Vision' engine analyzes the daily menu to provide precise caloric and macronutrient breakdowns tailored to your profile.",
            icon: "🤖",
            bg: "bg-emerald-950",
            text: "text-white",
            tag: "Premium",
            tagColor: "bg-emerald-500"
        },
        {
            title: "1-Tap Skip Tracking",
            desc: "Running late or eating out? Notify the kitchen instantly. We help wardens reduce food waste by up to 30% through predictive cooking data.",
            icon: "📲",
            bg: "bg-emerald-50",
            text: "text-emerald-950",
            tag: "Eco-Friendly",
            tagColor: "bg-emerald-200 text-emerald-800"
        },
        {
            title: "Issue Reporting 2.0",
            desc: "Spotted a hygiene issue or poor quality? Report it with photos. Our transparent system ensures the warden and staff see it immediately.",
            icon: "⚠️",
            bg: "bg-white",
            text: "text-emerald-950",
            border: "border-emerald-100"
        },
        {
            title: "Real-time Digital Menu",
            desc: "No more paper printouts. Access the weekly and special holiday menus from anywhere, with automatic notifications for your favorite dishes.",
            icon: "📅",
            bg: "bg-emerald-600",
            text: "text-white",
            tag: "Live Updates",
            tagColor: "bg-emerald-900"
        }
    ];

    return (
        <div className="min-h-screen bg-white text-emerald-950 font-sans pb-20">
            {/* --- HEADER --- */}
            <div className="bg-emerald-50/50 py-24 border-b border-emerald-100">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-white border border-emerald-200 px-4 py-1.5 rounded-full mb-6 shadow-sm">
                        <span className="text-emerald-600 text-[10px] font-black uppercase tracking-widest">Capabilities</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
                        More than just a <span className="text-emerald-600 italic">menu.</span>
                    </h1>
                    <p className="text-emerald-800/70 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        We've engineered a suite of tools specifically for the hostel ecosystem, 
                        designed to make campus dining smarter, healthier, and zero-waste.
                    </p>
                </div>
            </div>

            {/* --- BENTO FEATURES GRID --- */}
            <section className="max-w-7xl mx-auto px-6 -mt-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {mainFeatures.map((f, i) => (
                        <div 
                            key={i} 
                            className={`${f.bg} ${f.text} ${f.border ? `border ${f.border}` : ''} p-8 rounded-[2.5rem] shadow-xl shadow-emerald-900/5 flex flex-col justify-between min-h-[380px] hover:-translate-y-2 transition-all duration-300 group`}
                        >
                            <div>
                                <div className="flex justify-between items-start mb-8">
                                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                                        {f.icon}
                                    </div>
                                    {f.tag && (
                                        <span className={`${f.tagColor} text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full`}>
                                            {f.tag}
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-2xl font-black mb-4 tracking-tight leading-tight">{f.title}</h3>
                                <p className={`text-sm font-medium leading-relaxed ${f.text.includes('white') ? 'opacity-70' : 'text-emerald-800/60'}`}>
                                    {f.desc}
                                </p>
                            </div>
                            <div className="pt-6">
                                <div className={`h-1 w-12 rounded-full ${f.text.includes('white') ? 'bg-emerald-400' : 'bg-emerald-600'}`}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- SECONDARY FEATURES LIST --- */}
            <section className="py-32 max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-20">
                    <div className="flex-1">
                        <h2 className="text-4xl font-black tracking-tighter mb-8 italic text-emerald-600">The Student Experience</h2>
                        <div className="space-y-10">
                            {[
                                { t: "Dashboard Analytics", d: "Visualize your eating habits and health progress over weeks and months.", i: "📈" },
                                { t: "Warden Direct-Line", d: "No more physical letters. Chat with hostel management directly through the portal.", i: "💬" },
                                { t: "Eco-Badges", d: "Earn digital rewards for reducing food waste through consistent meal skipping alerts.", i: "⭐" }
                            ].map((item, idx) => (
                                <div key={idx} className="flex gap-6 items-start group">
                                    <div className="text-3xl grayscale group-hover:grayscale-0 transition-all">{item.i}</div>
                                    <div>
                                        <h4 className="text-xl font-black mb-1">{item.t}</h4>
                                        <p className="text-emerald-800/60 font-medium leading-relaxed">{item.d}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* FEATURE DECORATION CARD */}
                    <div className="flex-1 bg-emerald-950 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
                        <h3 className="text-3xl font-black mb-6 relative z-10 leading-tight">Ready to transform your <span className="text-emerald-400 underline decoration-emerald-800 underline-offset-8">dining hall?</span></h3>
                        <p className="text-emerald-100/60 font-medium mb-10 relative z-10">Join 2,000+ students already using MessMate at NIT Patna to lead a healthier, more sustainable lifestyle.</p>
                        
                        <div className="space-y-4 relative z-10">
                            <Link href="/signup" className="flex items-center justify-between bg-emerald-600 hover:bg-emerald-500 p-5 rounded-2xl transition-all group">
                                <span className="font-black uppercase tracking-widest text-xs">Create Account</span>
                                <span className="group-hover:translate-x-2 transition-transform">→</span>
                            </Link>
                            <Link href="/contact" className="flex items-center justify-between bg-white/5 border border-white/10 hover:bg-white/10 p-5 rounded-2xl transition-all group">
                                <span className="font-black uppercase tracking-widest text-xs italic">Request for your Hostel</span>
                                <span>📩</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}