import { loadAliases } from './config.js';
import { spawn } from 'child_process';
import { styledLog, styledText } from './styles.js';

function applyTemplate(rawCmd, args) {
  return rawCmd.replace(/{(\d+)}/g, (_, index) => {
    if (args[index] === undefined) {
      styledLog.warning(`Missing argument for {${index}}`);
      process.exit(1);
    }
    return args[index] || '';
  });
}

export default function runAlias(name, extraArgs = []) {
  const aliases = loadAliases();
  const aliasData = aliases[name];

  if (!aliasData) {
    styledLog.error(`Alias "${name}" not found.`);
    return;
  }

  const interpolatedCmd = applyTemplate(aliasData.command, extraArgs);
  const [cmd, ...cmdArgs] = interpolatedCmd.split(' ');

  styledLog.info(`Running: ${styledText.code(`${cmd} ${cmdArgs.join(' ')}`)}`);

  const child = spawn(cmd, cmdArgs, { stdio: 'inherit', shell: true });

  child.on('error', (err) => {
    styledLog.error(
      `Failed to run command ${styledText.code(`${cmd} ${cmdArgs.join(' ')}`)}: ${err.message}`
    );
  });

  child.on('exit', (code, signal) => {
    if (signal) {
      styledLog.error(`Process terminated by signal: ${signal}`);
    } else if (code !== 0) {
      styledLog.error(`Command exited with code: ${code}`);
    }
  });
}
