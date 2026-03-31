/**
 * 询价路由
 */
const express = require('express');
const router = express.Router();
const inquiryController = require('../controllers/inquiryController');
const { authMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, inquiryController.getInquiries);
router.post('/', inquiryController.createInquiry);
router.put('/:id', authMiddleware, inquiryController.updateInquiry);
router.delete('/:id', authMiddleware, inquiryController.deleteInquiry);

module.exports = router;
