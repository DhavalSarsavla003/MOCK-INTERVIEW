const express = require('express');
const router = express.Router();

const {AdminRegister,loginPage} = require('../controllers/auth/admingRegister');


router.post('/register',AdminRegister);
router.post('/login',loginPage);

module.exports = router;