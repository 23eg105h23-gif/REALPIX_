const detectionService = require('../services/aiDetection');
const db = require('../database/db');
const path = require('path');
const fs = require('fs');

exports.detectImage = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image file uploaded' });
    }

    const userId = req.user.id;
    const filePath = req.file.path;
    const fileName = req.file.filename;

    try {
        const analysis = await detectionService.analyzeImage(filePath);

        // Store in database
        const stmt = db.prepare(`
      INSERT INTO scans (user_id, image_name, result, confidence, details)
      VALUES (?, ?, ?, ?, ?)
    `);
        const info = stmt.run(userId, fileName, analysis.result, analysis.confidence, analysis.details);

        res.json({
            scanId: info.lastInsertRowid,
            ...analysis,
            imageUrl: `/uploads/${fileName}`
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Image analysis failed' });
    }
};

exports.getHistory = (req, res) => {
    const userId = req.user.id;
    try {
        const scans = db.prepare('SELECT * FROM scans WHERE user_id = ? ORDER BY created_at DESC').all(userId);
        res.json(scans);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch history' });
    }
};
