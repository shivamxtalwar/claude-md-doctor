#!/usr/bin/env node

import { program } from 'commander';
import { runDoctor } from '../src/index.js';

program
  .name('claude-md-doctor')
  .description('A CLI tool to analyze CLAUDE.md files for contradictions, dead rules, and bloat.')
  .version('1.0.0')
  .option('-d, --dir <directory>', 'Directory to scan', process.cwd())
  .action(async (options) => {
    await runDoctor(options.dir);
  });

program.parse(process.argv);
