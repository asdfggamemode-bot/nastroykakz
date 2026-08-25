/** Персонажи Free Fire и их способности */

export interface CharacterAbility {
  name: string;
  description: string;
  cooldown: string;
}

export interface Character {
  id: string;
  name: string;
  role: string;
  gradient: string;
  passive: boolean;
  ability: CharacterAbility;
  combo: string[];
}

export const CHARACTERS: Character[] = [
  {
    id: "alok",
    name: "Alok",
    role: "Поддержка",
    gradient: "linear-gradient(135deg, #67e8f9, #0891b2)",
    passive: false,
    ability: {
      name: "Drop the Beat",
      description: "Создаёт ауру: лечение 5 HP/сек и +15% к скорости в течение 5 секунд.",
      cooldown: "45 сек",
    },
    combo: ["Kelly", "Jota", "Kla"],
  },
  {
    id: "kelly",
    name: "Kelly",
    role: "Скорость",
    gradient: "linear-gradient(135deg, #fbbf24, #d97706)",
    passive: true,
    ability: {
      name: "Dash",
      description: "Постоянный бонус +6% к скорости бега.",
      cooldown: "Пассивная",
    },
    combo: ["Alok", "Hayato", "Moco"],
  },
  {
    id: "chrono",
    name: "Chrono",
    role: "Защита",
    gradient: "linear-gradient(135deg, #a5f3fc, #0369a1)",
    passive: false,
    ability: {
      name: "Time Turner",
      description: "Силовое поле, блокирующее урон снаружи 4 секунды.",
      cooldown: "75 сек",
    },
    combo: ["Alok", "K", "Dasha"],
  },
  {
    id: "k",
    name: "K (Капитан Бумер)",
    role: "Защита",
    gradient: "linear-gradient(135deg, #fda4af, #be123c)",
    passive: false,
    ability: {
      name: "Master of All",
      description: "Два режима: джиу-джитсу (+50 EP) и психология (конвертация EP в HP).",
      cooldown: "60 сек",
    },
    combo: ["Alok", "Maxim", "Jota"],
  },
  {
    id: "hayato",
    name: "Hayato",
    role: "Бой",
    gradient: "linear-gradient(135deg, #f87171, #b91c1c)",
    passive: true,
    ability: {
      name: "Bushido",
      description: "Чем меньше HP, тем больше бронепробитие: до +10%.",
      cooldown: "Пассивная",
    },
    combo: ["Kelly", "Jota", "Moco"],
  },
  {
    id: "jota",
    name: "Jota",
    role: "Агрессия",
    gradient: "linear-gradient(135deg, #bef264, #4d7c0f)",
    passive: true,
    ability: {
      name: "Sustained Raids",
      description: "Убийство из оружия восстанавливает 10% HP.",
      cooldown: "Пассивная",
    },
    combo: ["Alok", "Kelly", "Hayato"],
  },
  {
    id: "moco",
    name: "Moco",
    role: "Разведка",
    gradient: "linear-gradient(135deg, #a78bfa, #5b21b6)",
    passive: true,
    ability: {
      name: "Hacker's Eye",
      description: "Метит врагов, в которых попала, на 5 секунд для всей команды.",
      cooldown: "Пассивная",
    },
    combo: ["Alok", "Hayato", "Kla"],
  },
  {
    id: "kla",
    name: "Kla",
    role: "Ближний бой",
    gradient: "linear-gradient(135deg, #fb923c, #c2410c)",
    passive: true,
    ability: {
      name: "Muay Thai",
      description: "+200% к урону в кулачном бою.",
      cooldown: "Пассивная",
    },
    combo: ["Alok", "Jota", "Moco"],
  },
  {
    id: "dasha",
    name: "Dasha",
    role: "Контроль",
    gradient: "linear-gradient(135deg, #f9a8d4, #db2777)",
    passive: true,
    ability: {
      name: "Partying On",
      description: "-50% к отдаче и меньше урона от падений.",
      cooldown: "Пассивная",
    },
    combo: ["Alok", "Kelly", "K"],
  },
  {
    id: "maxim",
    name: "Maxim",
    role: "Живучесть",
    gradient: "linear-gradient(135deg, #93c5fd, #1d4ed8)",
    passive: true,
    ability: {
      name: "Gluttony",
      description: "Ест медики и грибы на 40% быстрее.",
      cooldown: "Пассивная",
    },
    combo: ["Alok", "K", "Dasha"],
  },
];
