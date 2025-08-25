import inquirer from 'inquirer';
import { destroyCreatedFiles, loadAliases, saveAliases } from './config.js';
import { styledLog, styledText } from './styles.js';
import { sourcedFileTildePath } from './sourcedFileGenerator.js';

const getCopy = (alias) => {
  const isRemovingAll = !alias;
  return `Are you sure you want to remove ${isRemovingAll ? `ALL aliases? ${styledText.warning('These')}` : `the alias ${styledText.code(alias)}? ${styledText.warning('This')}`} ${styledText.warningNoIcon('will be permanently deleted and cannot be undone.')}`;
};

export default async function removeAlias(name, removeAll = false) {
  if ((name && removeAll) || (!name && !removeAll)) {
    styledLog.error(
      `Invalid options. Use ${styledText.code('alias-handler remove <name>')} to remove a specific alias or ${styledText.code('alias-handler remove --all')} to remove all aliases.`
    );
    return;
  }
  const aliases = loadAliases();
  const confirmRemoval = async (aliasName) => {
    const messageCopy = getCopy(aliasName);
    const answer = await inquirer.prompt({
      type: 'confirm',
      name: 'confirm',
      message: messageCopy,
      default: false,
    });
    if (answer.confirm && aliasName) {
      const { [aliasName]: removedAlias, ...updatedAliases } = aliases;
      saveAliases(updatedAliases);
      styledLog.success(`Removed alias: ${aliasName}`);

      if (removedAlias.isGlobal) {
        styledLog.info(
          'To remove this alias from your current shell session, you just need to run:'
        );
        styledLog.code(`   source ${sourcedFileTildePath}`);
      }
    } else if (answer.confirm && removeAll) {
      destroyCreatedFiles();
      styledLog.success('Removed all aliases.');
    }
  };

  if (aliases[name]) {
    confirmRemoval(name);
  } else if (removeAll) {
    confirmRemoval();
  } else if (name) {
    styledLog.error(`Alias not found: ${name}`);
  }
}
