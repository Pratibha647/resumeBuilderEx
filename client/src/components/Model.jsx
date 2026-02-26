import React from 'react'
import { X } from 'lucide-react'

const Model = ({
    children, isOpen, onClose, title, hideHeader, showActionBtn, actionBtnIcon = null,
    actionBtnText, onActionClick = () => { },
}) => {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 flex items-center justify-center w-full h-full bg-slate-900/40 backdrop-blur-sm z-50">
            <div className="relative flex flex-col bg-white shadow-xl rounded-xl overflow-hidden max-w-[90vw] md:max-w-[450px] w-full border border-gray-100 p-6">
                {!hideHeader && (
                    <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-4">
                        <h3 className="text-lg font-bold text-slate-800">
                            {title}
                        </h3>
                        {showActionBtn && (
                            <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white font-semibold rounded-md hover:bg-emerald-600 transition-all text-sm" onClick={onActionClick}>
                                {actionBtnIcon}
                                {actionBtnText}
                            </button>
                        )}
                        <button type='button' className="text-gray-400 hover:text-gray-600 transition-colors" onClick={onClose}>
                            <X size={20} />
                        </button>
                    </div>
                )}

                {hideHeader && (
                    <button type='button' className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10" onClick={onClose}>
                        <X size={20} />
                    </button>
                )}

                <div className="flex-1 overflow-y-auto w-full"> {children} </div>
            </div>
        </div>
    )
}

export default Model
