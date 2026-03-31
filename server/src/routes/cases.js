/**
 * 案例路由
 */
const express = require('express');
const router = express.Router();
const caseController = require('../controllers/caseController');
const { authMiddleware } = require('../middleware/auth');

router.get('/', caseController.getCases);
router.get('/:id', caseController.getCase);
router.post('/', authMiddleware, caseController.createCase);
router.put('/:id', authMiddleware, caseController.updateCase);
router.delete('/:id', authMiddleware, caseController.deleteCase);

module.exports = router;
