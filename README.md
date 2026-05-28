# 🩺 claude-md-doctor

A CLI tool that acts as a health check for your AI agent configuration files (`CLAUDE.md`, `MEMORY.md`, and `.claude/` directory).

As projects evolve, your AI assistant's context files can become bloated with outdated rules, conflicting instructions, and irrelevant context. **claude-md-doctor** scans your project's AI context files and uses an LLM to identify:
- 🚨 **Contradictions** (e.g., "Use tabs" vs "Use spaces")
- 🧟 **Dead Rules** (e.g., instructions for old architectures or deprecated tools)
- 🎈 **Bloat** (e.g., unnecessary verbosity, massive change logs that belong elsewhere)

Keep your AI agent running fast and accurately with a clean bill of health!

## Installation

```bash
# Clone the repository
git clone https://github.com/your-username/claude-md-doctor.git
cd claude-md-doctor

# Install dependencies
npm install

# Make it globally accessible (optional)
npm link
```

## Setup

Create a `.env` file in your project root or set the environment variable:

```bash
OPENAI_API_KEY=sk-your-api-key
```

*Note: If no API key is provided, the tool will gracefully run in "Mock Mode" for testing purposes.*

## Usage

Simply run the doctor in your project directory:

```bash
npx claude-md-doctor
```

Or specify a particular directory:

```bash
npx claude-md-doctor -d /path/to/project
```

## Example Output

<img width="600" alt="Mock Screenshot of claude-md-doctor terminal output" src="https://via.placeholder.com/600x400/1e1e1e/ffffff?text=Terminal%20Output:%0A%0AFound%203%20file(s):%20CLAUDE.md,%20MEMORY.md,%20.claude/rules.md%0AAnalyzing%20files%20for%20contradictions,%20dead%20rules,%20and%20bloat...%0A%0A%3D%3D%3D%20CLAUDE.md%20Health%20Report%20%3D%3D%3D%0A%0A%F0%9F%9A%A8%20Contradictions%20Detected:%0A-%20CLAUDE.md%20requires%204%20spaces,%20but%20MEMORY.md%20requests%20tabs.%0A%0A%F0%9F%A7%9F%20Dead%20Rules:%0A-%20Node%20v10%20target%20environment%20(Outdated).%0A%0A%F0%9F%8E%88%20Bloat%20Analysis:%0A-%20CLAUDE.md%20contains%20an%20excessively%20long%20list%20of%20favorite%20colors.">

## Development

Run tests to ensure everything works correctly:

```bash
npm test
```

## License

ISC
