const express = require('express');
const infoController = require('../controllers/infoController');
const downloadController = require('../controllers/downloadController');

const router = express.Router();

router.post('/info', infoController.getInfo);
router.post('/download', downloadController.download);

module.exports = router;
