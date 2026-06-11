const core = require('@actions/core');
const github = require('@actions/github');
const { generateSmartDescription, generateAiDescription } = require('./generator');

async function run() {
  const token = core.getInput('github-token', { required: false }) || process.env.GITHUB_TOKEN;
  if (!token) {
    core.setFailed('GITHUB_TOKEN is required. It is usually provided automatically in workflows.');
    return;
  }

  const mode = core.getInput('mode') || 'smart';
  const overwrite = core.getInput('overwrite') === 'true';
  const template = core.getInput('template') || 'detailed';
  const language = core.getInput('language') || 'en';
  const openaiModel = core.getInput('openai-model') || 'gpt-4o-mini';
  const maxCommits = parseInt(core.getInput('max-commits') || '20', 10);
  const footer = core.getInput('footer') || '';
  const openaiKey = process.env.OPENAI_API_KEY || '';

  const octokit = github.getOctokit(token);
  const context = github.context;

  if (!context.payload.pull_request) {
    core.setFailed('This action must run in a pull_request event context.');
    return;
  }

  const { owner, repo } = context.repo;
  const prNumber = context.payload.pull_request.number;
  const pr = context.payload.pull_request;

  core.info(`Processing PR #${prNumber}: ${pr.title}`);

  if (pr.body && pr.body.trim() && !overwrite) {
    core.info('PR already has a description. Skipping (set overwrite: true to replace).');
    core.setOutput('description', pr.body);
    core.setOutput('mode-used', 'skipped');
    core.setOutput('files-changed', '0');
    return;
  }

  const { data: commits } = await octokit.rest.pulls.listCommits({
    owner,
    repo,
    pull_number: prNumber,
    per_page: maxCommits,
  });

  const { data: files } = await octokit.rest.pulls.listFiles({
    owner,
    repo,
    pull_number: prNumber,
    per_page: 100,
  });

  let description;
  let modeUsed = mode;

  if (mode === 'ai' && openaiKey) {
    core.info(`Generating AI description with model: ${openaiModel}`);
    try {
      description = await generateAiDescription({
        pr,
        commits,
        files,
        language,
        model: openaiModel,
        apiKey: openaiKey,
      });
    } catch (err) {
      core.warning(`AI mode failed: ${err.message}. Falling back to smart mode.`);
      modeUsed = 'smart';
      description = generateSmartDescription({ pr, commits, files, template, language, footer });
    }
  } else {
    if (mode === 'ai' && !openaiKey) {
      core.warning('AI mode requested but OPENAI_API_KEY not set. Using free smart mode.');
      modeUsed = 'smart';
    }
    core.info(`Generating smart description (template: ${template}, language: ${language})`);
    description = generateSmartDescription({ pr, commits, files, template, language, footer });
  }

  await octokit.rest.pulls.update({
    owner,
    repo,
    pull_number: prNumber,
    body: description,
  });

  core.info('PR description updated successfully.');
  core.setOutput('description', description);
  core.setOutput('mode-used', modeUsed);
  core.setOutput('files-changed', String(files.length));
}

run().catch((err) => {
  core.setFailed(err.message);
});
