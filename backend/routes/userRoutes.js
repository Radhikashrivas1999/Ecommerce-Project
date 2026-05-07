const express = require('express');
const router = express.Router();
const { authUser, registerUser, getUserProfile } = require('../controllers/userController');

router.post('/login', authUser);
router.post('/', registerUser);
router.get('/profile', getUserProfile);

module.exports = router;
