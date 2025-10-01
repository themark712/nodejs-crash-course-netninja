// code routes
const express = require('express');
const codeController = require('../controllers/codeController')
const router = express.Router();

router.get('/', codeController.code_all);
router.post('/', codeController.code_create_post);
router.get('/create',codeController.code_create_get);
router.get('/:id', codeController.code_details);
router.delete('/:id',codeController.code_delete);
router.post('/:search',codeController.code_search);

module.exports = router;