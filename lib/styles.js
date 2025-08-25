import chalk from 'chalk';

// Reusable chalk styles
const styles = {
  // Text styles
  standout: chalk.cyan,
  success: chalk.green,
  error: chalk.red,
  warning: chalk.yellow,
  info: chalk.blue,

  // Special combinations
  code: chalk.grey.dim.bold.italic,

  // Symbols with colors
  successSymbol: chalk.green('✔ '),
  errorSymbol: chalk.red('✖ '),
  warningSymbol: chalk.yellow('⚠ '),
  infoSymbol: chalk.blue('ℹ '),
};

// Helper functions for styled logging
export const styledText = {
  title: (...message) => chalk.bold(...message),
  standout: (...message) => styles.standout(...message),
  success: (...message) =>
    `${styles.successSymbol}${styles.success(...message)}`,
  successNoIcon: (...message) => styles.success(...message),
  error: (...message) => `${styles.errorSymbol}${styles.error(...message)}`,
  errorNoIcon: (...message) => styles.error(...message),
  warning: (...message) =>
    `${styles.warningSymbol}${styles.warning(...message)}`,
  warningNoIcon: (...message) => styles.warning(...message),
  info: (...message) => `${styles.infoSymbol}${styles.info(...message)}`,
  infoNoIcon: (...message) => styles.info(...message),
  code: (...message) => styles.code(...message),
};

export const styledLog = {
  title: (...message) => console.log(styledText.title(...message)),
  standout: (...message) => console.log(styledText.standout(...message)),
  code: (...message) => console.log(styledText.code(...message)),
  success: (...message) => console.log(styledText.success(...message)),
  successNoIcon: (...message) =>
    console.log(styledText.successNoIcon(...message)),
  error: (...message) => console.log(styledText.error(...message)),
  errorNoIcon: (...message) => console.log(styledText.errorNoIcon(...message)),
  warning: (...message) => console.log(styledText.warning(...message)),
  warningNoIcon: (...message) =>
    console.log(styledText.warningNoIcon(...message)),
  info: (...message) => console.log(styledText.info(...message)),
  infoNoIcon: (...message) => console.log(styledText.infoNoIcon(...message)),
};
