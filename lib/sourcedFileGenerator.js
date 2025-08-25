import fs from 'fs';
import path from 'path';
import os from 'os';
import { loadAliases } from './config.js';
import { styledLog, styledText } from './styles.js';

export const configDirName = '.alias-handler';
const configDirPath = path.join(os.homedir(), configDirName);
const sourcedFileName = 'ah-shell-aliases.sh';
const sourcedFilePath = path.join(configDirPath, sourcedFileName);
const previousAliasesFile = path.join(configDirPath, 'previous-aliases.txt');
export const sourcedFileTildePath = `~/${configDirName}/${sourcedFileName}`;

const getGlobalAliases = (aliases) =>
  Object.entries(aliases).filter(
    ([, aliasData]) => aliasData.isGlobal === true
  );

/**
 * Generates a bash script file containing alias definitions for shell level aliases
 */
export function generateSourcedFile() {
  const aliases = loadAliases();
  if (!aliases || Object.keys(aliases).length === 0) {
    styledLog.warning('No aliases found.');
    return;
  }

  const globalAliases = getGlobalAliases(aliases);

  // Read previous aliases for cleanup
  let previousAliases = [];
  if (fs.existsSync(previousAliasesFile)) {
    try {
      const content = fs.readFileSync(previousAliasesFile, 'utf8').trim();
      previousAliases = content ? content.split('\n') : [];
    } catch {
      // Ignore errors reading previous aliases file
    }
  }

  if (globalAliases.length === 0) {
    styledLog.warning('No global aliases found.');
    removeSourceFile();
    // Clean up any remaining aliases from previous state
    if (previousAliases.length > 0) {
      const cleanupScript = previousAliases
        .map((alias) => `unalias ${alias} 2>/dev/null`)
        .join('\n');
      fs.writeFileSync(
        sourcedFilePath,
        `#!/bin/bash\n# Cleanup script\n${cleanupScript}\n`,
        'utf8'
      );
    }
    // Clear previous aliases file
    if (fs.existsSync(previousAliasesFile)) {
      fs.unlinkSync(previousAliasesFile);
    }
    return;
  }

  // Get list of current global alias names
  const currentAliasNames = globalAliases.map(([name]) => name);

  // Generate bash alias definitions
  const bashAliases = globalAliases.map(([name, aliasData]) => {
    // Escape single quotes in the command for bash
    const escapedCommand = aliasData.command.replace(/'/g, "'\"'\"'");
    return `alias ${name}='${escapedCommand}'`;
  });

  // Create cleanup section to unset aliases not in current list
  const cleanupCommands = previousAliases
    .filter((oldAlias) => !currentAliasNames.includes(oldAlias))
    .map((alias) => `unalias ${alias} 2>/dev/null`);

  const scriptContent = [
    '#!/bin/bash',
    '# Auto-generated list of global aliases exported from alias-handler',
    '# This file is automatically updated when aliases are added/edited/removed',
    '',
    '# Clean up removed aliases',
    ...cleanupCommands,
    cleanupCommands.length > 0 ? '' : '',
    ...bashAliases,
    '',
  ].join('\n');

  if (!fs.existsSync(configDirPath)) {
    fs.mkdirSync(configDirPath, { recursive: true });
  }

  // Write the script
  fs.writeFileSync(sourcedFilePath, scriptContent, 'utf8');

  // Save current aliases for next cleanup
  fs.writeFileSync(previousAliasesFile, currentAliasNames.join('\n'), 'utf8');
}

/**
 * Removes the sourced aliases file
 */
export function removeSourceFile() {
  if (fs.existsSync(sourcedFilePath)) {
    fs.unlinkSync(sourcedFilePath);
  }
}

const getShellScriptCopy = () => {
  const shell = process.env.SHELL || '';
  if (shell.includes('zsh')) {
    return '~/.zshrc configuration file';
  } else if (shell.includes('bash')) {
    return '~/.bashrc configuration file';
  } else {
    return "shell's configuration file (e.g., ~/.bashrc, ~/.zshrc, or similar)";
  }
};

/**
 * Shows instructions for sourcing the aliases file
 */
export function displayShellInstructions() {
  styledLog.title(
    'In order to have your aliases loaded automatically in all terminal sessions follow these steps:\n'
  );
  styledLog.standout(
    `1. Add the following line to your ${getShellScriptCopy()} ${styledText.warning('this only needs to be done once.')}`
  );
  styledLog.code(
    `   [ -f ${sourcedFileTildePath} ] && source ${sourcedFileTildePath}\n`
  );
  styledLog.standout('2. Reload your shell or in your terminal run:');
  styledLog.code(`   source ${sourcedFileTildePath}\n`);
  styledLog.standout(
    '3. Your shell level aliases will now be permanently available directly from the terminal'
  );
  styledLog.standout('   without needing to use the "ah run [alias]" command');
  const aliases = loadAliases();
  const globalAliases = getGlobalAliases(aliases);
  if (globalAliases.length > 0) {
    styledLog.standout(
      `   For example you can now just run: ${styledText.code(globalAliases[0][0])} instead of ${styledText.code(`ah run ${globalAliases[0][0]}`)}\n`
    );
  }

  styledLog.info(
    'Note: If you add or edit global aliases, you will need to re-run the command in step 2.'
  );
}

export const displayRemovalInstructions = () => {
  styledLog.standout(
    `If you are no longer planning to use alias-handler, remove the following line (if it exists) from your ${getShellScriptCopy()}`
  );
  styledLog.code(
    `   [ -f ${sourcedFileTildePath} ] && source ${sourcedFileTildePath}\n`
  );
  styledLog.standout('Reload your shell for changes to take effect');
};

export const displayNewGlobalAliasInstruction = (isAdding) => {
  styledLog.info(
    `To ${isAdding ? 'add' : 'remove'} this alias ${isAdding ? 'to' : 'from'} your current shell session, you just need to run:`
  );
  styledLog.code(`   source ${sourcedFileTildePath}`);
};
