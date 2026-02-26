import React, { useContext } from 'react'
import { ArrowRight, Video, Sparkles, FileText, Download, Shield } from 'lucide-react';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const { user } = useContext(UserContext);
    const navigate = useNavigate();

    const handleCTA = () => {
        if (user) {
            navigate('/dashboard');
        } else {
            // Can be handled by global auth modal if needed, but for now redirecting to login/signup or trigger modal from Navbar?
            // A simpler approach: if not logged in, we could programmatically click the "Get started" button in Navbar, 
            // but for simplicity, let's just show an alert or redirect to a generic auth route if we add one.
            // Since the Navbar handles auth, we can dispatch a custom event or let the user click the nav buttons.
            // Let's implement a hack: click the Get Started button in the navbar.
            const getStartedBtn = document.querySelector('nav button:first-of-type') || document.querySelector('.bg-\\[\\#25ce68\\]');
            if (getStartedBtn) {
                getStartedBtn.click();
            } else {
                // fallback
                alert("Please log in from the Navbar to create a resume.");
            }
        }
    }

    return (
        <div className="font-sans min-h-screen bg-white text-slate-800">
            {/* Main content */}
            <main className="relative pt-20 pb-20 overflow-hidden flex flex-col items-center">
                {/* Background radial gradient */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-emerald-200/40 rounded-full blur-[100px] md:blur-[120px] -z-10 pointer-events-none"></div>

                <div className="max-w-4xl mx-auto px-4 text-center">
                    {/* Trust badges */}
                    <div className="inline-flex items-center justify-center gap-2 mb-8 bg-white/60 backdrop-blur-sm border border-slate-200/50 rounded-full px-4 py-1.5 shadow-sm transform hover:scale-105 transition-transform cursor-pointer">
                        <div className="flex -space-x-2">
                            <img className="w-6 h-6 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/women/11.jpg" alt="user" />
                            <img className="w-6 h-6 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/men/32.jpg" alt="user" />
                            <img className="w-6 h-6 rounded-full border-2 border-white" src="https://randomuser.me/api/portraits/women/44.jpg" alt="user" />
                        </div>
                        <div className="flex items-center ml-2">
                            <span className="text-xs text-slate-600 font-medium">Trusted by 10,000+ job seekers</span>
                        </div>
                    </div>

                    {/* Heading */}
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-tight mb-6">
                        Build Your Professional <br className="hidden md:block" />
                        <span className="bg-gradient-to-r from-emerald-500 to-[#1a9f4c] bg-clip-text text-transparent">Resume in Minutes</span>
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 px-4">
                        Stand out from the crowd with our intuitive builder. <br className="hidden sm:block" />
                        Create, edit, and download an ATS-friendly resume that gets you hired faster.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
                        <button className="w-full sm:w-auto px-8 py-4 bg-[#25ce68] hover:bg-[#1dbf5b] text-white font-medium text-lg rounded-full flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#25ce68]/30 hover:shadow-[#25ce68]/50 hover:-translate-y-0.5"
                            onClick={handleCTA}>
                            Create Resume
                            <ArrowRight size={20} />
                        </button>
                        <button className="w-full sm:w-auto px-8 py-4 border-2 border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-medium text-lg rounded-full flex items-center justify-center gap-2 transition-all"
                        >
                            <Video size={20} className="text-slate-500" />
                            Watch Demo
                        </button>
                    </div>
                </div>

                {/* Feature Preview Section */}
                <div className="max-w-6xl mx-auto px-4 mt-24 md:mt-32 w-full">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need to succeed</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto">Our resume builder provides all the tools necessary to craft a compelling application.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Sparkles className="text-violet-600" size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">AI Suggestions</h3>
                            <p className="text-slate-600 leading-relaxed">Let our artificial intelligence generate tailored bullet points and summaries matching your target job.</p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <FileText className="text-emerald-600" size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Multiple Templates</h3>
                            <p className="text-slate-600 leading-relaxed">Choose from a variety of professionally designed, ATS-friendly templates that fit your industry strictly.</p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
                            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Download className="text-blue-600" size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Easy Export</h3>
                            <p className="text-slate-600 leading-relaxed">Download your finished resume as a high-quality PDF in seconds and send it immediately to recruiters.</p>
                        </div>
                    </div>
                </div>

                {/* Brands section */}
                <div className="max-w-5xl mx-auto w-full px-4 mt-24 md:mt-32 text-center pb-10">
                    <p className="text-sm font-medium text-slate-400 uppercase tracking-widest mb-8">Trusted by employees at</p>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale">
                        <div className="flex items-center gap-2 text-xl font-bold font-serif italic">Google</div>
                        <div className="flex items-center gap-2 text-xl font-bold flex-row text-slate-800">Meta</div>
                        <div className="flex items-center gap-2 font-bold text-xl">Microsoft</div>
                        <div className="flex items-center gap-2 font-bold text-xl">Amazon</div>
                        <div className="flex items-center gap-2 text-xl font-bold">Netflix</div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default LandingPage
