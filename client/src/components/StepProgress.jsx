import React from 'react'
import { Check } from 'lucide-react'

const StepProgress = ({ progress }) => {
    return (
        <>
            {/* Simple thin progress bar */}
            <div className='relative w-full h-2 bg-gray-200 overflow-hidden rounded-full mb-2'>
                <div className='absolute top-0 left-0 h-full bg-emerald-500 transition-all duration-500 ease-out' style={{ width: `${progress}%` }}></div>
            </div>

            <div className='flex justify-between items-center'>
                <div className='text-xs font-semibold text-slate-500'>
                    {progress < 25
                        ? "Getting Started"
                        : progress < 50
                            ? "Making Progress"
                            : progress < 75
                                ? "Almost There"
                                : "Completed"}
                </div>

                <div className='flex items-center gap-2'>
                    {progress === 100 && (
                        <div className='w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center'>
                            <Check size={10} className='text-white' />
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default StepProgress
