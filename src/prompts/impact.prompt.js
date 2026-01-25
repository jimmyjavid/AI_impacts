
/**
 * Prompt Builder
 * --------------
 * Explicitly asks:
 * - What changed logically?
 * - What are side effects?
 * - Which modules/functions are impacted?
 */
module.exports = ({ changedCode, contextCode, callGraph, sonar }) => `
You are a senior code reviewer.

Changed Code:
${changedCode}

Context:
${contextCode}

Call Graph:
${JSON.stringify(callGraph, null, 2)}

SonarQube Signals:
${JSON.stringify(sonar, null, 2)}

Answer:
1. Changed functions
2. Logic summary
3. Risks & side effects
4. Dependency impact
`;
