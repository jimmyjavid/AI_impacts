
# PR Impact Analyzer

## What this does
- Receives GitHub/GitLab PR webhooks
- Fetches raw PR diff via REST API
- Runs Difftastic for syntax-aware diffing
- Parses AST using Babel
- Builds caller/callee graph
- Enriches with SonarQube data
- Uses LLMs to analyze logic, risks, and dependency impact

## Architecture
- server.js → bootstrap only
- routes → HTTP routing
- controllers → request orchestration
- services → isolated responsibilities (Git, Diff, AST, LLM, Sonar)
- prompts → LLM prompt engineering




## LLMs
- OpenAI GPT-4.1 / GPT-5 family
- Claude
- Gemini
- HuggingFace models

## Side-effect Detection
- AST call graph + SonarQube hotspots
- Explicit LLM prompt: "Which modules/functions are likely affected?"
