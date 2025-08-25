#!/usr/bin/env node
import { Command } from 'commander';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import addAlias from '../lib/addAlias.js';
import listAliases from '../lib/listAliases.js';
import runAlias from '../lib/runAlias.js';
import removeAlias from '../lib/removeAlias.js';
import editAlias from '../lib/editAlias.js';
import {
  generateSourcedFile,
  displayShellInstructions,
} from '../lib/sourcedFileGenerator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const packageJson = JSON.parse(
  readFileSync(join(__dirname, '../package.json'), 'utf8')
);

const program = new Command();

program
  .name('alias-handler')
  .description('Smart CLI alias manager')
  .version(packageJson.version)
  .enablePositionalOptions();

program
  .command('add [alias] [command...]')
  .description('Add a new alias')
  .option(
    '-g, --global',
    'Set as global alias? So it can be run directly in shell.'
  )
  .action((alias, command, options) => {
    const commandString = command.length ? command.join(' ').trim() : undefined;
    addAlias(alias, commandString, options.global);
  });

program // fix options
  .command('edit <alias> [option]')
  .description('Edit an existing alias')
  .option('-a, --alias [newAlias]', 'Change the alias name')
  .option('-c, --command [newCommand]', 'Change the alias command')
  .option(
    '-g, --global',
    'Set as global alias? So it can be run directly in shell.'
  )
  .option('-n, --non-global', 'Set as non-global alias.')
  .action((alias, options) => {
    editAlias(alias, options);
  });

program
  .command('list')
  .description('List all aliases')
  .option('--json', 'Display unformatted JSON file')
  .option('-g, --global', 'Display only global aliases')
  .option('-n, --non-global', 'Display only non-global aliases')
  .action((options) => {
    listAliases(options.json, options.global, options.nonGlobal);
  });

program
  .command('remove [alias]')
  .description(
    'Remove an existing alias by name or all aliases with --all flag'
  )
  .option('--all', 'Remove all aliases')
  .action((alias, option) => {
    removeAlias(alias, option.all);
  });

program
  .command('run <alias>')
  .description('Run a saved alias')
  .allowUnknownOption(true)
  .passThroughOptions()
  .action((alias, options, command) => {
    const extraArgs = command.args.slice(1);
    runAlias(alias, extraArgs);
  });

program
  .command('source')
  .description('Generate and refresh sourced file of global aliases')
  .option('--generate', 'Generates the sourced file of aliases')
  .option('--help', 'Show setup instructions for enabling global aliases')
  .action((options) => {
    if (options.generate) {
      generateSourcedFile();
    } else {
      displayShellInstructions();
    }
  });

program.parse(process.argv);
