import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

export async function runDoctor(dir) {
  console.log(chalk.cyan(`\nScanning directory: ${dir} ...\n`));

  const filesToRead = [
    'CLAUDE.md',
    'MEMORY.md'
  ];

  let contents = '';
  let filesFound = [];

  for (const file of filesToRead) {
    const fullPath = path.join(dir, file);
    if (fs.existsSync(fullPath)) {
      contents += `\n--- File: ${file} ---\n`;
      contents += fs.readFileSync(fullPath, 'utf8') + '\n';
      filesFound.push(file);
    }
  }

  const claudeDir = path.join(dir, '.claude');
  if (fs.existsSync(claudeDir) && fs.statSync(claudeDir).isDirectory()) {
    const claudeFiles = fs.readdirSync(claudeDir);
    for (const cFile of claudeFiles) {
      const fullPath = path.join(claudeDir, cFile);
      if (fs.statSync(fullPath).isFile() && cFile.endsWith('.md')) {
        contents += `\n--- File: .claude/${cFile} ---\n`;
        contents += fs.readFileSync(fullPath, 'utf8') + '\n';
        filesFound.push(`.claude/${cFile}`);
      }
    }
  }

  if (filesFound.length === 0) {
    console.log(chalk.yellow('No CLAUDE.md, MEMORY.md, or .claude/*.md files found. Nothing to analyze.'));
    return;
  }

  console.log(chalk.green(`Found ${filesFound.length} file(s): `) + filesFound.join(', '));
  console.log(chalk.cyan('Analyzing files for contradictions, dead rules, and bloat...\n'));

  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey || apiKey === 'mock_key' || process.env.MOCK_OPENAI === 'true') {
    // Mock analysis
    console.log(chalk.yellow('⚠️  No valid OPENAI_API_KEY found. Running in MOCK mode.\n'));
    console.log(chalk.magenta.bold('=== CLAUDE.md Health Report (MOCK) ===\n'));
    
    console.log(chalk.red.bold('🚨 Contradictions Detected:'));
    console.log(chalk.white('- In CLAUDE.md, rule #3 says "Always use spaces", but rule #8 says "Use tabs for indentation".'));
    console.log(chalk.white('- MEMORY.md suggests using TypeScript, but CLAUDE.md specifies vanilla JavaScript.\n'));
    
    console.log(chalk.yellow.bold('🧟 Dead Rules:'));
    console.log(chalk.white('- "Support for Node v12" (Node v12 is long deprecated, project uses v18+).'));
    console.log(chalk.white('- "Run webpack dev server on port 8080" (Project now uses Vite).\n'));
    
    console.log(chalk.blue.bold('🎈 Bloat Analysis:'));
    console.log(chalk.white('- CLAUDE.md contains 50 lines of outdated changelog. Consider moving to CHANGELOG.md.'));
    console.log(chalk.white('- MEMORY.md repeats the setup instructions found in README.md.\n'));
    
    console.log(chalk.green.bold('✨ Recommendations:'));
    console.log(chalk.white('1. Consolidate indentation rules.'));
    console.log(chalk.white('2. Update tech stack references to match current project state.'));
    console.log(chalk.white('3. Move historical logs to dedicated files.\n'));
    
    return;
  }

  try {
    const openai = new OpenAI({ apiKey });
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an expert AI agent configuration analyzer. 
Analyze the provided system instructions (CLAUDE.md, MEMORY.md, etc.).
Identify:
1. Contradictions (rules or statements that conflict with each other).
2. Dead Rules (rules that are clearly outdated, obsolete, or irrelevant).
3. Bloat (unnecessary verbosity, duplicated information, or non-instructional content).

Format your output in a clean, terminal-friendly way. Use bullet points. Keep it concise but detailed.
Do not use markdown formatting like ** or #, as this will be printed directly to a terminal, just use plain text with clear spacing.`
        },
        {
          role: 'user',
          content: `Here are the files:\n${contents}`
        }
      ]
    });

    const output = response.choices[0].message.content;
    
    console.log(chalk.magenta.bold('=== CLAUDE.md Health Report ===\n'));
    const lines = output.split('\n');
    for (const line of lines) {
      if (line.toLowerCase().includes('contradiction')) {
        console.log(chalk.red.bold(line));
      } else if (line.toLowerCase().includes('dead rule') || line.toLowerCase().includes('obsolete')) {
        console.log(chalk.yellow.bold(line));
      } else if (line.toLowerCase().includes('bloat')) {
        console.log(chalk.blue.bold(line));
      } else if (line.toLowerCase().includes('recommendation')) {
        console.log(chalk.green.bold(line));
      } else {
        console.log(chalk.white(line));
      }
    }
  } catch (err) {
    console.error(chalk.red(`Error during OpenAI API call: ${err.message}`));
  }
}
