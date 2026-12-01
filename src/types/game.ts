export type ScreenMode = 'TITLE' | 'OPENING' | 'PLAYING' | 'ENDING';

export type RoomId =
  | 'reading'
  | 'corridor'
  | 'gym'
  | 'classroom'
  | 'prof_office'
  | 'moot_court';

export type Direction = 'front' | 'right' | 'back' | 'left';

export type ItemId =
  | 'bookstand'
  | 'reading_key'
  | 'americano'
  | 'classroom_card'
  | 'remote_empty'
  | 'battery'
  | 'remote_working'
  | 'laptop_dead'
  | 'prof_key'
  | 'charger'
  | 'laptop_charged'
  | 'moot_key'
  | 'gavel'
  | 'final_key';

export type ZoomTarget =
  | null
  | 'reading_desk'
  | 'reading_civil_code'
  | 'reading_window'
  | 'reading_locker'
  | 'reading_notice'
  | 'reading_leet'
  | 'corridor_map'
  | 'corridor_board'
  | 'corridor_device'
  | 'gym_rack'
  | 'gym_log'
  | 'gym_mirror'
  | 'gym_towels'
  | 'classroom_lectern'
  | 'classroom_projector'
  | 'classroom_desk'
  | 'classroom_handout'
  | 'classroom_clock'
  | 'prof_bookshelf'
  | 'prof_laptop_screen'
  | 'prof_drawer'
  | 'prof_frame'
  | 'moot_judge_bench'
  | 'moot_judgment'
  | 'moot_plaintiff'
  | 'moot_defendant'
  | 'moot_gallery'
  | 'moot_clock'
  | 'moot_evidence';

export interface ItemDefinition {
  id: ItemId;
  name: string;
  description: string;
}

export interface FlyerInfo {
  id: number;
  title: string;
  summary: string;
}

export interface AudioSettings {
  bgmEnabled: boolean;
  sfxEnabled: boolean;
  bgmVolume: number; // 0 to 1
  sfxVolume: number; // 0 to 1
}

export interface GameProgress {
  playerName: string;
  currentRoom: RoomId;
  currentDirection: Direction;
  inventory: ItemId[];
  flyers: number[];
  flags: {
    readingLightOn: boolean;
    readingChairMoved: boolean;
    readingLockerOpen: boolean;
    readingDoorUnlocked: boolean;
    readingKeyTaken: boolean;
    bookstandTaken: boolean;

    americanoTaken: boolean;
    corridorSlots: {
      bookstand: boolean;
      laptop: boolean;
      card: boolean;
    };
    corridorDeviceVerified: boolean;
    corridorKeyTaken: boolean;

    gymRack: (number | null)[];
    gymTray: number[];
    gymRackSolved: boolean;
    gymCardTaken: boolean;
    gymLockerOpen: boolean;
    gymMirrorPeeled: boolean;
    gymTowelMoved: boolean;
    gymDumbbellLifted: boolean;

    classroomDoorUnlocked: boolean;
    classroomEraserMoved: boolean;
    classroomRemoteTaken: boolean;
    classroomDrawerOpen: boolean;
    classroomBatteryTaken: boolean;
    classroomProjectorOn: boolean;
    classroomLecternOpen: boolean;
    classroomLaptopTaken: boolean;
    classroomCardOrder: string[];

    profDoorUnlocked: boolean;
    profBooks: string[];
    profBookshelfOpen: boolean;
    profChargerTaken: boolean;
    profPlantMoved: boolean;
    profCoasterMoved: boolean;
    profAmericanoPlaced: boolean;
    profDrawerOpen: boolean;
    profMootKeyTaken: boolean;
    profLaptopPlugged: boolean;

    mootDoorUnlocked: boolean;
    mootEvidenceOpen: boolean;
    mootGavelTaken: boolean;
    mootGavelStruck: boolean;
    mootJudgeDrawerOpen: boolean;
    mootFinalKeyTaken: boolean;
    mootDefendantPaperMoved: boolean;

    finalDoorUnlocked: boolean;
  };
  clicksCount: number;
  startedAt: number;
  elapsedSeconds: number;
}
