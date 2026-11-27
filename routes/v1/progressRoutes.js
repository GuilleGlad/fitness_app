const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const authenticateMiddleware = require('../../middlewares/authMiddleware');
const authorizeMiddleware = require('../../middlewares/roleMiddleware');
const { createImageUpload } = require('../../middlewares/uploadMiddleware');
const {addProgress, listProgress, getProgress, getProfile, getProfileById, getTrainerById} = require('../../controllers/progressController');

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const upload = createImageUpload({ destination: uploadDir, prefix: 'progress' });

//PLANS - /progress
router.post('/add', authenticateMiddleware, authorizeMiddleware('client'), upload.fields([
    { name: 'photo_front', maxCount: 1 },
    { name: 'photo_back', maxCount: 1 }
]), addProgress);
router.get('/list', authenticateMiddleware, authorizeMiddleware('client', 'trainer'), listProgress);
router.get('/get/:clientId', authenticateMiddleware, authorizeMiddleware('trainer', 'admin', 'client'), getProgress);
router.get('/get-profile',authenticateMiddleware, authorizeMiddleware('client'), getProfile);
router.get('/get-profile-by-id/:clientId',authenticateMiddleware, authorizeMiddleware('trainer','admin'), getProfileById);
router.get('/get-trainer-by-id/:trainerId',authenticateMiddleware, authorizeMiddleware('trainer','admin'), getTrainerById);
module.exports = router;




