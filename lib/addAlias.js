import inquirer from 'inquirer';
import { loadAliases, saveAliases } from './config.js';
import { styledText, styledLog } from './styles.js';
import { validateName, validateCommand } from './validators.js';
import { getAliasQuestions } from './questions.js';
import { displayNewGlobalAliasInstruction } from './sourcedFileGenerator.js';

export default async function addAlias(
  providedName,
  providedCommand,
  isGlobal
) {
  const aliases = loadAliases();

  const questions = getAliasQuestions(aliases);

  // Validate console arguments if provided
  if (providedName) {
    const nameValidation = validateName(providedName, aliases[providedName]);
    if (nameValidation !== true) {
      console.log(nameValidation);
      return;
    }
  }

  if (providedCommand) {
    const commandValidation = validateCommand(providedCommand);
    if (commandValidation !== true) {
      console.log(commandValidation);
      return;
    }
  }

  // Ask remaining questions if not provided
  const questionsToAsk = [
    !providedName && questions.name,
    !providedCommand && questions.command,
    !isGlobal && questions.isGlobal,
  ].filter(Boolean);

  if (providedName && !!questionsToAsk.length) {
    styledLog.title(`Alias name: ${providedName}`);
  }

  if (providedCommand && !!questionsToAsk.length) {
    styledLog.title(`Command: ${providedCommand}`);
  }

  const answers = await inquirer.prompt(questionsToAsk);

  const name = providedName || answers.name;
  const command = providedCommand || answers.command;
  const global = isGlobal || answers.isGlobal;

  console.log({ global, isGlobal, a: answers.isGlobal });

  aliases[name] = { command, isGlobal: global };
  saveAliases(aliases);
  styledLog.success(
    `${global ? 'Global a' : 'A'}lias added: ${styledText.standout(name)} → ${command}`
  );
  if (global) {
    displayNewGlobalAliasInstruction();
  }
}
