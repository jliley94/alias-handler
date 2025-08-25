import inquirer from 'inquirer';
import { loadAliases, saveAliases } from './config.js';
import { styledText, styledLog } from './styles.js';
import { validateCommand, validateName } from './validators.js';
import { getAliasQuestions } from './questions.js';
import { displayNewGlobalAliasInstruction } from './sourcedFileGenerator.js';

export default async function editAlias(
  providedOriginalAlias,
  providedOptions
) {
  const { [providedOriginalAlias]: currentAliasData, ...otherAliases } =
    loadAliases();
  const { alias, command, global, nonGlobal } = providedOptions;
  const isRequestedOption = (value) => typeof value === 'boolean' && value;
  const askAll = !Object.values(providedOptions).some(isRequestedOption);
  const shouldAskOption = (value) =>
    (!askAll && isRequestedOption(value)) || (askAll && !value);

  if (!currentAliasData) {
    styledLog.error(`Alias not found: ${providedOriginalAlias}`);
    return;
  }

  const {
    name,
    command: commandQuestion,
    isGlobal: globalQuestion,
  } = getAliasQuestions(otherAliases);
  const questions = {
    name: {
      ...name,
      message: `Rename Alias ${providedOriginalAlias}?`,
      default: providedOriginalAlias,
    },
    command: {
      ...commandQuestion,
      message: 'Update command to run?',
      default: currentAliasData.command,
    },
    isGlobal: {
      ...globalQuestion,
      default: currentAliasData.isGlobal,
    },
  };

  // Validate console arguments if provided
  if (alias && !!alias.length) {
    const nameValidation = validateName(alias, otherAliases[alias]);
    if (nameValidation !== true) {
      console.log(nameValidation);
      return;
    }
  }

  if (command && !!command.length) {
    const commandValidation = validateCommand(command);
    if (commandValidation !== true) {
      console.log(commandValidation);
      return;
    }
  }

  if (global && nonGlobal) {
    styledLog.error(
      'Cannot set both global and non-global options at the same time.'
    );
    return;
  }

  // Ask remaining questions if not provided
  const questionsToAsk = [
    shouldAskOption(alias) && questions.name,
    shouldAskOption(command) && questions.command,
    askAll && questions.isGlobal,
  ].filter(Boolean);

  // log changes already made via command options if asking follow up questions
  if (!shouldAskOption(alias) && !!questionsToAsk.length) {
    styledLog.title(`Alias name: ${providedOriginalAlias}`);
  }

  if (!shouldAskOption(command) && !!questionsToAsk.length) {
    styledLog.title(`Command: ${currentAliasData.command}`);
  }

  if (shouldAskOption(global) && !!questionsToAsk.length) {
    styledLog.title(`Set as global alias`);
  }

  if (shouldAskOption(nonGlobal) && !!questionsToAsk.length) {
    styledLog.title(`Set as non-global alias`);
  }

  const answers = await inquirer.prompt(questionsToAsk);

  const getUpdatedGlobalValue = () => {
    if (answers.isGlobal !== undefined) {
      return answers.isGlobal;
    }
    if (global || nonGlobal) {
      return global || !nonGlobal;
    }
    return currentAliasData.isGlobal;
  };

  const newAlias = answers.name || alias || providedOriginalAlias;
  const newCommand = answers.command || command || currentAliasData.command;
  const newIsGlobal = getUpdatedGlobalValue();

  if (
    newAlias === providedOriginalAlias &&
    newCommand === currentAliasData.command &&
    newIsGlobal === currentAliasData.isGlobal
  ) {
    styledLog.info('No changes made to the alias.');
    return;
  }

  saveAliases({
    ...otherAliases,
    [newAlias]: { command: newCommand, isGlobal: newIsGlobal },
  });
  styledLog.success(
    `${newIsGlobal ? ' (Global) a' : 'A'}lias updated: ${styledText.standout(newAlias)} → ${styledText.code(newCommand)}`
  );
  if (newIsGlobal !== currentAliasData.isGlobal) {
    displayNewGlobalAliasInstruction(newIsGlobal);
  }
}
