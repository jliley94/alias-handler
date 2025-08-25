import { styledText } from './styles.js';

/**
 * Validates alias name
 * @param {string} name - The alias name to validate
 * @param {boolean} aliasExists - Whether the alias already exists
 * @returns {boolean|string} - Returns true if valid, error message if invalid
 */
export const validateName = (name, aliasExists) => {
  const trimmedName = name.trim();
  if (!trimmedName) {
    return styledText.error('Alias name is required');
  }
  if (name.includes(' ')) {
    return styledText.error('Alias name cannot contain spaces');
  }
  if (aliasExists) {
    return styledText.error(
      `Alias "${trimmedName}" already exists. Please choose a different name or use ${styledText.code(`alias-handler edit ${trimmedName}`)} to update command.`
    );
  }
  return true;
};

/**
 * Validates alias command
 * @param {string} command - The command to validate
 * @returns {boolean|string} - Returns true if valid, error message if invalid
 */
export const validateCommand = (command) => {
  if (!command.trim()) {
    return styledText.error('Command is required');
  }
  return true;
};
