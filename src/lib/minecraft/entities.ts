import { MinecraftEntity } from '@/types';

export const COMMON_ENTITIES: MinecraftEntity[] = [
  { id: 'zombie', name: '좀비', type: 'mob' },
  { id: 'skeleton', name: '스켈레톤', type: 'mob' },
  { id: 'creeper', name: '크리퍼', type: 'mob' },
  { id: 'spider', name: '거미', type: 'mob' },
  { id: 'enderman', name: '엔더맨', type: 'mob' },
  { id: 'witch', name: '마녀', type: 'mob' },
  { id: 'slime', name: '슬라임', type: 'mob' },
  { id: 'phantom', name: '팬텀', type: 'mob' },
  { id: 'blaze', name: '블레이즈', type: 'mob' },
  { id: 'wither_skeleton', name: '위더 스켈레톤', type: 'mob' },
  { id: 'hoglin', name: '호글린', type: 'mob' },
  { id: 'piglin', name: '피글린', type: 'mob' },
  { id: 'pillager', name: '약탈자', type: 'mob' },
  { id: 'vindicator', name: '변명자', type: 'mob' },
  { id: 'evoker', name: '소환사', type: 'mob' },
  { id: 'ravager', name: '파괴수', type: 'mob' },
  { id: 'guardian', name: '가디언', type: 'mob' },
  { id: 'elder_guardian', name: '엘더 가디언', type: 'mob' },
  { id: 'warden', name: '워든', type: 'mob' },
  { id: 'wither', name: '위더', type: 'mob' },
  { id: 'ender_dragon', name: '엔더 드래곤', type: 'mob' },
  { id: 'pig', name: '돼지', type: 'passive' },
  { id: 'cow', name: '소', type: 'passive' },
  { id: 'sheep', name: '양', type: 'passive' },
  { id: 'chicken', name: '닭', type: 'passive' },
  { id: 'horse', name: '말', type: 'passive' },
  { id: 'wolf', name: '늑대', type: 'passive' },
  { id: 'cat', name: '고양이', type: 'passive' },
  { id: 'rabbit', name: '토끼', type: 'passive' },
  { id: 'villager', name: '주민', type: 'passive' },
  { id: 'iron_golem', name: '철 골렘', type: 'passive' },
  { id: 'snow_golem', name: '눈 골렘', type: 'passive' },
  { id: 'bee', name: '벌', type: 'passive' },
  { id: 'axolotl', name: '아홀로틀', type: 'passive' },
  { id: 'frog', name: '개구리', type: 'passive' },
  { id: 'allay', name: '알레이', type: 'passive' },
  { id: 'armor_stand', name: '갑옷 거치대', type: 'utility' },
  { id: 'item_frame', name: '아이템 액자', type: 'utility' },
  { id: 'painting', name: '그림', type: 'utility' },
  { id: 'minecart', name: '마인카트', type: 'utility' },
  { id: 'boat', name: '보트', type: 'utility' },
  { id: 'item', name: '아이템', type: 'utility' },
  { id: 'experience_orb', name: '경험치 오브', type: 'utility' },
  { id: 'area_effect_cloud', name: '영역 효과 구름', type: 'utility' },
  { id: 'marker', name: '마커', type: 'utility' },
  { id: 'interaction', name: '상호작용', type: 'utility' },
  { id: 'text_display', name: '텍스트 디스플레이', type: 'utility' },
  { id: 'block_display', name: '블록 디스플레이', type: 'utility' },
  { id: 'item_display', name: '아이템 디스플레이', type: 'utility' },
  { id: 'arrow', name: '화살', type: 'projectile' },
  { id: 'spectral_arrow', name: '발광 화살', type: 'projectile' },
  { id: 'fireball', name: '파이어볼', type: 'projectile' },
  { id: 'small_fireball', name: '작은 파이어볼', type: 'projectile' },
  { id: 'snowball', name: '눈덩이', type: 'projectile' },
  { id: 'egg', name: '달걀', type: 'projectile' },
  { id: 'ender_pearl', name: '엔더 진주', type: 'projectile' },
  { id: 'trident', name: '삼지창', type: 'projectile' },
  { id: 'lightning_bolt', name: '번개', type: 'projectile' },
];

export function getEntityByType(type: MinecraftEntity['type']): MinecraftEntity[] {
  return COMMON_ENTITIES.filter((entity) => entity.type === type);
}

export function createArmorStandNBT(options: {
  invisible?: boolean;
  noGravity?: boolean;
  marker?: boolean;
  small?: boolean;
  showArms?: boolean;
  noBasePlate?: boolean;
  pose?: {
    head?: number[];
    body?: number[];
    leftArm?: number[];
    rightArm?: number[];
    leftLeg?: number[];
    rightLeg?: number[];
  };
  equipment?: {
    mainhand?: string;
    offhand?: string;
    helmet?: string;
    chestplate?: string;
    leggings?: string;
    boots?: string;
  };
  customName?: string;
  customNameVisible?: boolean;
  tags?: string[];
}): Record<string, unknown> {
  const nbt: Record<string, unknown> = {};

  if (options.invisible) nbt.Invisible = '1b';
  if (options.noGravity) nbt.NoGravity = '1b';
  if (options.marker) nbt.Marker = '1b';
  if (options.small) nbt.Small = '1b';
  if (options.showArms) nbt.ShowArms = '1b';
  if (options.noBasePlate) nbt.NoBasePlate = '1b';

  if (options.pose) {
    const pose: Record<string, number[]> = {};
    if (options.pose.head) pose.Head = options.pose.head;
    if (options.pose.body) pose.Body = options.pose.body;
    if (options.pose.leftArm) pose.LeftArm = options.pose.leftArm;
    if (options.pose.rightArm) pose.RightArm = options.pose.rightArm;
    if (options.pose.leftLeg) pose.LeftLeg = options.pose.leftLeg;
    if (options.pose.rightLeg) pose.RightLeg = options.pose.rightLeg;
    nbt.Pose = pose;
  }

  if (options.equipment) {
    const handItems: Array<{ id?: string; Count?: number }> = [{}, {}];
    const armorItems: Array<{ id?: string; Count?: number }> = [{}, {}, {}, {}];

    if (options.equipment.mainhand) {
      handItems[0] = { id: `minecraft:${options.equipment.mainhand}`, Count: 1 };
    }
    if (options.equipment.offhand) {
      handItems[1] = { id: `minecraft:${options.equipment.offhand}`, Count: 1 };
    }
    if (options.equipment.boots) {
      armorItems[0] = { id: `minecraft:${options.equipment.boots}`, Count: 1 };
    }
    if (options.equipment.leggings) {
      armorItems[1] = { id: `minecraft:${options.equipment.leggings}`, Count: 1 };
    }
    if (options.equipment.chestplate) {
      armorItems[2] = { id: `minecraft:${options.equipment.chestplate}`, Count: 1 };
    }
    if (options.equipment.helmet) {
      armorItems[3] = { id: `minecraft:${options.equipment.helmet}`, Count: 1 };
    }

    nbt.HandItems = handItems;
    nbt.ArmorItems = armorItems;
  }

  if (options.customName) {
    nbt.CustomName = `'{"text":"${options.customName}"}'`;
    if (options.customNameVisible) nbt.CustomNameVisible = '1b';
  }

  if (options.tags && options.tags.length > 0) {
    nbt.Tags = options.tags;
  }

  return nbt;
}

export function createVillagerNBT(options: {
  profession?: string;
  level?: number;
  offers?: Array<{
    buy: { item: string; count: number };
    sell: { item: string; count: number };
    maxUses?: number;
  }>;
}): Record<string, unknown> {
  const nbt: Record<string, unknown> = {
    VillagerData: {
      profession: `minecraft:${options.profession || 'none'}`,
      level: options.level || 1,
      type: 'minecraft:plains',
    },
  };

  if (options.offers) {
    nbt.Offers = {
      Recipes: options.offers.map((offer) => ({
        buy: { id: `minecraft:${offer.buy.item}`, Count: offer.buy.count },
        sell: { id: `minecraft:${offer.sell.item}`, Count: offer.sell.count },
        maxUses: offer.maxUses || 999999,
      })),
    };
  }

  return nbt;
}

export function createMobNBT(options: {
  health?: number;
  attributes?: Array<{ name: string; base: number }>;
  equipment?: {
    mainhand?: string;
    offhand?: string;
    helmet?: string;
    chestplate?: string;
    leggings?: string;
    boots?: string;
  };
  customName?: string;
  customNameVisible?: boolean;
  noAI?: boolean;
  silent?: boolean;
  invulnerable?: boolean;
  persistenceRequired?: boolean;
  tags?: string[];
  potionEffects?: Array<{
    id: number;
    duration: number;
    amplifier: number;
    showParticles?: boolean;
  }>;
}): Record<string, unknown> {
  const nbt: Record<string, unknown> = {};

  if (options.health) nbt.Health = options.health;

  if (options.attributes) {
    nbt.Attributes = options.attributes.map((attr) => ({
      Name: attr.name,
      Base: attr.base,
    }));
  }

  if (options.equipment) {
    const handItems: Array<{ id?: string; Count?: number }> = [{}, {}];
    const armorItems: Array<{ id?: string; Count?: number }> = [{}, {}, {}, {}];

    if (options.equipment.mainhand) {
      handItems[0] = { id: `minecraft:${options.equipment.mainhand}`, Count: 1 };
    }
    if (options.equipment.offhand) {
      handItems[1] = { id: `minecraft:${options.equipment.offhand}`, Count: 1 };
    }
    if (options.equipment.boots) {
      armorItems[0] = { id: `minecraft:${options.equipment.boots}`, Count: 1 };
    }
    if (options.equipment.leggings) {
      armorItems[1] = { id: `minecraft:${options.equipment.leggings}`, Count: 1 };
    }
    if (options.equipment.chestplate) {
      armorItems[2] = { id: `minecraft:${options.equipment.chestplate}`, Count: 1 };
    }
    if (options.equipment.helmet) {
      armorItems[3] = { id: `minecraft:${options.equipment.helmet}`, Count: 1 };
    }

    nbt.HandItems = handItems;
    nbt.ArmorItems = armorItems;
  }

  if (options.customName) {
    nbt.CustomName = `'{"text":"${options.customName}"}'`;
    if (options.customNameVisible) nbt.CustomNameVisible = '1b';
  }

  if (options.noAI) nbt.NoAI = '1b';
  if (options.silent) nbt.Silent = '1b';
  if (options.invulnerable) nbt.Invulnerable = '1b';
  if (options.persistenceRequired) nbt.PersistenceRequired = '1b';

  if (options.tags && options.tags.length > 0) {
    nbt.Tags = options.tags;
  }

  if (options.potionEffects) {
    nbt.ActiveEffects = options.potionEffects.map((effect) => ({
      Id: effect.id,
      Duration: effect.duration,
      Amplifier: effect.amplifier,
      ShowParticles: effect.showParticles !== false ? '1b' : '0b',
    }));
  }

  return nbt;
}
