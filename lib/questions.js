import { validateCommand, validateName } from './validators.js';

export const getAliasQuestions = (aliases) => ({
  name: {
    name: 'name',
    message: 'Alias name:',
    validate: (name) => validateName(name, aliases[name]),
  },
  command: {
    name: 'command',
    message: 'Command to run:',
    validate: validateCommand,
  },
  isGlobal: {
    type: 'confirm',
    name: 'isGlobal',
    message: 'Set as global alias? So it can be run directly in shell.',
    default: false,
  },
});
