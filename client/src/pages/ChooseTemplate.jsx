import React, { useEffect, useState, useRef, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Palette, Loader2 } from 'lucide-react'
import { resumeTemplates } from '../utils/data'
import { DUMMY_RESUME_DATA } from '../utils/data'
import RenderResume from '../components/RenderResume'
import axiosInstance from '../utils/axiosInstance'
import API_PATHS from '../utils/apiPaths'
import toast from 'react-hot-toast'

// Template names and labels
const TEMPLATE_META = [
    { id: '01', name: 'Modern', tag: 'Popular', tagColor: 'bg-emerald-100 text-emerald-700' },
    { id: '02', name: 'Professional', tag: 'Classic', tagColor: 'bg-sky-100 text-sky-700' },
    { id: '03', name: 'Creative', tag: 'Bold', tagColor: 'bg-violet-100 text-violet-700' },
]

// useResizeObserver hook
const useResizeObserver = () => {
    const [width, setWidth] = useState(0)
    const ref = useCallback((node) => {
        if (!node) return
        const ro = new ResizeObserver((entries) => {
            setWidth(entries[0].contentRect.width)
        })
        ro.observe(node)
    }, [])
    return { width, ref }
}

const ChooseTemplate = ({ resumeData = null, setResumeData, resumeId }) => {
    const navigate = useNavigate()

    const [selectedTheme, setSelectedTheme] = useState(resumeData?.template?.theme || resumeTemplates[0]?.id || '')
    const [hoveredTheme, setHoveredTheme] = useState(null)
    const [isSaving, setIsSaving] = useState(false)

    const { width: previewWidth, ref: previewRef } = useResizeObserver()

    const previewedTheme = hoveredTheme || selectedTheme

    // Recursively remove Mongoose _id / __v fields from any object or array
    const deepClean = (val) => {
        if (Array.isArray(val)) return val.map(deepClean)
        if (val && typeof val === 'object') {
            const { _id, __v, ...rest } = val
            return Object.fromEntries(Object.entries(rest).map(([k, v]) => [k, deepClean(v)]))
        }
        return val
    }

    const handleApply = async () => {
        if (isSaving) return
        if (!resumeData) {
            toast.error('Resume data not loaded yet. Please wait.')
            return
        }
        try {
            setIsSaving(true)

            // Update the parent state directly and navigate back
            setResumeData(prev => ({
                ...prev,
                template: {
                    ...prev.template,
                    theme: selectedTheme
                }
            }));

            toast.success('Template applied successfully!')
            // Navigate relatively back to parent builder route (which renders EditResume)
            navigate(`../`)
        } catch (err) {
            console.error('Template update error:', err)
            toast.error('Failed to change template. Please try again.')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 flex flex-col">
            {/* ── Top Bar ── */}
            <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 sm:px-8 py-4 flex items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate(`/resume/${resumeId}`)}
                        className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors text-sm font-medium"
                    >
                        <ArrowLeft size={16} />
                        Back to Editor
                    </button>
                    <div className="hidden sm:block h-5 w-px bg-gray-300" />
                    <div className="hidden sm:flex items-center gap-2 text-slate-500 text-sm">
                        <Palette size={16} className="text-indigo-500" />
                        <span>Choose a template that fits your style</span>
                    </div>
                </div>

                <button
                    onClick={handleApply}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold rounded-xl hover:scale-105 transition-all shadow-md hover:shadow-indigo-200 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
                >
                    {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                    {isSaving ? 'Applying...' : 'Apply Template'}
                </button>
            </header>

            {/* ── Hero Title ── */}
            <div className="text-center py-10 px-4">
                <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight mb-2">
                    Templates we recommend for you
                </h1>
                <p className="text-slate-500 text-base font-medium">
                    You can always change your template later.
                </p>
            </div>

            {/* ── Main Content ── */}
            <div className="flex-1 flex flex-col lg:flex-row gap-8 max-w-[1400px] mx-auto w-full px-4 sm:px-8 pb-16">

                {/* ── Template Cards Grid ── */}
                <div className="lg:w-[55%] xl:w-[60%]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                        {resumeTemplates.map((template) => {
                            const meta = TEMPLATE_META.find(m => m.id === template.id) || {}
                            const isSelected = selectedTheme === template.id
                            return (
                                <div
                                    key={template.id}
                                    className={`group relative flex flex-col rounded-2xl overflow-hidden border-2 cursor-pointer transition-all duration-300
                      ${isSelected
                                            ? 'border-indigo-500 shadow-xl shadow-indigo-500/20 scale-[1.02]'
                                            : 'border-gray-200 hover:border-indigo-300 hover:shadow-lg hover:scale-[1.01]'
                                        }`}
                                    onClick={() => setSelectedTheme(template.id)}
                                    onMouseEnter={() => setHoveredTheme(template.id)}
                                    onMouseLeave={() => setHoveredTheme(null)}
                                >
                                    {/* Tag */}
                                    {meta.tag && (
                                        <div className="absolute top-3 left-3 z-10">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${meta.tagColor}`}>
                                                {meta.tag}
                                            </span>
                                        </div>
                                    )}

                                    {/* Selected badge */}
                                    {isSelected && (
                                        <div className="absolute top-3 right-3 z-10 w-7 h-7 bg-indigo-500 rounded-full flex items-center justify-center shadow-md">
                                            <Check size={14} className="text-white" />
                                        </div>
                                    )}

                                    {/* Preview image */}
                                    <div className="relative bg-gray-50 overflow-hidden" style={{ paddingBottom: '141%' }}>
                                        {template.thumbnailImg ? (
                                            <img
                                                src={template.thumbnailImg}
                                                alt={meta.name || `Template ${template.id}`}
                                                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm font-medium">
                                                No Preview
                                            </div>
                                        )}
                                        {/* Hover overlay */}
                                        <div className={`absolute inset-0 bg-indigo-900/10 transition-opacity duration-300 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                                    </div>

                                    {/* Footer */}
                                    <div className={`p-4 flex items-center justify-between transition-colors duration-200 ${isSelected ? 'bg-indigo-50' : 'bg-white group-hover:bg-indigo-50/50'}`}>
                                        <div>
                                            <p className="font-bold text-slate-800 text-sm">{meta.name}</p>
                                            <p className="text-xs text-slate-500 mt-0.5">Template {template.id}</p>
                                        </div>
                                        <button
                                            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all
                          ${isSelected
                                                    ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-300'
                                                    : 'bg-indigo-100 text-indigo-700 group-hover:bg-indigo-500 group-hover:text-white group-hover:shadow-sm'
                                                }`}
                                            onClick={(e) => { e.stopPropagation(); setSelectedTheme(template.id) }}
                                        >
                                            {isSelected ? 'Selected' : 'Choose'}
                                        </button>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* ── Live Preview Panel ── */}
                <div className="lg:w-[45%] xl:w-[40%] lg:sticky lg:top-24 lg:self-start">
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                        {/* Panel header */}
                        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-sm font-bold text-slate-700">Live Preview</span>
                            </div>
                            <span className="text-xs text-slate-500 font-medium">
                                {TEMPLATE_META.find(m => m.id === previewedTheme)?.name || 'Template'} style
                            </span>
                        </div>

                        {/* Preview area */}
                        <div className="p-4 bg-gray-50" ref={previewRef}>
                            <div className="bg-white rounded-lg overflow-hidden shadow-inner border border-gray-100" style={{ minHeight: 500 }}>
                                <RenderResume
                                    key={previewedTheme}
                                    templateId={previewedTheme}
                                    resumeData={resumeData || DUMMY_RESUME_DATA}
                                    containerWidth={previewWidth > 0 ? previewWidth - 32 : 400}
                                />
                            </div>
                        </div>

                        {/* Apply CTA */}
                        <div className="px-5 py-4 border-t border-gray-100 bg-white">
                            <button
                                onClick={handleApply}
                                disabled={isSaving}
                                className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-bold rounded-xl hover:opacity-90 transition-all shadow-md disabled:opacity-60 disabled:cursor-not-allowed text-sm"
                            >
                                {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                                {isSaving ? 'Applying...' : 'Apply Selected Template'}
                            </button>
                            <p className="text-center text-xs text-slate-400 mt-2">
                                You can always change this later from the editor.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChooseTemplate
