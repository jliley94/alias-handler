import { loadAliases } from './config.js';
import { styledLog, styledText } from './styles.js';

const aliasTitle = 'Alias';

const displayList = (aliases, isGlobal = false, isFiltered = false) => {
  const aliasMaxLength = Object.keys(aliases).reduce(
    (max, name) => (name.length > max ? name.length : max),
    aliasTitle.length
  );
  const getBufferSpace = (label) => {
    const l = ' '.repeat(aliasMaxLength - label.length);
    // console.log({ l, lLength: l.length, label, aliasMaxLength });
    return l;
  };
  const getAliasLabel = (name) => `${getBufferSpace(name)}${name}`;

  styledLog.title(
    `Your ${isGlobal ? 'global ' : ''}aliases: (${Object.keys(aliases).length})`
  );
  styledLog.standout(
    `  ${isFiltered ? '' : 'Is global | '}${getAliasLabel(aliasTitle)} → ${styledText.code('Command')}`
  );
  styledLog.standout(`--------------------------------`);
  for (const [name, aliasData] of Object.entries(aliases)) {
    styledLog.standout(
      `  ${isFiltered ? '' : `  [ ${aliasData.isGlobal ? '✔' : ' '} ]   | `}${getAliasLabel(name)} → ${styledText.code(aliasData.command)}`
    );
  }
};

export default function listAliases(
  json = false,
  globalOnly = false,
  nonGlobalOnly = false
) {
  const aliases = loadAliases(json);

  if (json) {
    styledLog.code(aliases);
    return;
  }
  if (aliases) {
    if (Object.keys(aliases).length === 0) {
      styledLog.info(
        `No aliases found. run ${styledText.code('alias-handler add')} to create one.`
      );
      return;
    }
    if (globalOnly && nonGlobalOnly) {
      styledLog.error(
        'Cannot filter both global and non-global aliases at the same time.'
      );
      return;
    }
    if (globalOnly || nonGlobalOnly) {
      const filteredAliases = Object.entries(aliases).reduce(
        (acc, [name, aliasData]) => {
          if (aliasData.isGlobal === globalOnly) {
            acc[name] = aliasData;
          }
          return acc;
        },
        {}
      );
      displayList(filteredAliases, globalOnly, true);
    } else {
      displayList(aliases);
    }
  }
}
