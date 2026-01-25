/**
 * LLM Service
 * -----------
 * - Sends structured prompt to OpenAI / Claude / Gemini / HuggingFace
 */
// (no axios import anymore; kept placeholder implementation)
exports.analyzeWithLLM = async (prompt) => {
  // Abstracted: plug OpenAI / Claude / Gemini here
  return {
    logicSummary: 'LLM generated summary',
    risks: ['Potential regression in shared utility'],
    dependencyImpact: ['auth.service.js']
  };
};
