import { MinecraftCommand, Coordinate, RelativeCoordinate } from '@/types';

export function createCommand(
  type: MinecraftCommand['type'],
  command: string,
  description?: string
): MinecraftCommand {
  return { type, command, description };
}

export function formatCoordinate(coord: Coordinate | RelativeCoordinate): string {
  if (typeof coord.x === 'number') {
    const c = coord as Coordinate;
    return `${c.x} ${c.y} ${c.z}`;
  }
  const r = coord as RelativeCoordinate;
  return `${r.x} ${r.y} ${r.z}`;
}

export function relativeCoord(x: number = 0, y: number = 0, z: number = 0): string {
  const xStr = x === 0 ? '~' : `~${x}`;
  const yStr = y === 0 ? '~' : `~${y}`;
  const zStr = z === 0 ? '~' : `~${z}`;
  return `${xStr} ${yStr} ${zStr}`;
}

export function localCoord(x: number = 0, y: number = 0, z: number = 0): string {
  const xStr = x === 0 ? '^' : `^${x}`;
  const yStr = y === 0 ? '^' : `^${y}`;
  const zStr = z === 0 ? '^' : `^${z}`;
  return `${xStr} ${yStr} ${zStr}`;
}

export const commands = {
  setblock: (
    pos: string,
    block: string,
    mode: 'destroy' | 'keep' | 'replace' = 'replace'
  ): MinecraftCommand => ({
    type: 'setblock',
    command: `setblock ${pos} ${block}${mode !== 'replace' ? ` ${mode}` : ''}`,
    description: `${block} 블록 배치`,
  }),

  fill: (
    from: string,
    to: string,
    block: string,
    mode?: 'destroy' | 'hollow' | 'keep' | 'outline' | 'replace',
    filter?: string
  ): MinecraftCommand => {
    let cmd = `fill ${from} ${to} ${block}`;
    if (mode) cmd += ` ${mode}`;
    if (filter) cmd += ` ${filter}`;
    return {
      type: 'fill',
      command: cmd,
      description: `${block}으로 영역 채우기`,
    };
  },

  clone: (
    from: string,
    to: string,
    destination: string,
    maskMode?: 'replace' | 'masked' | 'filtered',
    cloneMode?: 'force' | 'move' | 'normal',
    filter?: string
  ): MinecraftCommand => {
    let cmd = `clone ${from} ${to} ${destination}`;
    if (maskMode) cmd += ` ${maskMode}`;
    if (cloneMode) cmd += ` ${cloneMode}`;
    if (filter) cmd += ` ${filter}`;
    return {
      type: 'raw',
      command: cmd,
      description: '영역 복제',
    };
  },

  summon: (
    entity: string,
    pos: string = '~ ~ ~',
    nbt?: Record<string, unknown>
  ): MinecraftCommand => {
    let cmd = `summon ${entity} ${pos}`;
    if (nbt) cmd += ` ${JSON.stringify(nbt).replace(/"/g, '')}`;
    return {
      type: 'summon',
      command: cmd,
      description: `${entity} 소환`,
    };
  },

  execute: {
    as: (selector: string) => `execute as ${selector}`,
    at: (selector: string) => `execute at ${selector}`,
    positioned: (pos: string) => `execute positioned ${pos}`,
    if: {
      block: (pos: string, block: string) => `execute if block ${pos} ${block}`,
      entity: (selector: string) => `execute if entity ${selector}`,
      score: (target: string, objective: string, operator: string, source: string, sourceObj: string) =>
        `execute if score ${target} ${objective} ${operator} ${source} ${sourceObj}`,
      scoreMatches: (target: string, objective: string, range: string) =>
        `execute if score ${target} ${objective} matches ${range}`,
    },
    unless: {
      block: (pos: string, block: string) => `execute unless block ${pos} ${block}`,
      entity: (selector: string) => `execute unless entity ${selector}`,
    },
    store: {
      result: (target: string, path: string) => `execute store result ${target} ${path}`,
      score: (target: string, objective: string) => `execute store result score ${target} ${objective}`,
    },
    run: (cmd: string) => ` run ${cmd}`,
  },

  scoreboard: {
    objectives: {
      add: (name: string, criteria: string = 'dummy', displayName?: string): MinecraftCommand => ({
        type: 'scoreboard',
        command: `scoreboard objectives add ${name} ${criteria}${displayName ? ` "${displayName}"` : ''}`,
        description: `스코어보드 목표 생성: ${name}`,
      }),
      remove: (name: string): MinecraftCommand => ({
        type: 'scoreboard',
        command: `scoreboard objectives remove ${name}`,
        description: `스코어보드 목표 제거: ${name}`,
      }),
      setDisplay: (slot: string, name: string): MinecraftCommand => ({
        type: 'scoreboard',
        command: `scoreboard objectives setdisplay ${slot} ${name}`,
        description: `스코어보드 표시: ${slot}`,
      }),
    },
    players: {
      set: (target: string, objective: string, value: number): MinecraftCommand => ({
        type: 'scoreboard',
        command: `scoreboard players set ${target} ${objective} ${value}`,
        description: `점수 설정: ${target} = ${value}`,
      }),
      add: (target: string, objective: string, value: number): MinecraftCommand => ({
        type: 'scoreboard',
        command: `scoreboard players add ${target} ${objective} ${value}`,
        description: `점수 추가: ${target} += ${value}`,
      }),
      remove: (target: string, objective: string, value: number): MinecraftCommand => ({
        type: 'scoreboard',
        command: `scoreboard players remove ${target} ${objective} ${value}`,
        description: `점수 감소: ${target} -= ${value}`,
      }),
      operation: (
        target: string,
        targetObj: string,
        op: '+=' | '-=' | '*=' | '/=' | '%=' | '=' | '<' | '>' | '><',
        source: string,
        sourceObj: string
      ): MinecraftCommand => ({
        type: 'scoreboard',
        command: `scoreboard players operation ${target} ${targetObj} ${op} ${source} ${sourceObj}`,
        description: `점수 연산`,
      }),
      reset: (target: string, objective?: string): MinecraftCommand => ({
        type: 'scoreboard',
        command: `scoreboard players reset ${target}${objective ? ` ${objective}` : ''}`,
        description: `점수 초기화: ${target}`,
      }),
    },
  },

  effect: {
    give: (
      target: string,
      effect: string,
      duration: number = 30,
      amplifier: number = 0,
      hideParticles: boolean = false
    ): MinecraftCommand => ({
      type: 'effect',
      command: `effect give ${target} ${effect} ${duration} ${amplifier}${hideParticles ? ' true' : ''}`,
      description: `효과 부여: ${effect}`,
    }),
    clear: (target: string, effect?: string): MinecraftCommand => ({
      type: 'effect',
      command: `effect clear ${target}${effect ? ` ${effect}` : ''}`,
      description: effect ? `효과 제거: ${effect}` : '모든 효과 제거',
    }),
  },

  title: {
    title: (target: string, text: string): MinecraftCommand => ({
      type: 'title',
      command: `title ${target} title ${text}`,
      description: '타이틀 표시',
    }),
    subtitle: (target: string, text: string): MinecraftCommand => ({
      type: 'title',
      command: `title ${target} subtitle ${text}`,
      description: '서브타이틀 표시',
    }),
    actionbar: (target: string, text: string): MinecraftCommand => ({
      type: 'title',
      command: `title ${target} actionbar ${text}`,
      description: '액션바 표시',
    }),
    times: (target: string, fadeIn: number, stay: number, fadeOut: number): MinecraftCommand => ({
      type: 'title',
      command: `title ${target} times ${fadeIn} ${stay} ${fadeOut}`,
      description: '타이틀 타이밍 설정',
    }),
    reset: (target: string): MinecraftCommand => ({
      type: 'title',
      command: `title ${target} reset`,
      description: '타이틀 초기화',
    }),
    clear: (target: string): MinecraftCommand => ({
      type: 'title',
      command: `title ${target} clear`,
      description: '타이틀 제거',
    }),
  },

  playsound: (
    sound: string,
    source: 'master' | 'music' | 'record' | 'weather' | 'block' | 'hostile' | 'neutral' | 'player' | 'ambient' | 'voice' = 'master',
    target: string = '@a',
    pos: string = '~ ~ ~',
    volume: number = 1,
    pitch: number = 1
  ): MinecraftCommand => ({
    type: 'playsound',
    command: `playsound ${sound} ${source} ${target} ${pos} ${volume} ${pitch}`,
    description: `사운드 재생: ${sound}`,
  }),

  particle: (
    name: string,
    pos: string = '~ ~ ~',
    delta: string = '0 0 0',
    speed: number = 0,
    count: number = 1,
    mode: 'force' | 'normal' = 'normal',
    viewers: string = '@a'
  ): MinecraftCommand => ({
    type: 'particle',
    command: `particle ${name} ${pos} ${delta} ${speed} ${count} ${mode} ${viewers}`,
    description: `파티클: ${name}`,
  }),

  tp: (target: string, destination: string, facing?: string): MinecraftCommand => {
    let cmd = `tp ${target} ${destination}`;
    if (facing) cmd += ` facing ${facing}`;
    return {
      type: 'tp',
      command: cmd,
      description: '텔레포트',
    };
  },

  give: (target: string, item: string, count: number = 1, nbt?: string): MinecraftCommand => ({
    type: 'give',
    command: `give ${target} ${item}${nbt ? nbt : ''} ${count}`,
    description: `아이템 지급: ${item}`,
  }),

  kill: (target: string): MinecraftCommand => ({
    type: 'kill',
    command: `kill ${target}`,
    description: '엔티티 제거',
  }),

  tag: {
    add: (target: string, tag: string): MinecraftCommand => ({
      type: 'tag',
      command: `tag ${target} add ${tag}`,
      description: `태그 추가: ${tag}`,
    }),
    remove: (target: string, tag: string): MinecraftCommand => ({
      type: 'tag',
      command: `tag ${target} remove ${tag}`,
      description: `태그 제거: ${tag}`,
    }),
  },

  team: {
    add: (name: string, displayName?: string): MinecraftCommand => ({
      type: 'raw',
      command: `team add ${name}${displayName ? ` "${displayName}"` : ''}`,
      description: `팀 생성: ${name}`,
    }),
    join: (team: string, target: string): MinecraftCommand => ({
      type: 'raw',
      command: `team join ${team} ${target}`,
      description: `팀 합류: ${team}`,
    }),
    modify: (team: string, option: string, value: string): MinecraftCommand => ({
      type: 'raw',
      command: `team modify ${team} ${option} ${value}`,
      description: `팀 설정: ${option}`,
    }),
  },

  bossbar: {
    add: (id: string, name: string): MinecraftCommand => ({
      type: 'bossbar',
      command: `bossbar add ${id} ${name}`,
      description: `보스바 생성: ${id}`,
    }),
    set: (id: string, option: string, value: string | number): MinecraftCommand => ({
      type: 'bossbar',
      command: `bossbar set ${id} ${option} ${value}`,
      description: `보스바 설정: ${option}`,
    }),
    remove: (id: string): MinecraftCommand => ({
      type: 'bossbar',
      command: `bossbar remove ${id}`,
      description: `보스바 제거: ${id}`,
    }),
  },

  function: (name: string): MinecraftCommand => ({
    type: 'function',
    command: `function ${name}`,
    description: `함수 실행: ${name}`,
  }),

  schedule: {
    function: (name: string, time: string, mode: 'append' | 'replace' = 'replace'): MinecraftCommand => ({
      type: 'schedule',
      command: `schedule function ${name} ${time} ${mode}`,
      description: `함수 예약: ${name}`,
    }),
    clear: (name: string): MinecraftCommand => ({
      type: 'schedule',
      command: `schedule clear ${name}`,
      description: `예약 취소: ${name}`,
    }),
  },

  gamerule: (rule: string, value: string | boolean | number): MinecraftCommand => ({
    type: 'raw',
    command: `gamerule ${rule} ${value}`,
    description: `게임 규칙: ${rule}`,
  }),

  tellraw: (target: string, message: string): MinecraftCommand => ({
    type: 'raw',
    command: `tellraw ${target} ${message}`,
    description: 'JSON 메시지',
  }),

  damage: (target: string, amount: number, type?: string, source?: string): MinecraftCommand => {
    let cmd = `damage ${target} ${amount}`;
    if (type) cmd += ` ${type}`;
    if (source) cmd += ` by ${source}`;
    return {
      type: 'raw',
      command: cmd,
      description: `피해: ${amount}`,
    };
  },

  raw: (command: string, description?: string): MinecraftCommand => ({
    type: 'raw',
    command,
    description,
  }),
};

export function createJsonText(
  text: string,
  options?: {
    color?: string;
    bold?: boolean;
    italic?: boolean;
    underlined?: boolean;
    strikethrough?: boolean;
    obfuscated?: boolean;
    clickEvent?: { action: string; value: string };
    hoverEvent?: { action: string; contents: unknown };
  }
): string {
  const json: Record<string, unknown> = { text };
  if (options) {
    if (options.color) json.color = options.color;
    if (options.bold) json.bold = true;
    if (options.italic) json.italic = true;
    if (options.underlined) json.underlined = true;
    if (options.strikethrough) json.strikethrough = true;
    if (options.obfuscated) json.obfuscated = true;
    if (options.clickEvent) json.clickEvent = options.clickEvent;
    if (options.hoverEvent) json.hoverEvent = options.hoverEvent;
  }
  return JSON.stringify(json);
}

export function createScoreText(name: string, objective: string): string {
  return JSON.stringify({ score: { name, objective } });
}
