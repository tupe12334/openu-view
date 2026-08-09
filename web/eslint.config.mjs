import recommendedIncremental from 'eslint-config-agent/recommended-incremental'
import globals from 'globals'

// The web app is a set of classic (non-module) browser scripts loaded via
// <script> tags in index.html, so top-level declarations in one file are
// globals in the others. Declare those shared identifiers so no-undef does
// not flag cross-file usage.
const sharedScriptGlobals = {
  // cache.js
  repoOwner: 'readonly',
  repoName: 'readonly',
  db: 'readonly',
  fileStructureCache: 'writable',
  expandedState: 'readonly',
  cacheTimestamp: 'readonly',
  now: 'readonly',
  clearCacheForPath: 'readonly',
  // fileStructure.js
  fetchFileStructure: 'readonly',
  renderTree: 'readonly',
  displayErrorMessage: 'readonly',
  renderDirectory: 'readonly',
  renderFile: 'readonly',
  renderKnowledgeInputs: 'readonly',
  // knowledge.js
  saveKnowledgeInput: 'readonly',
  saveExpandedState: 'readonly',
  // main.js
  openHtmlFileInIframe: 'readonly',
  fetchAndDisplayInstructionFile: 'readonly',
  fetchHtmlFileContent: 'readonly',
}

export default [
  ...recommendedIncremental,
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: {
        ...globals.browser,
        ...sharedScriptGlobals,
      },
    },
  },
]
