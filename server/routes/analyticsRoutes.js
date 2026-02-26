const express = require('express');
const protect = require('../middlewares/authMiddleware');
const { getAnalytics, getActivities } = require('../controllers/analyticsController');

const analyticsRoutes = express.Router();

analyticsRoutes.get('/', protect, getAnalytics);
analyticsRoutes.get('/activities', protect, getActivities);

module.exports = analyticsRoutes;
