import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axiosInstance from '../utils/axiosInstance'
import API_PATHS from '../utils/apiPaths'
import RenderResume from '../components/RenderResume'
import { Loader2, Download } from 'lucide-react'
import toast from 'react-hot-toast'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const SharedResume = () => {
    const { resumeId } = useParams()
    const navigate = useNavigate()
    const [resumeData, setResumeData] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isDownloading, setIsDownloading] = useState(false)
    const resumeRef = React.useRef(null)

    useEffect(() => {
        const fetchSharedResume = async () => {
            try {
                const response = await axiosInstance.get(API_PATHS.RESUME.SHARE(resumeId))
                setResumeData(response.data)
            } catch (error) {
                toast.error("Failed to load shared resume. It might not exist.")
            } finally {
                setIsLoading(false)
            }
        }
        fetchSharedResume()
    }, [resumeId])

    const downloadPDF = async () => {
        if (!resumeRef.current) return
        setIsDownloading(true)
        const toastId = toast.loading("Generating PDF…")

        const override = document.createElement("style")
        override.id = "__pdf_color_override__"
        override.textContent = `
      * {
        color: #000 !important;
        background-color: #fff !important;
        border-color: #000 !important;
      }
    `
        document.head.appendChild(override)

        try {
            const canvas = await html2canvas(resumeRef.current, {
                scale: 2,
                useCORS: true,
                backgroundColor: "#FFFFFF",
                logging: false,
                windowWidth: resumeRef.current.scrollWidth,
            })

            const imgData = canvas.toDataURL("image/png")
            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: "a4",
            })

            const imgWidth = 210
            const pageHeight = 295
            const imgHeight = (canvas.height * imgWidth) / canvas.width
            let heightLeft = imgHeight
            let position = 0

            pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
            heightLeft -= pageHeight

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight
                pdf.addPage()
                pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight)
                heightLeft -= pageHeight
            }

            pdf.save(`${resumeData.title || 'resume'}.pdf`)
            toast.success("PDF downloaded successfully!", { id: toastId })
        } catch (error) {
            toast.error("Generation failed", { id: toastId })
        } finally {
            document.getElementById("__pdf_color_override__")?.remove()
            setIsDownloading(false)
        }
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Loader2 className="animate-spin text-emerald-500" size={32} />
            </div>
        )
    }

    if (!resumeData) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
                <h2 className="text-xl font-bold text-slate-800 mb-2">Resume Not Found</h2>
                <button onClick={() => navigate('/')} className="px-4 py-2 bg-emerald-500 text-white rounded-md">Go Home</button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col items-center py-8">
            <div className="w-full max-w-[800px] flex justify-between items-center mb-6 px-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">{resumeData.title}</h1>
                    <p className="text-slate-500 text-sm">Shared Resume</p>
                </div>
                <button
                    onClick={downloadPDF}
                    disabled={isDownloading}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white font-semibold rounded-md hover:bg-emerald-600 transition-colors shadow-sm disabled:opacity-50"
                >
                    {isDownloading ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                    Download PDF
                </button>
            </div>

            <div className="bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200">
                <div ref={resumeRef} className="a4-wrapper" style={{ width: '800px', minHeight: '1131px' }}>
                    <RenderResume
                        templateId={resumeData.template?.theme || "modern"}
                        resumeData={resumeData}
                    />
                </div>
            </div>
        </div>
    )
}

export default SharedResume
