import {
  Datapack,
  DatapackMeta,
  MinecraftFunction,
  MinecraftCommand,
  MinecraftScoreboard,
  MinecraftTeam,
  MinecraftRecipe,
  MinecraftAdvancement,
  MinecraftTag,
} from '@/types';
import { v4 as uuidv4 } from 'uuid';

export const PACK_FORMAT = 48;

export function createDatapackMeta(description: string): DatapackMeta {
  return {
    pack: {
      pack_format: PACK_FORMAT,
      description,
    },
  };
}

export function createDatapack(
  namespace: string,
  description: string,
  options?: Partial<Datapack>
): Datapack {
  return {
    meta: createDatapackMeta(description),
    namespace,
    functions: [],
    recipes: [],
    advancements: [],
    lootTables: [],
    tags: {
      blocks: {},
      items: {},
      entities: {},
      functions: {},
    },
    structures: [],
    scoreboards: [],
    teams: [],
    ...options,
  };
}

export function createFunction(
  name: string,
  namespace: string,
  commands: MinecraftCommand[],
  description?: string
): MinecraftFunction {
  return {
    name,
    namespace,
    commands,
    description,
  };
}

export function functionToString(func: MinecraftFunction): string {
  const lines: string[] = [];

  if (func.description) {
    lines.push(`# ${func.description}`);
    lines.push('');
  }

  func.commands.forEach((cmd) => {
    if (cmd.description) {
      lines.push(`# ${cmd.description}`);
    }
    lines.push(cmd.command);
  });

  return lines.join('\n');
}

export function createTickFunction(namespace: string, commands: MinecraftCommand[]): MinecraftFunction {
  return createFunction('tick', namespace, commands, '매 틱 실행되는 함수');
}

export function createLoadFunction(namespace: string, commands: MinecraftCommand[]): MinecraftFunction {
  return createFunction('load', namespace, commands, '월드 로드 시 실행되는 함수');
}

export function createTickTag(namespace: string): MinecraftTag {
  return {
    values: [`${namespace}:tick`],
  };
}

export function createLoadTag(namespace: string): MinecraftTag {
  return {
    values: [`${namespace}:load`],
  };
}

export interface DatapackFileStructure {
  path: string;
  content: string;
}

export function datapackToFiles(datapack: Datapack): DatapackFileStructure[] {
  const files: DatapackFileStructure[] = [];
  const ns = datapack.namespace;

  files.push({
    path: 'pack.mcmeta',
    content: JSON.stringify(datapack.meta, null, 2),
  });

  datapack.functions.forEach((func) => {
    files.push({
      path: `data/${ns}/function/${func.name}.mcfunction`,
      content: functionToString(func),
    });
  });

  if (datapack.tags?.functions) {
    Object.entries(datapack.tags.functions).forEach(([tagName, tag]) => {
      files.push({
        path: `data/minecraft/tags/function/${tagName}.json`,
        content: JSON.stringify(tag, null, 2),
      });
    });
  }

  if (datapack.tags?.blocks) {
    Object.entries(datapack.tags.blocks).forEach(([tagName, tag]) => {
      files.push({
        path: `data/${ns}/tags/block/${tagName}.json`,
        content: JSON.stringify(tag, null, 2),
      });
    });
  }

  if (datapack.tags?.items) {
    Object.entries(datapack.tags.items).forEach(([tagName, tag]) => {
      files.push({
        path: `data/${ns}/tags/item/${tagName}.json`,
        content: JSON.stringify(tag, null, 2),
      });
    });
  }

  if (datapack.tags?.entities) {
    Object.entries(datapack.tags.entities).forEach(([tagName, tag]) => {
      files.push({
        path: `data/${ns}/tags/entity_type/${tagName}.json`,
        content: JSON.stringify(tag, null, 2),
      });
    });
  }

  datapack.recipes?.forEach((recipe, index) => {
    files.push({
      path: `data/${ns}/recipe/recipe_${index}.json`,
      content: JSON.stringify(recipe, null, 2),
    });
  });

  datapack.advancements?.forEach((advancement, index) => {
    files.push({
      path: `data/${ns}/advancement/advancement_${index}.json`,
      content: JSON.stringify(advancement, null, 2),
    });
  });

  datapack.lootTables?.forEach((lootTable, index) => {
    files.push({
      path: `data/${ns}/loot_table/loot_${index}.json`,
      content: JSON.stringify(lootTable, null, 2),
    });
  });

  return files;
}

export function generateInitCommands(
  scoreboards: MinecraftScoreboard[],
  teams: MinecraftTeam[]
): MinecraftCommand[] {
  const commands: MinecraftCommand[] = [];

  commands.push({
    type: 'raw',
    command: '# ========================================',
  });
  commands.push({
    type: 'raw',
    command: '# 초기화 스크립트',
  });
  commands.push({
    type: 'raw',
    command: '# ========================================',
  });
  commands.push({ type: 'raw', command: '' });

  if (scoreboards.length > 0) {
    commands.push({ type: 'raw', command: '# 스코어보드 생성' });
    scoreboards.forEach((sb) => {
      const displayName = sb.displayName ? ` "${sb.displayName}"` : '';
      commands.push({
        type: 'scoreboard',
        command: `scoreboard objectives add ${sb.name} ${sb.criteria}${displayName}`,
        description: `스코어보드: ${sb.name}`,
      });
    });
    commands.push({ type: 'raw', command: '' });
  }

  if (teams.length > 0) {
    commands.push({ type: 'raw', command: '# 팀 생성' });
    teams.forEach((team) => {
      commands.push({
        type: 'raw',
        command: `team add ${team.name} "${team.displayName}"`,
        description: `팀: ${team.name}`,
      });
      commands.push({
        type: 'raw',
        command: `team modify ${team.name} color ${team.color}`,
      });
      if (team.options) {
        if (team.options.friendlyFire !== undefined) {
          commands.push({
            type: 'raw',
            command: `team modify ${team.name} friendlyFire ${team.options.friendlyFire}`,
          });
        }
        if (team.options.seeFriendlyInvisibles !== undefined) {
          commands.push({
            type: 'raw',
            command: `team modify ${team.name} seeFriendlyInvisibles ${team.options.seeFriendlyInvisibles}`,
          });
        }
        if (team.options.collisionRule) {
          commands.push({
            type: 'raw',
            command: `team modify ${team.name} collisionRule ${team.options.collisionRule}`,
          });
        }
        if (team.options.nametagVisibility) {
          commands.push({
            type: 'raw',
            command: `team modify ${team.name} nametagVisibility ${team.options.nametagVisibility}`,
          });
        }
      }
    });
    commands.push({ type: 'raw', command: '' });
  }

  commands.push({
    type: 'raw',
    command: 'tellraw @a {"text":"[시스템] 데이터팩이 로드되었습니다!","color":"green"}',
    description: '로드 완료 메시지',
  });

  return commands;
}

export function generateGameId(): string {
  return uuidv4().replace(/-/g, '').substring(0, 8);
}
