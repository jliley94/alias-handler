# Alias Handler

[![npm version](https://img.shields.io/npm/v/alias-handler)](https://www.npmjs.com/package/alias-handler)

A smart CLI alias manager that helps you create, organize, and run custom command aliases with ease. Perfect for developers who want to streamline their workflow and boost productivity.

## Features

- 🚀 **Quick alias creation** - Add aliases interactively or via command line
- 📝 **Template support** - Use `{0}`, `{1}`, etc. for dynamic arguments
- 🌐 **Global aliases** - Run aliases directly in your shell without `ah run`
- 💾 **Persistent storage** - Aliases are saved locally and persist across sessions
- 🔍 **Easy management** - List, run, edit, and organize your aliases effortlessly
- ⚡ **Short commands** - Use `ah` instead of `alias-handler` for speed

## Installation

**Requirements:**

- Node.js 20.x or higher

**Install globally:**

```bash
npm install -g alias-handler
```

Once installed, you can use either command:

- `alias-handler` - Full command name
- `ah` - Short alias for convenience

## Usage

### Adding a New Alias

**Interactive mode (recommended):**

```bash
# Long form
alias-handler add

# Short form
ah add
```

**Command line mode:**

```bash
# Add a simple alias
ah add myalias "echo 'Hello World'"

# Add an alias with arguments
ah add greet "echo 'Hello {0}!'"

# Add a global alias (runs directly in shell)
ah add gp "git push" --global
```

### Global vs Regular Aliases

**Regular aliases** require the `ah run` command:

```bash
ah add deploy "git push origin main"
ah run deploy  # Executes the alias
```

**Global aliases** can be run directly in your shell:

```bash
ah add gp "git push" --global
gp  # Runs directly without 'ah run'
```

### Editing Aliases

Edit existing aliases interactively or with specific options:

```bash
# Interactive editing
ah edit myalias

# Change alias name
ah edit myalias --alias newname

# Change command
ah edit myalias --command "new command here"

# Make alias global
ah edit myalias --global

# Make alias non-global
ah edit myalias --non-global
```

### Removing Aliases

Remove individual aliases or all at once:

```bash
# Remove a specific alias
ah remove myalias

# Remove all aliases
ah remove --all
```

### Using Templates

Templates allow you to create dynamic aliases with placeholders:

```bash
# Create a template alias
ah add deploy "git push origin {0} && echo 'Deployed to {0}'"

# Use the template
ah run deploy main
# Executes: git push origin main && echo 'Deployed to main'
```

### Listing Your Aliases

View all your saved aliases:

```bash
# List all aliases
ah list

# List only global aliases
ah list --global

# List only non-global aliases
ah list --non-global

# View raw JSON file
ah list --json
```

### Running an Alias

Execute a saved alias:

```bash
# Run a simple alias
ah run myalias

# Run a template alias with arguments
ah run greet "GitHub Copilot"
```

### Setting Up Global Aliases

To use global aliases directly in your shell, you need to set up shell integration:

```bash
# Show setup instructions
ah source

# Auto-generate the shell file
ah source --generate
```

Follow the instructions to add the source line to your shell configuration file (`.bashrc`, `.zshrc`, etc.).

<!-- TODO: add sections for remove and edit usage -->

## Examples

Here are some practical examples to get you started:

<!-- TODO: Make your own, more specific examples  -->

```bash
# Quick git shortcuts (global aliases)
ah add gp "git push" --global
ah add gci "git commit -m '{0}'" --global
ah add gco "git checkout {0} main" --global

# Development shortcuts (regular aliases)
ah add serve "python -m http.server {0}"
ah add build "npm run build && echo 'Build complete!'"

# System utilities (global aliases)
ah add ll "ls -la" --global
ah add myip "curl ifconfig.me" --global
```

## Available Commands

- `add [name] [command...]` - Add a new alias
  - `-g, --global` - Make alias available directly in shell
- `edit <alias>` - Edit an existing alias
  - `-a, --alias [newName]` - Change the alias name
  - `-c, --command [newCommand]` - Change the alias command
  - `-g, --global` - Make alias global
  - `-n, --non-global` - Make alias non-global
- `list` - List all aliases
  - `--json` - View unformatted JSON file
  - `-g, --global` - Show only global aliases
  - `-n, --non-global` - Show only non-global aliases
- `remove [alias]` - Remove an alias
  - `--all` - Remove all aliases
- `run <alias> [options]` - Run a saved alias
- `source` - Manage global alias shell integration
  - `--generate` - Generate shell aliases file
  - `--help` - Show setup instructions

### Global Options

- `-V, --version` - Output the version number
- `-h, --help` - Display help for command

## Planned features

- Make optional variables for templates
- Project level aliases
- Fuzzy search (fuse.js)
- Better command chaining
- Export / import configs
