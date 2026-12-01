// While Settings > Pages > Source is "Deploy from a branch", every push also
// makes GitHub publish the raw source by itself. Whichever finishes last is
// what guests see, so wait for that to finish before publishing the built site.
// With Source set to "GitHub Actions" there is nothing to wait for.
const { GITHUB_REPOSITORY, GITHUB_SHA, GITHUB_TOKEN } = process.env;
const APPEAR = Number(process.env.APPEAR_SECONDS || 45);
const LIMIT = Number(process.env.LIMIT_SECONDS || 600);
const EVERY = Number(process.env.EVERY_SECONDS || 5);
const url = `https://api.github.com/repos/${GITHUB_REPOSITORY}/actions/runs?head_sha=${GITHUB_SHA}&per_page=50`;
const headers = { accept: 'application/vnd.github+json', 'user-agent': 'pages-wait' };
if (GITHUB_TOKEN) headers.authorization = `Bearer ${GITHUB_TOKEN}`;

async function branchPublishes() {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const { workflow_runs: runs } = await res.json();
  return runs.filter((run) => run.path === 'dynamic/pages/pages-build-deployment');
}

const started = Date.now();
const elapsed = () => (Date.now() - started) / 1000;
for (;;) {
  try {
    const runs = await branchPublishes();
    if (runs.length && runs.every((run) => run.status === 'completed')) {
      console.log(`Branch publish finished after ${Math.round(elapsed())}s. Publishing the built site.`);
      break;
    }
    if (!runs.length && elapsed() >= APPEAR) {
      console.log('No branch publish for this commit. Publishing the built site.');
      break;
    }
    console.log(runs.length ? `Branch publish: ${runs.map((run) => run.status).join(', ')}` : 'Looking for a branch publish...');
  } catch (error) {
    console.log(`Could not check (${error.message}). Trying again.`);
  }
  if (elapsed() >= LIMIT) {
    console.log('::warning::Stopped waiting for the branch publish. Publishing the built site anyway.');
    break;
  }
  await new Promise((done) => setTimeout(done, EVERY * 1000));
}
