import React, { useState } from 'react';
import { Mail, MessageSquare, User, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const [isFailed, setIsFailed] = useState({ state: false, message: '' });

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }
        if (!formData.message.trim()) newErrors.message = "Message is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsFailed({ state: false, message: '' });

        if (validateForm()) {
            setIsSubmitting(true);

            try {
                const response = await fetch('http://localhost:4000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    setIsSuccess(true);
                    setFormData({ name: '', email: '', message: '' });

                    setTimeout(() => setIsSuccess(false), 5000);
                } else {
                    setIsFailed({ state: true, message: data.error || 'Failed to send message.' });
                }
            } catch (error) {
                console.error("Error submitting contact form:", error);
                setIsFailed({ state: true, message: 'Server error. Please try again later.' });
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <div className="pt-24 pb-32 min-h-screen bg-slate-50 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-200/40 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Get in Touch</h1>
                    <p className="text-lg text-slate-600 max-w-xl mx-auto">
                        Have questions about our resume builder? Need help with your account? We'd love to hear from you.
                    </p>
                </div>

                <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden max-w-2xl mx-auto">
                    <div className="p-8 sm:p-12">
                        {isSuccess ? (
                            <div className="text-center py-10 animate-in fade-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="text-emerald-500" size={40} />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-3">Message Sent!</h2>
                                <p className="text-slate-600">Thanks for reaching out. We'll get back to you as soon as possible.</p>
                                <button
                                    onClick={() => setIsSuccess(false)}
                                    className="mt-8 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium rounded-full transition-colors"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <User size={18} className="text-slate-400" />
                                        </div>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className={`block w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.name ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-200 focus:ring-emerald-500 focus:border-emerald-500'} rounded-2xl text-slate-900 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-opacity-20`}
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    {errors.name && <p className="mt-1.5 text-sm text-red-500">{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Mail size={18} className="text-slate-400" />
                                        </div>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className={`block w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.email ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-200 focus:ring-emerald-500 focus:border-emerald-500'} rounded-2xl text-slate-900 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-opacity-20`}
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    {errors.email && <p className="mt-1.5 text-sm text-red-500">{errors.email}</p>}
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                                    <div className="relative">
                                        <div className="absolute top-4 left-4 pointer-events-none">
                                            <MessageSquare size={18} className="text-slate-400" />
                                        </div>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows="4"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className={`block w-full pl-11 pr-4 py-3 bg-slate-50 border ${errors.message ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-200 focus:ring-emerald-500 focus:border-emerald-500'} rounded-2xl text-slate-900 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-opacity-20 resize-none`}
                                            placeholder="How can we help you?"
                                        ></textarea>
                                    </div>
                                    {errors.message && <p className="mt-1.5 text-sm text-red-500">{errors.message}</p>}
                                </div>

                                {isFailed.state && (
                                    <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                                        {isFailed.message}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 bg-[#25ce68] hover:bg-[#1dbf5b] text-white font-medium text-lg rounded-full flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#25ce68]/30 hover:shadow-[#25ce68]/50 disabled:opacity-70 disabled:cursor-not-allowed group"
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                    <Send size={18} className={`${isSubmitting ? 'animate-pulse' : 'group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform'}`} />
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
