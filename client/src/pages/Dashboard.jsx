import React, { useEffect, useState, useCallback } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import { useNavigate } from 'react-router-dom'
import { Plus, UploadCloud, Search, SlidersHorizontal } from 'lucide-react'
import axiosInstance from '../utils/axiosInstance'
import { ResumeSummaryCard } from '../components/Cards'
import toast from 'react-hot-toast'
import API_PATHS from '../utils/apiPaths'
import CreateResumeForm from '../components/CreateResumeForm'
import Model from '../components/Model'
import { AnalyticsDashboard } from '../components/AnalyticsChart'

const Dashboard = () => {
  const navigate = useNavigate();
  const [openCreateModel, setOpenCreateModel] = useState(false);
  const [allResumes, setAllResumes] = useState([]);
  const [filteredResumes, setFilteredResumes] = useState([]);
  const [displayedResumes, setDisplayedResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resumeToDelete, setResumeToDelete] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Analytics & Activity state
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);

  // Filter/Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTemplate, setFilterTemplate] = useState('');
  const [filterCompletion, setFilterCompletion] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Calculate completion percentage for a resume
  const calculateCompletion = useCallback((resume) => {
    let completedFields = 0;
    let totalFields = 0;
    totalFields += 3; if (resume.profileInfo?.fullName) completedFields++; if (resume.profileInfo?.designation) completedFields++; if (resume.profileInfo?.summary) completedFields++;
    totalFields += 2; if (resume.contactInfo?.email) completedFields++; if (resume.contactInfo?.phone) completedFields++;
    resume.workExperience?.forEach(exp => { totalFields += 5; if (exp.company) completedFields++; if (exp.role) completedFields++; if (exp.startDate) completedFields++; if (exp.endDate) completedFields++; if (exp.description) completedFields++; });
    resume.education?.forEach(edu => { totalFields += 4; if (edu.degree) completedFields++; if (edu.institution) completedFields++; if (edu.startDate) completedFields++; if (edu.endDate) completedFields++; });
    resume.skills?.forEach(skill => { totalFields += 2; if (skill.name) completedFields++; if (skill.progress > 0) completedFields++; });
    resume.projects?.forEach(project => { totalFields += 4; if (project.title) completedFields++; if (project.description) completedFields++; if (project.github) completedFields++; if (project.liveDemo) completedFields++; });
    resume.certifications?.forEach(cert => { totalFields += 3; if (cert.title) completedFields++; if (cert.issuer) completedFields++; if (cert.year) completedFields++; });
    resume.languages?.forEach(lang => { totalFields += 2; if (lang.name) completedFields++; if (lang.progress > 0) completedFields++; });
    totalFields += (resume.interests?.length || 0); completedFields += (resume.interests?.filter(i => i?.trim() !== "")?.length || 0);
    return Math.round((completedFields / totalFields) * 100) || 0;
  }, []);

  const fetchDashboardData = useCallback(async () => {
    try {
      const [statsRes, actsRes] = await Promise.all([
        axiosInstance.get(API_PATHS.ANALYTICS.GET),
        axiosInstance.get(API_PATHS.ANALYTICS.ACTIVITY)
      ]);
      setStats(statsRes.data);
      setActivities(actsRes.data);
    } catch (e) {
      console.error(e);
    }
  }, []);

  const fetchResumes = useCallback(async () => {
    try {
      setLoading(true);

      // Fetch ALL resumes for this user, let frontend handle filtering/sorting
      const response = await axiosInstance.get(API_PATHS.RESUME.GET_ALL);

      let resumesWithCompletion = response.data.map((resume) => ({
        ...resume,
        completion: calculateCompletion(resume)
      }));

      setAllResumes(resumesWithCompletion);
    } catch (error) {
      console.error('Error fetching resumes: ', error);
      toast.error('Failed to load resumes');
    } finally {
      setLoading(false);
    }
  }, [calculateCompletion]);

  useEffect(() => {
    fetchDashboardData();
    fetchResumes();
  }, [fetchDashboardData, fetchResumes]);

  // Derive 'filteredResumes' from 'allResumes'
  useEffect(() => {
    let result = [...allResumes];

    // 1. Search Logic
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(r =>
        (r.title && r.title.toLowerCase().includes(lowerSearch)) ||
        (r.profileInfo?.fullName && r.profileInfo.fullName.toLowerCase().includes(lowerSearch))
      );
    }

    // 2. Template Logic (case-insensitive mapping)
    if (filterTemplate) {
      const lowerFilter = filterTemplate.toLowerCase();
      // the template mapping from backend legacy map logic: 'modern' -> '01', 'professional' -> '02', 'creative' -> '03'
      const legacyMap = { 'modern': '01', 'professional': '02', 'creative': '03' };

      const filterId = legacyMap[lowerFilter] || lowerFilter;
      const reverseMapName = Object.keys(legacyMap).find(k => legacyMap[k] === filterId) || '';

      result = result.filter(r => {
        const theme = r.template?.theme?.toLowerCase() || '';
        return theme === filterId || theme === reverseMapName;
      });
    }

    // 3. Completion Logic
    if (filterCompletion === 'high') {
      result = result.filter(r => r.completion > 70);
    }

    setFilteredResumes(result);
  }, [allResumes, searchTerm, filterTemplate, filterCompletion]);

  // Derive 'displayedResumes' from 'filteredResumes' by sorting
  useEffect(() => {
    let result = [...filteredResumes];

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'views':
        result.sort((a, b) => (b.views || 0) - (a.views || 0));
        break;
      default:
        break;
    }

    setDisplayedResumes(result);
  }, [filteredResumes, sortBy]);

  const handleDeleteResume = async () => {
    if (!resumeToDelete) return;
    try {
      await axiosInstance.delete(API_PATHS.RESUME.DELETE(resumeToDelete));
      toast.success("Resume Deleted Successfully");
      fetchResumes();
      fetchDashboardData();
    } catch (error) {
      console.error('Error deleting resume: ', error);
      toast.error('Failed to delete resume');
    } finally {
      setResumeToDelete(null);
      setShowDeleteConfirm(false);
    }
  };

  const handleDeleteClick = (id) => {
    setResumeToDelete(id);
    setShowDeleteConfirm(true);
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Top Section: Quick Actions */}
        <div className="flex flex-wrap gap-4 mb-10">
          <div
            onClick={() => setOpenCreateModel(true)}
            className="flex-shrink-0 w-56 h-28 flex items-center justify-start px-6 gap-4 border border-emerald-100 bg-emerald-50/50 rounded-2xl cursor-pointer hover:border-emerald-300 hover:bg-emerald-50 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Plus size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Create New</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Start from scratch</p>
            </div>
          </div>

          <div
            className="flex-shrink-0 w-56 h-28 flex items-center justify-start px-6 gap-4 border border-indigo-100 bg-indigo-50/50 rounded-2xl cursor-pointer hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-md transition-all group opacity-60"
          >
            <div className="w-12 h-12 bg-indigo-400 text-white rounded-full flex items-center justify-center shadow-sm">
              <UploadCloud size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">Upload PDF</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Coming soon</p>
            </div>
          </div>
        </div>

        {/* Analytics Section */}
        <AnalyticsDashboard stats={stats} activities={activities} />

        {/* Resumes Section Toolbar */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-xl font-black tracking-tight text-gradient-iq">Your Resumes</h2>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search resumes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none w-full md:w-64 transition-all"
              />
            </div>

            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2">
              <SlidersHorizontal size={14} className="text-slate-400" />
              <select
                value={filterTemplate}
                onChange={(e) => setFilterTemplate(e.target.value)}
                className="text-sm font-semibold text-slate-700 bg-transparent border-none outline-none cursor-pointer"
              >
                <option value="">All Templates</option>
                <option value="01">Modern</option>
                <option value="02">Professional</option>
                <option value="03">Creative</option>
              </select>
            </div>

            <select
              value={filterCompletion}
              onChange={(e) => setFilterCompletion(e.target.value)}
              className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-semibold text-slate-700 outline-none cursor-pointer hover:border-emerald-300 transition-colors"
            >
              <option value="">Any Completion</option>
              <option value="high">&gt; 70% Completed</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-slate-800 text-white rounded-lg text-sm font-bold outline-none cursor-pointer shadow-sm shadow-slate-800/20"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="views">Most Viewed</option>
            </select>
          </div>
        </div>

        {/* Resumes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            <div className="col-span-full flex justify-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-b-4 border-emerald-500 shadow-sm"></div>
            </div>
          ) : displayedResumes.length > 0 ? (
            displayedResumes.map((resume) => (
              <ResumeSummaryCard
                key={resume._id}
                imgUrl={resume.thumbnailLink}
                title={resume.title}
                createdAt={resume.createdAt}
                updatedAt={resume.updatedAt}
                views={resume.views}
                id={resume._id}
                onSelect={() => navigate(`/resume/${resume._id}`)}
                onDelete={() => handleDeleteClick(resume._id)}
                completion={resume.completion || 0}
              />
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white border border-dashed border-gray-300 rounded-2xl">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <Search className="text-gray-400" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-700">No resumes found</h3>
              <p className="text-sm font-medium text-slate-500 mt-1 max-w-sm text-center">Try adjusting your search criteria or create a new resume to get started.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Modal */}
      <Model
        isOpen={openCreateModel}
        onClose={() => setOpenCreateModel(false)}
        title="Create a Resume"
      >
        <div className="p-4 w-full sm:w-[400px]">
          <CreateResumeForm
            onSuccess={() => {
              setOpenCreateModel(false);
              fetchResumes();
              fetchDashboardData();
            }}
          />
        </div>
      </Model>

      {/* Delete Modal */}
      <Model
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Confirm Deletion"
        showActionBtn
        actionBtnText="Delete Forever"
        onActionClick={handleDeleteResume}
      >
        <div className="p-6">
          <p className="text-slate-600 font-medium">
            Are you sure you want to delete this resume? This action cannot be undone and all data will be lost.
          </p>
        </div>
      </Model>
    </DashboardLayout>
  );
};

export default Dashboard;
