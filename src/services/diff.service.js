const { execc } = require("child_process");
const fs = require("fs");
const path = require("path");
/**
 * Diff Service
 * ------------
 * - Runs Difftastic to produce structural diff
 * - Difftastic understands syntax-aware changes
 */
 const { exec } = require('../utils/exec');

exports.runDifftastic = async (diffText) => {
  // NOTE:
  // In real implementation:
  // - write diffText to temp file
  // - run `difft --display side-by-side fileA fileB`
  // return exec('difft --version'); // placeholder
  

  const tempFile = path.join(__dirname, "pr.diff");
  fs.writeFileSync(tempFile, diffText);

  return new Promise((resolve, reject) => {
    exec(`difft --json ${tempFile}`, (err, stdout) => {
      if (err) return reject(err);
      resolve(JSON.parse(stdout));
    });
  });
};
