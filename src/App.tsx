/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Home,
  Search,
  Settings,
} from 'lucide-react';
import {
  AudioSettings,
  Direction,
  GameProgress,
  ItemId,
  RoomId,
  ScreenMode,
  ZoomTarget,
} from './types/game';
import { FLYERS, ITEMS } from './data/items';
import { soundEngine, SoundEffect } from './utils/audio';
import { ItemArt } from './components/ItemArt';
import { ReadingRoomScene } from './components/rooms/ReadingRoomScene';
import { CorridorScene } from './components/rooms/CorridorScene';
import { GymScene } from './components/rooms/GymScene';
import { LectureHallScene } from './components/rooms/LectureHallScene';
import { ProfOfficeScene } from './components/rooms/ProfOfficeScene';
import { MootCourtScene } from './components/rooms/MootCourtScene';
import { ItemInspectModal } from './components/modals/ItemInspectModal';
import { FlyerAlbumModal } from './components/modals/FlyerAlbumModal';
import {
  HowToPlayModal,
  NameInputModal,
  SettingsModal,
} from './components/modals/GameModals';
import { TitleScreen } from './components/screens/TitleScreen';
import { OpeningScreen } from './components/screens/OpeningScreen';
import { EndingScreen } from './components/screens/EndingScreen';

const SAVE_STORAGE_KEY = 'escape_law_school_save_v1';
const AUDIO_STORAGE_KEY = 'escape_law_school_audio_v1';

const ROOM_NAMES: Record<RoomId, string> = {
  reading: '열람실',
  corridor: '중앙 복도',
  gym: '체력단련실',
  classroom: '강의실',
  prof_office: '교수연구실',
  moot_court: '모의법정',
};

const DIRECTION_NAMES: Record<Direction, string> = {
  front: '정면',
  right: '우측',
  back: '후면',
  left: '좌측',
};

const ROOM_DIRECTIONS: Record<RoomId, Direction[]> = {
  reading: ['front', 'right', 'back', 'left'],
  corridor: ['front', 'right', 'back', 'left'],
  gym: ['front', 'right', 'left'],
  classroom: ['front', 'right', 'back', 'left'],
  prof_office: ['front', 'right', 'back', 'left'],
  moot_court: ['front', 'right', 'back', 'left'],
};

function createInitialProgress(playerName: string): GameProgress {
  return {
    playerName,
    currentRoom: 'reading',
    currentDirection: 'front',
    inventory: [],
    flyers: [],
    flags: {
      readingLightOn: true,
      readingChairMoved: false,
      readingLockerOpen: false,
      readingDoorUnlocked: false,
      readingKeyTaken: false,
      bookstandTaken: false,

      americanoTaken: false,
      corridorSlots: {
        bookstand: false,
        laptop: false,
        card: false,
      },
      corridorDeviceVerified: false,
      corridorKeyTaken: false,

      gymRack: [null, null, null, null],
      gymTray: [2, 4, 6, 8],
      gymRackSolved: false,
      gymCardTaken: false,
      gymLockerOpen: false,
      gymMirrorPeeled: false,
      gymTowelMoved: false,
      gymDumbbellLifted: false,

      classroomDoorUnlocked: false,
      classroomEraserMoved: false,
      classroomRemoteTaken: false,
      classroomDrawerOpen: false,
      classroomBatteryTaken: false,
      classroomProjectorOn: false,
      classroomLecternOpen: false,
      classroomLaptopTaken: false,
      classroomCardOrder: ['조리', '법률', '관습법'],

      profDoorUnlocked: false,
      profBooks: ['형법', '민법', '헌법', '행정법'],
      profBookshelfOpen: false,
      profChargerTaken: false,
      profPlantMoved: false,
      profCoasterMoved: false,
      profAmericanoPlaced: false,
      profDrawerOpen: false,
      profMootKeyTaken: false,
      profLaptopPlugged: false,

      mootDoorUnlocked: false,
      mootEvidenceOpen: false,
      mootGavelTaken: false,
      mootGavelStruck: false,
      mootJudgeDrawerOpen: false,
      mootFinalKeyTaken: false,
      mootDefendantPaperMoved: false,

      finalDoorUnlocked: false,
    },
    clicksCount: 0,
    startedAt: Date.now(),
    elapsedSeconds: 0,
  };
}

function loadSavedProgress(): GameProgress | null {
  try {
    const raw = localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameProgress;
    if (!parsed || typeof parsed.playerName !== 'string' || !parsed.flags) {
      return null;
    }
    const elapsedSeconds =
      typeof parsed.elapsedSeconds === 'number'
        ? parsed.elapsedSeconds
        : Math.max(0, Math.floor((Date.now() - (parsed.startedAt || Date.now())) / 1000));
    return { ...parsed, elapsedSeconds };
  } catch {
    return null;
  }
}

function loadAudioSettings(): AudioSettings {
  try {
    const raw = localStorage.getItem(AUDIO_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as AudioSettings;
    }
  } catch {
    // ignore
  }
  return {
    bgmEnabled: true,
    sfxEnabled: true,
    bgmVolume: 0.35,
    sfxVolume: 0.55,
  };
}

export default function App() {
  const [screen, setScreen] = useState<ScreenMode>('TITLE');
  const [savedSnapshot, setSavedSnapshot] = useState<GameProgress | null>(() => loadSavedProgress());
  const [progress, setProgress] = useState<GameProgress>(() => createInitialProgress(''));
  const [selectedItem, setSelectedItem] = useState<ItemId | null>(null);
  const [inspectItem, setInspectItem] = useState<ItemId | null>(null);
  const [zoomTarget, setZoomTarget] = useState<ZoomTarget>(null);
  const [message, setMessage] = useState<string>(
    '열람실의 물건들을 클릭해 탈출할 방법을 찾아보자.'
  );

  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() => loadAudioSettings());
  const [showNameModal, setShowNameModal] = useState(false);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showFlyerAlbum, setShowFlyerAlbum] = useState(false);

  // Sync audio settings to engine & localStorage
  useEffect(() => {
    soundEngine.updateSettings(audioSettings);
    try {
      localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(audioSettings));
    } catch {
      // ignore
    }
  }, [audioSettings]);

  // Track elapsed play time while actively playing
  useEffect(() => {
    if (screen !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setProgress((prev) => ({
        ...prev,
        elapsedSeconds: (prev.elapsedSeconds || 0) + 1,
      }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen]);

  // Persist active game progress to localStorage
  useEffect(() => {
    if (screen === 'PLAYING' || screen === 'ENDING') {
      try {
        localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(progress));
        setSavedSnapshot(progress);
      } catch {
        // ignore
      }
    }
  }, [progress, screen]);

  const handlePlaySfx = useCallback((sfx: SoundEffect) => {
    soundEngine.unlockAudio();
    soundEngine.playSfx(sfx);
  }, []);

  const handleStartNewGame = (playerName: string) => {
    soundEngine.unlockAudio();
    const fresh = createInitialProgress(playerName);
    setProgress(fresh);
    setSelectedItem(null);
    setInspectItem(null);
    setZoomTarget(null);
    setMessage('열람실의 물건들을 클릭해 탈출할 방법을 찾아보자.');
    setShowNameModal(false);
    setScreen('OPENING');
    try {
      localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(fresh));
      setSavedSnapshot(fresh);
    } catch {
      // ignore
    }
  };

  const handleContinueGame = () => {
    if (!savedSnapshot) return;
    soundEngine.unlockAudio();
    setProgress(savedSnapshot);
    setSelectedItem(null);
    setInspectItem(null);
    setZoomTarget(null);
    setMessage(`${savedSnapshot.playerName}님의 이전 탐색을 이어서 진행합니다.`);
    setScreen('PLAYING');
  };

  const handleCollectItem = useCallback(
    (item: ItemId, msg?: string) => {
      soundEngine.playSfx('pickup');
      setProgress((prev) => {
        if (prev.inventory.includes(item)) return prev;
        return {
          ...prev,
          inventory: [...prev.inventory, item],
          clicksCount: prev.clicksCount + 1,
        };
      });
      setMessage(msg || `${ITEMS[item].name}을(를) 획득했다.`);
    },
    []
  );

  const handleRemoveItem = useCallback((item: ItemId) => {
    setProgress((prev) => ({
      ...prev,
      inventory: prev.inventory.filter((id) => id !== item),
    }));
    setSelectedItem((prevSel) => (prevSel === item ? null : prevSel));
  }, []);

  const handleReplaceItem = useCallback(
    (oldItem: ItemId, newItem: ItemId, msg?: string) => {
      soundEngine.playSfx('unlock');
      setProgress((prev) => ({
        ...prev,
        inventory: prev.inventory.map((id) => (id === oldItem ? newItem : id)),
      }));
      setSelectedItem(newItem);
      if (msg) setMessage(msg);
    },
    []
  );

  const handleCombineItems = useCallback(
    (itemA: ItemId, itemB: ItemId, result: ItemId, msg: string) => {
      soundEngine.playSfx('unlock');
      setProgress((prev) => {
        const filtered = prev.inventory.filter((id) => id !== itemA && id !== itemB);
        return {
          ...prev,
          inventory: [...filtered, result],
        };
      });
      setInspectItem(result);
      setSelectedItem(result);
      setMessage(msg);
    },
    []
  );

  const handleCollectFlyer = useCallback((id: number) => {
    soundEngine.playSfx('flyer');
    setProgress((prev) => {
      if (prev.flyers.includes(id)) return prev;
      return {
        ...prev,
        flyers: [...prev.flyers, id].sort((a, b) => a - b),
        clicksCount: prev.clicksCount + 1,
      };
    });
    const info = FLYERS.find((f) => f.id === id);
    setMessage(
      info
        ? `행정법 찌라시 #${String(id).padStart(2, '0')} 발견! (${info.title.replace(/^행정법 찌라시 #\d+ · /, '')})`
        : `행정법 찌라시 #${String(id).padStart(2, '0')} 발견!`
    );
  }, []);

  const handleUpdateFlags = useCallback(
    (updater: (prev: GameProgress['flags']) => GameProgress['flags']) => {
      setProgress((prev) => ({
        ...prev,
        flags: updater(prev.flags),
        clicksCount: prev.clicksCount + 1,
      }));
    },
    []
  );

  const handleChangeRoom = useCallback((room: RoomId, dir: Direction = 'front') => {
    setZoomTarget(null);
    setProgress((prev) => ({
      ...prev,
      currentRoom: room,
      currentDirection: dir,
      clicksCount: prev.clicksCount + 1,
    }));
  }, []);

  const handleRotate = (delta: -1 | 1) => {
    handlePlaySfx('click');
    setMessage('');
    const dirs = ROOM_DIRECTIONS[progress.currentRoom];
    const currentIdx = dirs.indexOf(progress.currentDirection);
    const nextIdx = (currentIdx + delta + dirs.length) % dirs.length;
    setProgress((prev) => ({
      ...prev,
      currentDirection: dirs[nextIdx],
    }));
  };

  const handleZoomBack = () => {
    handlePlaySfx('click');
    setMessage('');
    if (zoomTarget === 'reading_civil_code' || zoomTarget === 'reading_leet') {
      setZoomTarget('reading_desk');
    } else if (zoomTarget === 'classroom_handout') {
      setZoomTarget('classroom_desk');
    } else if (zoomTarget === 'moot_judgment') {
      setZoomTarget('moot_judge_bench');
    } else {
      setZoomTarget(null);
    }
  };

  const sceneProps = {
    progress,
    selectedItem,
    zoomTarget,
    onSetZoom: setZoomTarget,
    onMessage: (msg: string) => {
      setProgress((prev) => ({ ...prev, clicksCount: prev.clicksCount + 1 }));
      setMessage(msg);
    },
    onPlaySfx: handlePlaySfx,
    onCollectItem: handleCollectItem,
    onRemoveItem: handleRemoveItem,
    onReplaceItem: handleReplaceItem,
    onCollectFlyer: handleCollectFlyer,
    onUpdateFlags: handleUpdateFlags,
    onChangeRoom: handleChangeRoom,
    onTriggerEnding: () => {
      setZoomTarget(null);
      setScreen('ENDING');
    },
  };

  const renderActiveRoom = () => {
    switch (progress.currentRoom) {
      case 'reading':
        return <ReadingRoomScene {...sceneProps} />;
      case 'corridor':
        return <CorridorScene {...sceneProps} />;
      case 'gym':
        return <GymScene {...sceneProps} />;
      case 'classroom':
        return <LectureHallScene {...sceneProps} />;
      case 'prof_office':
        return <ProfOfficeScene {...sceneProps} />;
      case 'moot_court':
        return <MootCourtScene {...sceneProps} />;
    }
  };

  const isPlaying = screen === 'PLAYING';

  return (
    <div
      className="min-h-screen w-full bg-[#EFE8DC] flex flex-col items-center justify-center p-2 sm:p-4"
      onClick={() => soundEngine.unlockAudio()}
    >
      {/* Unified Classic Game Frame */}
      <div className="w-full max-w-[1140px] bg-[#FAF6EE] border-2 border-[#5C534E] rounded-2xl shadow-lg overflow-hidden flex flex-col">
        {/* Slim Top Header Bar */}
        <header className="px-4 py-2.5 bg-[#EFE7D8] border-b-2 border-[#5C534E]/25 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-bold text-base text-[#3D3632] whitespace-nowrap">
              로스쿨 탈출하기
            </span>
            {isPlaying && (
              <>
                <span className="text-[#9E958E]">·</span>
                <span className="text-sm font-bold text-[#4F7D6D] whitespace-nowrap truncate">
                  {ROOM_NAMES[progress.currentRoom]} · {DIRECTION_NAMES[progress.currentDirection]}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isPlaying && (
              <button
                onClick={() => {
                  handlePlaySfx('click');
                  setShowFlyerAlbum(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#FFF8DF] hover:bg-[#FFF3C4] border border-[#5C534E]/40 text-xs font-bold text-[#3D3632] flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5 text-[#C98A5B]" />
                <span>행정법 찌라시</span>
                <span className="font-code">{progress.flyers.length}/20</span>
              </button>
            )}

            <button
              onClick={() => {
                handlePlaySfx('click');
                setShowSettings(true);
              }}
              className="p-1.5 rounded-lg bg-white hover:bg-[#FAF6EE] border border-[#5C534E]/35 text-[#4A423D] cursor-pointer"
              title="음악 및 효과음 설정"
              aria-label="음악 및 효과음 설정"
            >
              <Settings className="w-4 h-4" />
            </button>

            {screen !== 'TITLE' && (
              <button
                onClick={() => {
                  handlePlaySfx('click');
                  setZoomTarget(null);
                  setScreen('TITLE');
                }}
                className="p-1.5 rounded-lg bg-white hover:bg-[#FAF6EE] border border-[#5C534E]/35 text-[#4A423D] cursor-pointer"
                title="시작 화면으로"
                aria-label="시작 화면으로"
              >
                <Home className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {/* Main Game Area */}
        <div className={`flex flex-col ${isPlaying ? 'lg:flex-row' : ''}`}>
          {/* 4:3 Classic Viewport */}
          <div className="flex-1 bg-[#E5DDD0] flex flex-col items-center justify-center p-2 sm:p-3">
            <div className="relative w-full max-w-[820px] aspect-[4/3] bg-[#FAF6EE] border-2 border-[#5C534E] rounded-xl overflow-hidden shadow-inner">
              {screen === 'TITLE' && (
                <TitleScreen
                  savedPlayerName={savedSnapshot ? savedSnapshot.playerName : null}
                  onNewGame={() => setShowNameModal(true)}
                  onContinue={handleContinueGame}
                  onHowToPlay={() => setShowHowToPlay(true)}
                  onSettings={() => setShowSettings(true)}
                  onPlaySfx={handlePlaySfx}
                />
              )}

              {screen === 'OPENING' && (
                <OpeningScreen
                  playerName={progress.playerName}
                  onComplete={() => setScreen('PLAYING')}
                  onPlaySfx={handlePlaySfx}
                />
              )}

              {screen === 'PLAYING' && (
                <>
                  {renderActiveRoom()}

                  {/* Left / Right View Rotation Arrows (only when not zoomed) */}
                  {zoomTarget === null && (
                    <>
                      <button
                        onClick={() => handleRotate(-1)}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-10 h-14 rounded-xl bg-[#FAF6EE]/80 hover:bg-[#FAF6EE] border border-[#5C534E]/50 flex items-center justify-center text-[#3D3632] shadow-sm cursor-pointer transition-transform active:scale-95"
                        aria-label="왼쪽으로 시점 이동"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>

                      <button
                        onClick={() => handleRotate(1)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-10 h-14 rounded-xl bg-[#FAF6EE]/80 hover:bg-[#FAF6EE] border border-[#5C534E]/50 flex items-center justify-center text-[#3D3632] shadow-sm cursor-pointer transition-transform active:scale-95"
                        aria-label="오른쪽으로 시점 이동"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                    </>
                  )}

                  {/* Bottom Back Arrow when zoomed into an object */}
                  {zoomTarget !== null && (
                    <button
                      onClick={handleZoomBack}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-xl bg-[#FAF6EE]/92 hover:bg-white border-2 border-[#5C534E] text-xs font-bold text-[#3D3632] flex items-center gap-1.5 shadow-sm cursor-pointer transition-transform active:scale-95"
                    >
                      <ArrowDown className="w-4 h-4" />
                      <span>돌아가기</span>
                    </button>
                  )}
                </>
              )}

              {screen === 'ENDING' && (
                <EndingScreen
                  playerName={progress.playerName}
                  collectedFlyersCount={progress.flyers.length}
                  clicksCount={progress.clicksCount}
                  elapsedSeconds={progress.elapsedSeconds || 0}
                  onOpenFlyerAlbum={() => setShowFlyerAlbum(true)}
                  onContinueCollecting={() => {
                    setProgress((prev) => ({
                      ...prev,
                      currentRoom: 'corridor',
                      currentDirection: 'front',
                    }));
                    setScreen('PLAYING');
                    setMessage('남은 행정법 찌라시를 마저 찾아보자!');
                  }}
                  onReturnTitle={() => setScreen('TITLE')}
                  onPlaySfx={handlePlaySfx}
                />
              )}
            </div>

            {/* Classic Bottom Message Bar (During Play) */}
            {isPlaying && (
              <div className="w-full max-w-[820px] mt-2.5 bg-[#FFFDF8] border-2 border-[#5C534E]/50 rounded-xl px-4 py-2.5 min-h-[48px] flex items-center justify-between gap-3">
                <p className="text-sm text-[#3D3632] leading-snug">{message}</p>
                {selectedItem && (
                  <span className="text-xs font-bold text-[#4F7D6D] shrink-0 whitespace-nowrap">
                    선택됨: {ITEMS[selectedItem].name}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Right Inventory Strip (Neutral Style) */}
          {isPlaying && (
            <aside className="w-full lg:w-[230px] bg-[#F3ECE0] border-t-2 lg:border-t-0 lg:border-l-2 border-[#5C534E]/25 p-3 flex flex-col justify-between gap-3">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-1">
                  <span className="text-sm font-bold text-[#3D3632]">소지품</span>
                  <span className="text-xs font-code text-[#7A7069]">
                    {progress.inventory.length}개
                  </span>
                </div>

                {progress.inventory.length === 0 ? (
                  <div className="h-36 lg:h-64 rounded-xl border border-dashed border-[#5C534E]/25 flex items-center justify-center p-3 text-center">
                    <p className="text-xs text-[#8C827A] leading-relaxed">
                      아직 획득한 물건이 없습니다. 주변을 클릭해 보세요.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-2 gap-2 max-h-[380px] overflow-y-auto pr-0.5">
                    {progress.inventory.map((id) => {
                      const isSel = selectedItem === id;
                      return (
                        <button
                          key={id}
                          onClick={() => {
                            handlePlaySfx('click');
                            if (isSel) {
                              setSelectedItem(null);
                            } else {
                              setSelectedItem(id);
                              setMessage(`${ITEMS[id].name}: ${ITEMS[id].description}`);
                            }
                          }}
                          onDoubleClick={() => {
                            handlePlaySfx('click');
                            setInspectItem(id);
                          }}
                          className={`flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[#DDF0E9] border-[#4F7D6D] shadow-xs'
                              : 'bg-[#FAF6EE] border-[#5C534E]/25 hover:border-[#5C534E]/60'
                          }`}
                          title={ITEMS[id].name}
                        >
                          <ItemArt itemId={id} size={42} />
                          <span className="mt-1 text-[11px] font-bold text-[#3D3632] truncate w-full text-center">
                            {ITEMS[id].name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Inspect Selected Item Button */}
              <div className="space-y-2 pt-2 border-t border-[#5C534E]/15">
                <button
                  disabled={!selectedItem}
                  onClick={() => {
                    if (!selectedItem) return;
                    handlePlaySfx('click');
                    setInspectItem(selectedItem);
                  }}
                  className={`w-full py-2.5 px-3 rounded-xl border-2 text-sm font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    selectedItem
                      ? 'bg-[#CFE4F7] hover:bg-[#BBD7F2] border-[#5C534E] text-[#2B3745] cursor-pointer'
                      : 'bg-[#E6E0D6] border-[#9E958E]/40 text-[#9E958E] cursor-not-allowed'
                  }`}
                >
                  <Search className="w-4 h-4" />
                  <span>자세히 보기</span>
                </button>
                <p className="text-[11px] text-[#7A7069] text-center leading-snug">
                  아이템을 선택해 사용하거나 자세히 볼 수 있습니다.
                </p>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Modals */}
      {showNameModal && (
        <NameInputModal
          hasExistingSave={savedSnapshot !== null}
          onCancel={() => setShowNameModal(false)}
          onStart={handleStartNewGame}
          onPlaySfx={handlePlaySfx}
        />
      )}

      {showHowToPlay && (
        <HowToPlayModal
          onClose={() => setShowHowToPlay(false)}
          onPlaySfx={handlePlaySfx}
        />
      )}

      {showSettings && (
        <SettingsModal
          settings={audioSettings}
          onChange={setAudioSettings}
          onClose={() => setShowSettings(false)}
          onPlaySfx={handlePlaySfx}
        />
      )}

      {showFlyerAlbum && (
        <FlyerAlbumModal
          collectedFlyers={progress.flyers}
          onClose={() => setShowFlyerAlbum(false)}
          onPlaySfx={handlePlaySfx}
        />
      )}

      {inspectItem && (
        <ItemInspectModal
          itemId={inspectItem}
          inventory={progress.inventory}
          flyers={progress.flyers}
          onClose={() => setInspectItem(null)}
          onPlaySfx={handlePlaySfx}
          onMessage={setMessage}
          onCollectFlyer={handleCollectFlyer}
          onCombine={handleCombineItems}
        />
      )}
    </div>
  );
}
