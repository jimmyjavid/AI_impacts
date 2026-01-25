
/**
 * Analysis Orchestrator
 * --------------------
 * Pipeline:
 * 1. Fetch PR diff
 * 2. Run Difftastic
 * 3. Parse AST
 * 4. Build call graph
 * 5. Enrich with SonarQube
 * 6. Send to LLM
 */
const gitService = require('./git.service');
const diffService = require('./diff.service');
const astService = require('./ast.service');
const callGraphService = require('./callgraph.service');
const sonarService = require('./sonarqube.service');
const llmService = require('./llm.service');
const impactPrompt = require('../prompts/impact.prompt');

exports.analyzePullRequest = async (payload) => {
  const diff = await gitService.fetchPullRequestDiff(payload);
  const structuredDiff = await diffService.runDifftastic(diff);

  //const changedFunctions = astService.extractFunctions(diff);
  //const callGraph = callGraphService.buildCallGraph(changedFunctions);
  //const sonar = await sonarService.fetchImpactData();

  const prompt = impactPrompt({
   // changedCode: structuredDiff,
    contextCode: diff,
    callGraph,
    sonar
  });

  const llmResult = await llmService.analyzeWithLLM(prompt);

  return {
    changedFunctions,
    ...llmResult
  };
};
