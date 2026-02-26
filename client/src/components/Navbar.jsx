import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ProfileInfoCard } from "./Cards";
import { Sparkles, Menu, X } from "lucide-react";
import { UserContext } from '../context/UserContext';
import Model from './Model';
import Login from './Login';
import Signup from './Signup';
import LoggedInView from './LoggedInView';

const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user } = useContext(UserContext);
    const [openAuthModel, setOpenAuthModel] = useState(false);
    const [currentPage, setCurrentPage] = useState("login");

    const location = useLocation();
    const navigate = useNavigate();

    const isActive = (path) => {
        if (path === '/' && location.pathname !== '/') return false;
        return location.pathname.startsWith(path);
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Features', path: '/features' },
        { name: 'Testimonials', path: '/#testimonials' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <>
            <div className='sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-white/40 shadow-sm shadow-black/5'>
                <div className='max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between'>
                    <Link to='/' className="flex items-center gap-2 group">
                        <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-500 shadow-md shadow-violet-500/30 group-hover:scale-105 transition-transform">
                            <Sparkles size={16} className="text-white" />
                        </div>
                        <span className="text-xl font-black tracking-tight">
                            <span className="text-slate-900">Resume</span>
                            <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent"> Builder</span>
                        </span>
                    </Link>

                    {/* Desktop navigation  */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`text-sm font-medium transition-colors ${isActive(link.path) && link.path !== '/#testimonials' ? 'text-emerald-600' : 'text-slate-500 hover:text-slate-900'}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        {user ? (
                            <ProfileInfoCard />
                        ) : (
                            <>
                                <button className="px-5 py-2 bg-[#25ce68] hover:bg-[#1dbf5b] text-white font-medium text-sm rounded-full transition-all shadow-sm shadow-[#25ce68]/30"
                                    onClick={() => { setOpenAuthModel(true); setCurrentPage("signup"); }}>
                                    Get started
                                </button>
                                <button className="px-5 py-2 border border-slate-300 hover:border-slate-400 text-slate-700 font-medium text-sm rounded-full transition-all"
                                    onClick={() => { setOpenAuthModel(true); setCurrentPage("login"); }}>
                                    Login
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu btn */}
                    <button className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ?
                            <X size={24} className="text-slate-800" /> :
                            <Menu size={24} className="text-slate-800" />}
                    </button>

                    {/* Mobile menu */}
                    {mobileMenuOpen && (
                        <div className="md:hidden absolute top-full left-0 right-0 z-40 bg-white border-b border-gray-100 shadow-lg shadow-black/5 animate-in slide-in-from-top-2 duration-300">
                            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`font-medium ${isActive(link.path) && link.path !== '/#testimonials' ? 'text-emerald-600' : 'text-slate-600 hover:text-emerald-600'}`}
                                    >
                                        {link.name}
                                    </Link>
                                ))}

                                {user ?
                                    (<div className="flex flex-col gap-4 py-2 border-t border-slate-100 pt-4">
                                        <button className="w-full px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-full transition-all"
                                            onClick={() => {
                                                navigate('/dashboard');
                                                setMobileMenuOpen(false);
                                            }}>
                                            Go To Dashboard
                                        </button>
                                    </div>)
                                    : (
                                        <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
                                            <button className="w-full px-6 py-2.5 bg-[#25ce68] hover:bg-[#1dbf5b] text-white font-medium rounded-full transition-all"
                                                onClick={() => { setOpenAuthModel(true); setCurrentPage("signup"); setMobileMenuOpen(false) }}>
                                                Get started
                                            </button>
                                            <button className="w-full px-6 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-medium rounded-full transition-all"
                                                onClick={() => { setOpenAuthModel(true); setCurrentPage("login"); setMobileMenuOpen(false) }}>
                                                Login
                                            </button>
                                        </div>
                                    )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Auth Modal */}
            <Model isOpen={openAuthModel} onClose={() => {
                setOpenAuthModel(false)
                setCurrentPage("login")
            }} hideHeader>
                <div>
                    {user ? (
                        <LoggedInView setOpenAuthModel={setOpenAuthModel} />
                    ) : (
                        <>
                            {currentPage === "login" && <Login setCurrentPage={setCurrentPage} />}
                            {currentPage === "signup" && <Signup setCurrentPage={setCurrentPage} />}
                        </>
                    )}
                </div>
            </Model>
        </>
    )
}

export default Navbar
