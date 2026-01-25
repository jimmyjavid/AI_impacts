
/**
 * Controller Layer
 * ----------------
 * - Validates webhook payload
 * - Orchestrates analysis pipeline
 */
// const analysisService = require('../services/analysis.service');


// exports.handlePullRequest = async (req, res) => {
//   try {
//     const result = await analysisService.analyzePullRequest(req.body);
//     res.json(result);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };


const chatService = require('../services/chatBot');
exports.handleChatBot= async (req, res) => {
  try {
    const result = await chatService.getChatResponse(req.body);
    // res.json(result);
    console.log(result);
    res.status(200).send(result);
    res.body = result;
    
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};