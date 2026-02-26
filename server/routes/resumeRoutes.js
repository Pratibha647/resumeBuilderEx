const express = require('express');
const protect = require('../middlewares/authMiddleware');
const resumeRoutes = express.Router();
const { createResume, getUserResumes, getResumeById, updateResume, updateResumeTemplate, deleteResume, getSharedResume } = require('../controllers/resumeController');
const uploadResumeImages = require('../controllers/uploadImages');

// Public route must come before /:id to avoid conflict
resumeRoutes.get('/share/:id', getSharedResume);

resumeRoutes.post('/', protect, createResume);
resumeRoutes.get('/', protect, getUserResumes);
resumeRoutes.get('/:id', protect, getResumeById);
resumeRoutes.put('/:id/upload-images', protect, uploadResumeImages);
resumeRoutes.put('/:id/', protect, updateResume);
resumeRoutes.patch('/:id/template', protect, updateResumeTemplate);
resumeRoutes.delete('/:id', protect, deleteResume);

module.exports = resumeRoutes;
