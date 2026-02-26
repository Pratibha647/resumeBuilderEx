import React from 'react';
import { Sparkles, FileText, Download, Edit3, Shield, LayoutTemplate } from 'lucide-react';

const Features = () => {
    const featuresList = [
        {
            icon: <Sparkles className="text-violet-600" size={28} />,
            bg: "bg-violet-100",
            title: "AI Resume Suggestions",
            desc: "Leverage advanced AI to generate impactful bullet points, professional summaries, and tailored skill recommendations instantly."
        },
        {
            icon: <Download className="text-blue-600" size={28} />,
            bg: "bg-blue-100",
            title: "Download as PDF",
            desc: "Export your flawless resume as a high-quality PDF in one click, ensuring your formatting remains perfect on any device."
        },
        {
            icon: <LayoutTemplate className="text-emerald-600" size={28} />,
            bg: "bg-emerald-100",
            title: "Multiple Templates",
            desc: "Choose from a diverse library of ATS-friendly templates designed by HR experts to suit any industry or career level."
        },
        {
            icon: <Edit3 className="text-amber-600" size={28} />,
            bg: "bg-amber-100",
            title: "Easy Editing",
            desc: "Experience a seamless drag-and-drop interface and intuitive text editors that make updating your resume a breeze."
        },
        {
            icon: <Shield className="text-rose-600" size={28} />,
            bg: "bg-rose-100",
            title: "Secure Data",
            desc: "Your privacy is our priority. All your personal information is securely encrypted and stored safely."
        },
        {
            icon: <FileText className="text-indigo-600" size={28} />,
            bg: "bg-indigo-100",
            title: "Real-time Preview",
            desc: "See exactly how your resume looks as you build it. No refreshing or tedious rendering necessary."
        }
    ];

    return (
        <div className="pt-24 pb-32 min-h-screen bg-slate-50 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-emerald-200/40 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-violet-200/40 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center mb-20">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Powerful Features for <br className="hidden sm:block" />Your Career Growth</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Everything you need to craft a standout resume, organize your applications, and land your next big role.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuresList.map((feature, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group">
                            <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Features;
