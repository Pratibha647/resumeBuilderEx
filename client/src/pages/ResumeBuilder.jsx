import React, { useState, useEffect } from 'react';
import { Routes, Route, useParams } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import API_PATHS from '../utils/apiPaths';
import toast from 'react-hot-toast';
import EditResume from '../components/EditResume';
import ChooseTemplate from './ChooseTemplate';

const ResumeBuilder = () => {
    const { resumeId } = useParams();
    const [isLoading, setIsLoading] = useState(true);

    const [resumeData, setResumeData] = useState({
        title: "Professional Resume",
        thumbnailLink: "",
        profileInfo: {
            fullName: "",
            designation: "",
            summary: "",
        },
        template: {
            theme: "01",
            colorPalette: []
        },
        contactInfo: {
            email: "",
            phone: "",
            location: "",
            linkedin: "",
            github: "",
            website: "",
        },
        workExperience: [{
            company: "",
            role: "",
            startDate: "",
            endDate: "",
            description: "",
        }],
        education: [{
            degree: "",
            institution: "",
            startDate: "",
            endDate: "",
        }],
        skills: [{
            name: "",
            progress: 0,
        }],
        projects: [{
            title: "",
            description: "",
            github: "",
            liveDemo: "",
        }],
        certifications: [{
            title: "",
            issuer: "",
            year: "",
        }],
        languages: [{
            name: "",
            progress: 0,
        }],
        interests: [""],
    });

    const fetchResumeDetailsById = async () => {
        try {
            setIsLoading(true);
            const response = await axiosInstance.get(API_PATHS.RESUME.GET_BY_ID(resumeId));

            if (response.data && response.data.profileInfo) {
                const resumeInfo = response.data;

                setResumeData((prevState) => ({
                    ...prevState,
                    title: resumeInfo?.title || "Untitled",
                    template: resumeInfo?.template || prevState?.template,
                    profileInfo: resumeInfo?.profileInfo || prevState?.profileInfo,
                    contactInfo: resumeInfo?.contactInfo || prevState?.contactInfo,
                    workExperience: resumeInfo?.workExperience?.length ? resumeInfo.workExperience : prevState.workExperience,
                    education: resumeInfo?.education?.length ? resumeInfo.education : prevState.education,
                    skills: resumeInfo?.skills?.length ? resumeInfo.skills : prevState.skills,
                    projects: resumeInfo?.projects?.length ? resumeInfo.projects : prevState.projects,
                    certifications: resumeInfo?.certifications?.length ? resumeInfo.certifications : prevState.certifications,
                    languages: resumeInfo?.languages?.length ? resumeInfo.languages : prevState.languages,
                    interests: resumeInfo?.interests?.length ? resumeInfo.interests : prevState.interests,
                }));
            }
        } catch (error) {
            console.error("Error fetching resume:", error);
            toast.error("Failed to load resume data");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (resumeId) {
            fetchResumeDetailsById();
        }
    }, [resumeId]);

    // Render loading state if required
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center">
                    <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent flex rounded-full animate-spin mb-4"></div>
                    <p className="text-slate-600 font-medium">Loading Resume Editor...</p>
                </div>
            </div>
        );
    }

    return (
        <Routes>
            <Route index element={
                <EditResume
                    resumeData={resumeData}
                    setResumeData={setResumeData}
                    resumeId={resumeId}
                />
            } />
            <Route path="choose-template" element={
                <ChooseTemplate
                    resumeData={resumeData}
                    setResumeData={setResumeData}
                    resumeId={resumeId}
                />
            } />
        </Routes>
    );
};

export default ResumeBuilder;
