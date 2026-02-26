const Resume = require('../models/resumeModel');
const Activity = require('../models/activityModel');

// Get overall analytics for the user
const getAnalytics = async (req, res) => {
    try {
        const userId = req.user._id;

        const totalResumes = await Resume.countDocuments({ userId });

        // Aggregate total views
        const viewStats = await Resume.aggregate([
            { $match: { userId: userId } },
            { $group: { _id: null, totalViews: { $sum: "$views" } } }
        ]);
        const totalViews = viewStats.length > 0 ? viewStats[0].totalViews : 0;

        // Aggregate templates used
        const templateStatsRaw = await Resume.aggregate([
            { $match: { userId: userId } },
            { $group: { _id: "$template.theme", count: { $sum: 1 } } }
        ]);

        const THEME_NAMES = {
            '01': 'Modern', '02': 'Professional', '03': 'Creative',
            'modern': 'Modern', 'professional': 'Professional', 'creative': 'Creative'
        };
        const templateStats = templateStatsRaw.map(stat => ({
            theme: THEME_NAMES[stat._id] || stat._id || 'Modern',
            count: stat.count
        }));

        return res.json({
            totalResumes,
            totalViews,
            templateStats
        });
    } catch (error) {
        return res.status(500).json({ message: "Failed to load analytics", error: error.message });
    }
};

// Get recent activities for the user
const getActivities = async (req, res) => {
    try {
        const activities = await Activity.find({ userId: req.user._id })
            .sort({ createdAt: -1 })
            .limit(10);

        return res.json(activities);
    } catch (error) {
        return res.status(500).json({ message: "Failed to load activities", error: error.message });
    }
};

module.exports = { getAnalytics, getActivities };
