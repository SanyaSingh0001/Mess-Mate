"use client"

import React, { useState } from 'react';
import Link from 'next/link';


const HelpPage = () => {
    const [activeTab, setActiveTab] = useState(0);

    const faqs = [
        {
            category: "AI Health Analyzer",
            icon: "🥗",
            questions: [
                { q: "How do I scan my meal?", a: "Simply take a clear photo of your food tray via the 'Scan' button. Our AI analyzes the portions and cross-references them with the mess menu for 98% nutritional accuracy." },
                { q: "Can I track my allergies?", a: "Yes. In your profile settings, you can flag allergens like peanuts or gluten. The analyzer will highlight potential risks in the daily menu." }
            ]
        },
        {
            category: "Skip Meal & Waste",
            icon: "♻️",
            questions: [
                { q: "When is the deadline to skip a meal?", a: "To help the mess staff reduce waste, you must mark a 'Skip' at least 4 hours before the meal time starts." },
                { q: "Does skipping a meal provide a rebate?", a: "Rebate policies depend on your specific hostel administration. MessMate provides the data directly to them for automated processing." }
            ]
        },
        {
            category: "Account & Support",
            icon: "⚖️",
            questions: [
                { q: "How do I report a hygiene issue?", a: "Use the 'Issue Tracker' in the sidebar. You can upload photos and descriptions which are sent directly to the mess committee and warden." },
                { q: "I can't see my mess menu?", a: "Ensure your hostel is onboarded. If it is, try refreshing your 'Sync' settings or contact your local mess manager." }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-white font-sans selection:bg-emerald-100">
            {/* Navigation (Same as About Page) */}
            <nav className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto sticky top-0 bg-white/80 backdrop-blur-md z-50">
                <Link href="/HomePage" className="flex items-center gap-2 group">
                    <div className="bg-emerald-500 p-2 rounded-xl text-white text-xl shadow-lg group-hover:rotate-12 transition-transform">🍱</div>
                    <span className="text-2xl font-black tracking-tight text-gray-900 italic">MessMate</span>
                </Link>
                <Link href="/about" className="text-sm font-bold text-emerald-600">Back to About</Link>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-16">
                <div className="text-center mb-16">
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.3em] border border-emerald-100">
                        Support Center
                    </span>
                    <h1 className="text-4xl font-black text-gray-900 mt-6 tracking-tight">How can we <span className="text-emerald-600">help you?</span></h1>
                </div>

                {/* FAQ Categories */}
                <div className="space-y-6">
                    {faqs.map((cat, i) => (
                        <div key={i} className="bg-[#F2FBF7] border border-emerald-50 rounded-[2.5rem] p-8 shadow-sm">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-3xl">{cat.icon}</span>
                                <h2 className="text-xl font-black text-gray-900">{cat.category}</h2>
                            </div>
                            
                            <div className="space-y-4">
                                {cat.questions.map((item, j) => (
                                    <details key={j} className="group bg-white rounded-2xl border border-emerald-100/50 p-4 transition-all">
                                        <summary className="list-none cursor-pointer flex justify-between items-center font-bold text-gray-800">
                                            {item.q}
                                            <span className="text-emerald-500 group-open:rotate-45 transition-transform">+</span>
                                        </summary>
                                        <p className="text-gray-500 text-sm mt-4 leading-relaxed font-medium">
                                            {item.a}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Contact CTA */}
                <div className="mt-20 text-center bg-gray-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                    <h3 className="text-2xl font-black mb-4">Still have questions?</h3>
                    <p className="text-gray-400 mb-8 font-medium">Our team is ready to assist your mess committee 24/7.</p>
                    <button className="bg-emerald-500 text-white px-8 py-3 rounded-full font-bold text-sm hover:scale-105 transition-transform">
                        Email Support →
                    </button>
                </div>
            </main>
        </div>
    );
};

export default HelpPage;
