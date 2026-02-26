import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export const AnalyticsDashboard = ({ stats, activities }) => {
    if (!stats) return null;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-emerald-100 lg:col-span-2">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    Performance Overview
                </h3>
                <div className="flex gap-10 mb-8">
                    <div>
                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Total Resumes</p>
                        <p className="text-4xl font-black text-emerald-500">{stats.totalResumes}</p>
                    </div>
                    <div className="w-px bg-gray-100"></div>
                    <div>
                        <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider mb-1">Profile Views</p>
                        <p className="text-4xl font-black text-indigo-500">{stats.totalViews}</p>
                    </div>
                </div>
                <div className="h-56 mt-4">
                    {stats.templateStats?.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats.templateStats}>
                                <XAxis dataKey="theme" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Bar dataKey="count" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={50} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-full flex items-center justify-center text-slate-400 text-sm font-medium">No resume data yet.</div>
                    )}
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[400px]">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Activity Timeline
                </h3>
                <div className="flex-1 overflow-y-auto pr-3 -mr-3 space-y-4 custom-scrollbar">
                    {activities?.length > 0 ? activities.map(act => (
                        <div key={act._id} className="relative pl-4 border-l-2 border-indigo-100 pb-1 last:border-0 last:pb-0">
                            <div className="absolute w-2 h-2 bg-indigo-400 rounded-full -left-[5px] top-1"></div>
                            <p className="text-sm font-bold text-slate-700">{act.action.replace(/_/g, ' ')}</p>
                            <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{act.details}</p>
                            <p className="text-[10px] text-slate-400 mt-1.5 font-medium uppercase tracking-wider">{new Date(act.createdAt).toLocaleString()}</p>
                        </div>
                    )) : <p className="text-sm text-slate-500 h-full flex items-center justify-center font-medium">No recent activity.</p>}
                </div>
            </div>
        </div>
    )
}
