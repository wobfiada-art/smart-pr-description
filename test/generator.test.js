const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
  generateSmartDescription,
  parseCommitType,
  categorizeFile,
  stripConventionalPrefix,
} = require('../src/generator');

describe('parseCommitType', () => {
  it('parses conventional commit', () => {
    const result = parseCommitType('feat(auth): add login');
    assert.equal(result.type, 'feat');
    assert.equal(result.scope, 'auth');
  });

  it('handles non-conventional commit', () => {
    const result = parseCommitType('update readme');
    assert.equal(result.type, 'other');
  });
});

describe('categorizeFile', () => {
  it('categorizes source files', () => {
    assert.equal(categorizeFile('src/index.ts'), 'Source Code');
  });

  it('categorizes test files', () => {
    assert.equal(categorizeFile('src/app.test.js'), 'Tests');
  });
});

describe('generateSmartDescription', () => {
  const pr = { title: 'Add user authentication' };
  const commits = [
    { sha: 'abc1234567890', message: 'feat(auth): add OAuth login' },
    { sha: 'def1234567890', message: 'fix(auth): handle token expiry' },
    { sha: 'ghi1234567890', message: 'docs: update README' },
  ];
  const files = [
    { filename: 'src/auth.ts', status: 'modified', additions: 50, deletions: 10, changes: 60 },
    { filename: 'src/auth.test.ts', status: 'added', additions: 30, deletions: 0, changes: 30 },
    { filename: 'README.md', status: 'modified', additions: 5, deletions: 2, changes: 7 },
  ];

  it('generates detailed English description', () => {
    const desc = generateSmartDescription({ pr, commits, files, template: 'detailed', language: 'en', footer: '' });
    assert.match(desc, /## Summary/);
    assert.match(desc, /OAuth login/);
    assert.match(desc, /src\/auth\.ts/);
  });

  it('generates Chinese description', () => {
    const desc = generateSmartDescription({ pr, commits, files, template: 'detailed', language: 'zh', footer: '' });
    assert.match(desc, /## 概要/);
    assert.match(desc, /提交/);
  });

  it('generates concise template', () => {
    const desc = generateSmartDescription({ pr, commits, files, template: 'concise', language: 'en', footer: '' });
    assert.match(desc, /## Summary/);
    assert.doesNotMatch(desc, /## Files Changed/);
  });
});

describe('stripConventionalPrefix', () => {
  it('strips prefix', () => {
    assert.equal(stripConventionalPrefix('feat: add feature'), 'add feature');
  });
});
