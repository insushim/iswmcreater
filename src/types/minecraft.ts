export interface MinecraftBlock {
  id: string;
  name: string;
  category: 'building' | 'decoration' | 'redstone' | 'nature' | 'utility';
  properties?: Record<string, string | number | boolean>;
}

export interface MinecraftItem {
  id: string;
  name: string;
  stackable: boolean;
  maxStack: number;
}

export interface MinecraftEntity {
  id: string;
  name: string;
  type: 'mob' | 'passive' | 'utility' | 'projectile';
  nbt?: Record<string, unknown>;
}

export interface MinecraftCommand {
  type: 'execute' | 'summon' | 'setblock' | 'fill' | 'scoreboard' | 'effect' | 'title' | 'playsound' | 'particle' | 'tp' | 'give' | 'kill' | 'tag' | 'data' | 'bossbar' | 'function' | 'schedule' | 'raw';
  command: string;
  description?: string;
}

export interface MinecraftFunction {
  name: string;
  namespace: string;
  commands: MinecraftCommand[];
  description?: string;
}

export interface MinecraftScoreboard {
  name: string;
  criteria: 'dummy' | 'trigger' | 'health' | 'deathCount' | 'playerKillCount' | 'totalKillCount' | string;
  displayName?: string;
}

export interface MinecraftTeam {
  name: string;
  displayName: string;
  color: string;
  options?: {
    friendlyFire?: boolean;
    seeFriendlyInvisibles?: boolean;
    collisionRule?: 'always' | 'never' | 'pushOtherTeams' | 'pushOwnTeam';
    nametagVisibility?: 'always' | 'never' | 'hideForOtherTeams' | 'hideForOwnTeam';
  };
}

export interface MinecraftStructure {
  name: string;
  size: { width: number; height: number; depth: number };
  blocks: Array<{
    x: number;
    y: number;
    z: number;
    block: string;
    properties?: Record<string, string>;
    nbt?: Record<string, unknown>;
  }>;
  entities?: Array<{
    x: number;
    y: number;
    z: number;
    entity: string;
    nbt?: Record<string, unknown>;
  }>;
}

export interface MinecraftRecipe {
  type: 'crafting_shaped' | 'crafting_shapeless' | 'smelting' | 'blasting' | 'smoking' | 'campfire_cooking' | 'stonecutting' | 'smithing';
  result: { item: string; count: number };
  pattern?: string[];
  key?: Record<string, { item: string } | { tag: string }>;
  ingredients?: Array<{ item: string } | { tag: string }>;
  experience?: number;
  cookingTime?: number;
}

export interface MinecraftAdvancement {
  display: {
    icon: { item: string; nbt?: string };
    title: string;
    description: string;
    background?: string;
    frame?: 'task' | 'goal' | 'challenge';
    show_toast?: boolean;
    announce_to_chat?: boolean;
    hidden?: boolean;
  };
  parent?: string;
  criteria: Record<string, {
    trigger: string;
    conditions?: Record<string, unknown>;
  }>;
  rewards?: {
    recipes?: string[];
    loot?: string[];
    experience?: number;
    function?: string;
  };
}

export interface MinecraftLootTable {
  type: string;
  pools: Array<{
    rolls: number | { min: number; max: number };
    entries: Array<{
      type: string;
      name?: string;
      weight?: number;
      functions?: Array<{
        function: string;
        [key: string]: unknown;
      }>;
      conditions?: Array<{
        condition: string;
        [key: string]: unknown;
      }>;
    }>;
    conditions?: Array<{
      condition: string;
      [key: string]: unknown;
    }>;
  }>;
}

export interface MinecraftTag {
  replace?: boolean;
  values: string[];
}

export interface DatapackMeta {
  pack: {
    pack_format: number;
    description: string;
  };
}

export interface Datapack {
  meta: DatapackMeta;
  namespace: string;
  functions: MinecraftFunction[];
  recipes?: MinecraftRecipe[];
  advancements?: MinecraftAdvancement[];
  lootTables?: MinecraftLootTable[];
  tags?: {
    blocks?: Record<string, MinecraftTag>;
    items?: Record<string, MinecraftTag>;
    entities?: Record<string, MinecraftTag>;
    functions?: Record<string, MinecraftTag>;
  };
  structures?: MinecraftStructure[];
  scoreboards?: MinecraftScoreboard[];
  teams?: MinecraftTeam[];
}

export interface Coordinate {
  x: number;
  y: number;
  z: number;
}

export interface RelativeCoordinate {
  x: string;
  y: string;
  z: string;
}

export interface BlockState {
  block: string;
  properties?: Record<string, string>;
  nbt?: Record<string, unknown>;
}

export type MinecraftColor =
  | 'white' | 'orange' | 'magenta' | 'light_blue'
  | 'yellow' | 'lime' | 'pink' | 'gray'
  | 'light_gray' | 'cyan' | 'purple' | 'blue'
  | 'brown' | 'green' | 'red' | 'black';

export type MinecraftDirection = 'north' | 'south' | 'east' | 'west' | 'up' | 'down';

export type MinecraftAxis = 'x' | 'y' | 'z';
