import fs from 'fs';
import path from 'path';
import { runDoctor } from './src/index.js';
import chalk from 'chalk';

const testDir = path.join(process.cwd(), 'test-env');

// Clean up previous test
if (fs.existsSync(testDir)) {
  fs.rmSync(testDir, { recursive: true, force: true });
}

// Create test environment
fs.mkdirSync(testDir);
fs.mkdirSync(path.join(testDir, '.claude'));

// Create fake CLAUDE.md with contradictions
const claudeContent = `
# Project Rules
- Always use 4 spaces for indentation.
- Wait, actually use tabs for indentation, never spaces.
- Node v10 is the target environment.
- Bloat: Here is a long list of my favorite colors: red, blue, green, yellow, purple...
- Do not use semicolons.
`;

const memoryContent = `
- We decided to use 2 spaces for indentation.
- We require semicolons at the end of every statement.
- Make sure to use Webpack for the build. (Actually we migrated to Vite a year ago).
`;

fs.writeFileSync(path.join(testDir, 'CLAUDE.md'), claudeContent);
fs.writeFileSync(path.join(testDir, 'MEMORY.md'), memoryContent);
fs.writeFileSync(path.join(testDir, '.claude', 'extra-rules.md'), '- Semicolons are optional.\n');

console.log(chalk.bold.blue('--- Running claude-md-doctor test ---\n'));

// Run doctor
// If OPENAI_API_KEY is not set, it will automatically fall back to mock
runDoctor(testDir).then(() => {
  console.log(chalk.bold.blue('\n--- Test complete ---'));
  
  // Cleanup
  fs.rmSync(testDir, { recursive: true, force: true });
}).catch(err => {
  console.error('Test failed:', err);
});
