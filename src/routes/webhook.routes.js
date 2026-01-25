
/**
 * Webhook Routes
 *  - Receives GitHub/GitLab PR events
 */
const router = require('express').Router();
const controller = require('../controllers/webhook.controller');

router.post('/chat', controller.handleChatBot);

module.exports = router;
