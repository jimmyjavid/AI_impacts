/**
 * Git Service
 * -----------
 * - Fetches raw PR diff from GitHub/GitLab REST APIs
 */
const fetch = require('node-fetch');
// const config = require('../config');

// exports.fetchPullRequestDiff = async ({ provider, repo, targetBranch, compareBranch, token }) => {
//   const url =
//     provider === 'github'
//       ? `https://api.github.com/repos/${repo}/compare/${targetBranch}...${compareBranch}`
//       : `https://gitlab.com/api/v4/projects/${encodeURIComponent(repo)}/repository/compare?from=${targetBranch}&to=${compareBranch}`;

//   const res = await fetch(url, {
//     headers: {
//       Authorization: `Bearer ${token}`,
//       Accept: 'application/vnd.github.v3.diff'
//     }
//   });

//   if (provider === 'github') {
//     return await res.text();
//   } else {
//     const data = await res.json();
//     return data.diffs.map(d => d.diff).join('\n');
//   }
// };


const provider = 'github';
const repo = 'jimmyjavid/jUnitExample';
const targetBranch = 'master';
const compareBranch = 'Javed';


// Display a masked token for debugging (avoid printing full secret to stdout)
if (!token) {
  console.warn('GITHUB_TOKEN is not set. API calls will fail without it.');
} else {
  console.log('GITHUB_TOKEN (masked):', `${token.slice(0,6)}...${token.slice(-4)}`);
}

exports.fetchPullRequestDiff = async () => {
  //{ provider, repo, targetBranch, compareBranch, token }
  console.log("Fetching PR diff with:", { provider, repo, targetBranch, compareBranch });

  const url =
    provider === 'github'
      ? `https://api.github.com/repos/${repo}/compare/${targetBranch}...${compareBranch}`
      : `https://gitlab.com/api/v4/projects/${encodeURIComponent(repo)}/repository/compare?from=${targetBranch}&to=${compareBranch}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github.v3.diff'
    }
  });

// console.log('Fetch response status:', res.status);
//       console.log('Fetch response status:', await res.text());

  if (provider === 'github') {
    return await res.text();
  } else {
    const data = await res.json();
    return data.diffs.map(d => d.diff).join('\n');
  }


};

// If this file is executed directly, run a demo fetch using env-configured values
if (require.main === module) {
  (async () => {
    console.log('\nRunning fetchPullRequestDiff as a script using .env values...');
    try {
      const diff = await exports.fetchPullRequestDiff();
      if (typeof diff === 'string') {
        console.log('Received diff length:', diff.length);
        console.log('Diff preview (first 1000 chars):\n', diff.substring(0, 1000));
      } else {
        console.log('Received diff (non-string):', JSON.stringify(diff).slice(0, 1000));
      }
    } catch (err) {
      console.error('Error fetching PR diff:', err && err.message ? err.message : err);
      process.exit(1);
    }
  })();
}
