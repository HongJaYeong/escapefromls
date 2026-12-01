import React, { useState } from 'react';
import { RoomSceneProps } from './RoomProps';
import { FlyerPaper } from '../common/FlyerPaper';

export const GymScene: React.FC<RoomSceneProps> = ({
  progress,
  zoomTarget,
  onSetZoom,
  onMessage,
  onPlaySfx,
  onCollectItem,
  onCollectFlyer,
  onUpdateFlags,
  onChangeRoom,
}) => {
  const { flags, flyers, playerName } = progress;
  const dir = progress.currentDirection;
  const stroke = '#5C534E';

  // For click-to-select + click-slot AND drag-and-drop in the Dumbbell Rack zoom
  const [selectedDumbbell, setSelectedDumbbell] = useState<{
    weight: number;
    from: 'tray' | 'rack';
    slotIdx?: number;
  } | null>(null);

  const checkSolved = (nextRack: (number | null)[]) => {
    return (
      nextRack[0] === 8 &&
      nextRack[1] === 2 &&
      nextRack[2] === 6 &&
      nextRack[3] === 4
    );
  };

  const moveDumbbellToRack = (
    weight: number,
    from: 'tray' | 'rack',
    fromSlotIdx: number | undefined,
    toSlotIdx: number
  ) => {
    if (flags.gymRackSolved) return;
    onPlaySfx('click');

    const nextRack = [...flags.gymRack];
    let nextTray = [...flags.gymTray];
    const targetOccupant = nextRack[toSlotIdx];

    if (from === 'tray') {
      nextTray = nextTray.filter((w) => w !== weight);
      if (targetOccupant !== null) {
        nextTray.push(targetOccupant);
      }
      nextRack[toSlotIdx] = weight;
    } else if (from === 'rack' && fromSlotIdx !== undefined) {
      nextRack[fromSlotIdx] = targetOccupant;
      nextRack[toSlotIdx] = weight;
    }

    const solved = checkSolved(nextRack);
    onUpdateFlags((f) => ({
      ...f,
      gymRack: nextRack,
      gymTray: nextTray,
      gymRackSolved: solved,
      gymDumbbellLifted: f.gymDumbbellLifted || weight === 8,
    }));

    setSelectedDumbbell(null);

    if (solved) {
      onPlaySfx('unlock');
      onMessage('철컥! 거치대에서 작은 기계음이 나더니 아래쪽 숨겨진 수납함이 열렸다!');
    }
  };

  const moveDumbbellToTray = (weight: number, fromSlotIdx: number) => {
    if (flags.gymRackSolved) return;
    onPlaySfx('click');
    const nextRack = [...flags.gymRack];
    nextRack[fromSlotIdx] = null;
    const nextTray = [...flags.gymTray, weight];
    onUpdateFlags((f) => ({
      ...f,
      gymRack: nextRack,
      gymTray: nextTray,
    }));
    setSelectedDumbbell(null);
  };

  const renderDumbbell = (
    weight: number,
    cx: number,
    cy: number,
    scale = 1,
    isSelected = false,
    onClick?: () => void,
    draggableFrom?: { from: 'tray' | 'rack'; slotIdx?: number }
  ) => {
    const colorMap: Record<number, string> = {
      2: '#B9E2D0',
      4: '#CFE4F7',
      6: '#DFD5EC',
      8: '#F3C7CB',
    };
    const plateH = 22 + weight * 1.8;
    const plateW = 10 + weight * 0.7;

    return (
      <g
        transform={`translate(${cx}, ${cy}) scale(${scale})`}
        className="cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onClick?.();
        }}
        onPointerDown={() => {
          if (draggableFrom && !flags.gymRackSolved) {
            setSelectedDumbbell({
              weight,
              from: draggableFrom.from,
              slotIdx: draggableFrom.slotIdx,
            });
          }
        }}
      >
        {/* Handle bar */}
        <rect x="-22" y="-4" width="44" height="8" rx="3" fill="#D4D8DD" stroke={isSelected ? '#3B82F6' : stroke} strokeWidth={isSelected ? 2.8 : 2} />
        {/* Left & Right weight plates */}
        <rect x={-22 - plateW} y={-plateH / 2} width={plateW} height={plateH} rx="4" fill={colorMap[weight]} stroke={isSelected ? '#3B82F6' : stroke} strokeWidth={isSelected ? 2.8 : 2} />
        <rect x={22} y={-plateH / 2} width={plateW} height={plateH} rx="4" fill={colorMap[weight]} stroke={isSelected ? '#3B82F6' : stroke} strokeWidth={isSelected ? 2.8 : 2} />
        {/* Weight Label */}
        <rect x="-13" y="-9" width="26" height="18" rx="4" fill="#FAF7F0" stroke={stroke} strokeWidth="1.2" />
        <text x="0" y="4" textAnchor="middle" fontSize="11" fill="#3D3632" fontWeight="bold" className="font-code">
          {weight}kg
        </text>
      </g>
    );
  };

  // ZOOMED VIEWS
  if (zoomTarget === 'gym_rack') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#E3EFF8" />
        {/* Rack Base */}
        <rect x="85" y="105" width="630" height="270" rx="14" fill="#F6F8FA" stroke={stroke} strokeWidth="3" />
        <text x="400" y="142" textAnchor="middle" fontSize="18" fill="#3D3632" fontWeight="bold">
          특수 덤벨 거치대
        </text>
        <text x="400" y="165" textAnchor="middle" fontSize="12.5" fill="#6B7280">
          덤벨을 클릭하거나 끌어다 4개의 빈자리에 올바르게 배치하세요.
        </text>

        {/* 4 Rack Slots */}
        {[0, 1, 2, 3].map((slotIdx) => {
          const sx = 125 + slotIdx * 145;
          const weight = flags.gymRack[slotIdx];
          const isSelected = selectedDumbbell?.from === 'rack' && selectedDumbbell.slotIdx === slotIdx;

          return (
            <g
              key={slotIdx}
              className="cursor-pointer"
              onClick={() => {
                if (flags.gymRackSolved) return;
                if (selectedDumbbell) {
                  if (selectedDumbbell.from === 'rack' && selectedDumbbell.slotIdx === slotIdx) {
                    setSelectedDumbbell(null);
                  } else {
                    moveDumbbellToRack(
                      selectedDumbbell.weight,
                      selectedDumbbell.from,
                      selectedDumbbell.slotIdx,
                      slotIdx
                    );
                  }
                } else if (weight !== null) {
                  onPlaySfx('click');
                  setSelectedDumbbell({ weight, from: 'rack', slotIdx });
                }
              }}
              onPointerUp={() => {
                if (
                  selectedDumbbell &&
                  (selectedDumbbell.from !== 'rack' || selectedDumbbell.slotIdx !== slotIdx)
                ) {
                  moveDumbbellToRack(
                    selectedDumbbell.weight,
                    selectedDumbbell.from,
                    selectedDumbbell.slotIdx,
                    slotIdx
                  );
                }
              }}
            >
              <rect
                x={sx}
                y="185"
                width="115"
                height="96"
                rx="10"
                fill={isSelected ? '#DCECFB' : '#E7EDF3'}
                stroke={isSelected ? '#3B82F6' : stroke}
                strokeWidth="2"
                strokeDasharray={weight === null ? '5 4' : undefined}
              />
              <text x={sx + 57} y="270" textAnchor="middle" fontSize="12" fill="#7B848E">
                {slotIdx + 1}번 자리
              </text>
              {weight !== null &&
                renderDumbbell(weight, sx + 57, 224, 1.05, isSelected, () => {
                  if (flags.gymRackSolved) return;
                  if (selectedDumbbell) {
                    if (selectedDumbbell.from === 'rack' && selectedDumbbell.slotIdx === slotIdx) {
                      setSelectedDumbbell(null);
                    } else {
                      moveDumbbellToRack(
                        selectedDumbbell.weight,
                        selectedDumbbell.from,
                        selectedDumbbell.slotIdx,
                        slotIdx
                      );
                    }
                  } else {
                    onPlaySfx('click');
                    setSelectedDumbbell({ weight, from: 'rack', slotIdx });
                  }
                })}
            </g>
          );
        })}

        {/* Hidden Compartment underneath the Rack */}
        <g
          className="cursor-pointer"
          onClick={() => {
            if (!flags.gymRackSolved) {
              onPlaySfx('click');
              onMessage('단단히 닫혀 있는 숨겨진 수납함이다.');
            } else if (!flags.gymCardTaken) {
              onUpdateFlags((f) => ({ ...f, gymCardTaken: true }));
              onCollectItem('classroom_card', '수납함 안에서 강의실 출입카드를 획득했다!');
            } else {
              onPlaySfx('click');
              onMessage('수납함 안은 비어 있다.');
            }
          }}
        >
          <rect x="260" y="302" width="280" height="58" rx="8" fill={flags.gymRackSolved ? '#485665' : '#D4DCE3'} stroke={stroke} strokeWidth="2.5" />
          {!flags.gymRackSolved ? (
            <text x="400" y="336" textAnchor="middle" fontSize="14" fill="#636D77" fontWeight="bold">
              수납함 (잠김)
            </text>
          ) : !flags.gymCardTaken ? (
            <g>
              <rect x="352" y="313" width="96" height="36" rx="4" fill="#CFE4F7" stroke="#FAF6EE" strokeWidth="2" />
              <rect x="362" y="320" width="16" height="20" rx="2" fill="#FAF6EE" />
              <rect x="386" y="323" width="46" height="5" rx="1" fill="#7DA8D6" />
              <rect x="386" y="333" width="34" height="4" rx="1" fill="#9BBCE0" />
            </g>
          ) : null}
        </g>

        {/* Floor Tray for unplaced Dumbbells + Flyer #09 underneath */}
        <rect
          x="105"
          y="415"
          width="590"
          height="118"
          rx="12"
          fill="#D4E2EE"
          stroke={stroke}
          strokeWidth="2.5"
          onClick={() => {
            if (selectedDumbbell?.from === 'rack' && selectedDumbbell.slotIdx !== undefined) {
              moveDumbbellToTray(selectedDumbbell.weight, selectedDumbbell.slotIdx);
            }
          }}
        />
        <text x="400" y="438" textAnchor="middle" fontSize="13" fill="#5D6773">
          매트 바닥 (여기를 클릭하면 선택한 거치대 덤벨을 내려놓을 수 있습니다)
        </text>

        {/* Flyer #09 under the 8kg spot on the tray */}
        {(flags.gymDumbbellLifted || !flags.gymTray.includes(8)) && (
          <FlyerPaper
            x={555}
            y={465}
            rotate={10}
            scale={1.3}
            collected={flyers.includes(9)}
            onClick={() => onCollectFlyer(9)}
          />
        )}

        {flags.gymTray.map((weight) => {
          const orderIdx = [2, 4, 6, 8].indexOf(weight);
          const tx = 185 + orderIdx * 135;
          const isSelected = selectedDumbbell?.from === 'tray' && selectedDumbbell.weight === weight;
          return (
            <React.Fragment key={weight}>
              {renderDumbbell(weight, tx, 480, 1.05, isSelected, () => {
                if (flags.gymRackSolved) return;
                onPlaySfx('click');
                if (isSelected) {
                  setSelectedDumbbell(null);
                } else {
                  setSelectedDumbbell({ weight, from: 'tray' });
                }
              })}
            </React.Fragment>
          );
        })}
      </svg>
    );
  }

  if (zoomTarget === 'gym_log') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#DCE9F5" />
        <rect x="165" y="70" width="470" height="445" rx="10" fill="#FFFDF8" stroke={stroke} strokeWidth="3" />
        <rect x="350" y="54" width="100" height="28" rx="5" fill="#B8D4EA" stroke={stroke} strokeWidth="2" />
        <text x="400" y="135" textAnchor="middle" fontSize="24" fill="#3D3632" fontWeight="bold">
          운동 기록표
        </text>
        <line x1="215" y1="158" x2="585" y2="158" stroke="#D5DFE8" strokeWidth="2" />
        <rect x="215" y="195" width="370" height="240" rx="8" fill="#F2F7FB" stroke="#C5D5E4" strokeWidth="1.5" />
        <text x="400" y="255" textAnchor="middle" fontSize="20" fill="#3D3632" fontWeight="bold">
          "가장 무거운 것은 맨 왼쪽."
        </text>
        <text x="400" y="315" textAnchor="middle" fontSize="20" fill="#3D3632" fontWeight="bold">
          "2kg의 바로 오른쪽에는 6kg."
        </text>
        <text x="400" y="375" textAnchor="middle" fontSize="20" fill="#3D3632" fontWeight="bold">
          "4kg은 맨 오른쪽."
        </text>
      </svg>
    );
  }

  if (zoomTarget === 'gym_mirror') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#DAEAF6" />
        {/* Mirror Frame */}
        <rect x="190" y="40" width="420" height="510" rx="12" fill="#D5B895" stroke={stroke} strokeWidth="3" />
        {/* Mirror Glass */}
        <rect
          x="212"
          y="62"
          width="376"
          height="466"
          rx="6"
          fill="#E8F4FC"
          stroke={stroke}
          strokeWidth="2"
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onMessage(`${playerName}. 어딘가 지쳐 보인다.`);
          }}
        />
        {/* Subtle Glass Reflections */}
        <line x1="250" y1="100" x2="335" y2="185" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
        <line x1="260" y1="135" x2="315" y2="190" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.5" />

        {/* Hidden Flyer #11 behind peeling corner */}
        {flags.gymMirrorPeeled && (
          <FlyerPaper
            x={518}
            y={465}
            rotate={-20}
            scale={1.4}
            collected={flyers.includes(11)}
            onClick={() => onCollectFlyer(11)}
          />
        )}

        {/* Peeling corner at bottom right of mirror */}
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            if (!flags.gymMirrorPeeled) {
              onUpdateFlags((f) => ({ ...f, gymMirrorPeeled: true }));
              onMessage('거울의 들뜬 모서리를 살짝 들췄다.');
            }
          }}
        >
          {!flags.gymMirrorPeeled ? (
            <polygon points="540,528 588,528 588,480" fill="#B8D4E8" stroke={stroke} strokeWidth="2" />
          ) : (
            <polygon points="530,528 588,470 545,470" fill="#C7DFEF" stroke={stroke} strokeWidth="2" />
          )}
        </g>
      </svg>
    );
  }

  if (zoomTarget === 'gym_towels') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#E3EFF8" />
        <rect x="80" y="380" width="640" height="170" rx="8" fill="#E2C7A6" stroke={stroke} strokeWidth="2.5" />

        {/* Bottom Folded Towel */}
        <rect x="210" y="310" width="380" height="80" rx="20" fill="#FAF6EE" stroke={stroke} strokeWidth="2.5" />
        <path d="M235 350 L565 350" stroke="#D8D2C5" strokeWidth="2" />

        {/* Hidden Flyer #12 between towels */}
        {flags.gymTowelMoved && (
          <FlyerPaper
            x={365}
            y={280}
            rotate={8}
            scale={1.8}
            collected={flyers.includes(12)}
            onClick={() => onCollectFlyer(12)}
          />
        )}

        {/* Top Folded Towel (lifts aside when clicked) */}
        <g
          transform={`translate(${flags.gymTowelMoved ? 165 : 0}, ${flags.gymTowelMoved ? -25 : 0}) rotate(${flags.gymTowelMoved ? 12 : 0} 400 265)`}
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            if (!flags.gymTowelMoved) {
              onUpdateFlags((f) => ({ ...f, gymTowelMoved: true }));
              onMessage('위에 놓인 수건을 들어 올렸다.');
            } else {
              onMessage('깨끗하게 개켜진 수건이다.');
            }
          }}
        >
          <rect x="220" y="232" width="360" height="78" rx="20" fill="#CBEADF" stroke={stroke} strokeWidth="2.5" />
          <path d="M245 270 L555 270" stroke="#A5D2C1" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  // ROOM DIRECTION VIEWS
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full select-none">
      {/* Wall & Floor */}
      <rect x="0" y="0" width="800" height="440" fill="#DAEAF7" />
      <rect x="0" y="440" width="800" height="160" fill="#DFE4EA" />
      <line x1="0" y1="440" x2="800" y2="440" stroke={stroke} strokeWidth="2.5" />
      <rect x="0" y="424" width="800" height="16" fill="#C4D4E3" stroke={stroke} strokeWidth="1.5" />

      {dir === 'front' && (
        <g>
          {/* Workout Log on Wall */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('gym_log');
            }}
          >
            <rect x="115" y="120" width="140" height="175" rx="6" fill="#FFFDF8" stroke={stroke} strokeWidth="2.5" />
            <rect x="155" y="108" width="60" height="18" rx="3" fill="#B8D4EA" stroke={stroke} strokeWidth="1.5" />
            <text x="185" y="158" textAnchor="middle" fontSize="14" fill="#3D3632" fontWeight="bold">운동 기록표</text>
            <line x1="135" y1="180" x2="235" y2="180" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="135" y1="205" x2="230" y2="205" stroke="#94A3B8" strokeWidth="2" />
            <line x1="135" y1="228" x2="225" y2="228" stroke="#94A3B8" strokeWidth="2" />
            <line x1="135" y1="251" x2="220" y2="251" stroke="#94A3B8" strokeWidth="2" />
          </g>

          {/* Special Dumbbell Rack */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('gym_rack');
            }}
          >
            <rect x="310" y="210" width="380" height="170" rx="10" fill="#F6F8FA" stroke={stroke} strokeWidth="2.5" />
            <rect x="330" y="235" width="340" height="75" rx="6" fill="#E3EBF2" stroke={stroke} strokeWidth="2" />
            {/* Mini preview of placed dumbbells */}
            {flags.gymRack.map((w, idx) =>
              w !== null ? (
                <React.Fragment key={idx}>
                  {renderDumbbell(w, 375 + idx * 84, 272, 0.72)}
                </React.Fragment>
              ) : (
                <rect key={idx} x={347 + idx * 84} y="252" width="56" height="40" rx="5" fill="#D5E0EB" stroke={stroke} strokeWidth="1.2" strokeDasharray="3 3" />
              )
            )}
            {/* Compartment underneath */}
            <rect x="425" y="325" width="150" height="38" rx="5" fill={flags.gymRackSolved ? '#485665' : '#D4DCE3'} stroke={stroke} strokeWidth="2" />
          </g>

          {/* Floor Mat with Dumbbells & Flyer #09 */}
          <rect x="295" y="455" width="420" height="75" rx="12" fill="#C4DBEE" stroke={stroke} strokeWidth="2" />
          {(flags.gymDumbbellLifted || !flags.gymTray.includes(8)) && (
            <FlyerPaper
              x={622}
              y={478}
              rotate={12}
              scale={1}
              collected={flyers.includes(9)}
              onClick={() => onCollectFlyer(9)}
            />
          )}
          {flags.gymTray.map((weight) => {
            const idx = [2, 4, 6, 8].indexOf(weight);
            return (
              <React.Fragment key={weight}>
                {renderDumbbell(weight, 358 + idx * 92, 492, 0.78, false, () => {
                  onPlaySfx('click');
                  onSetZoom('gym_rack');
                })}
              </React.Fragment>
            );
          })}
        </g>
      )}

      {dir === 'right' && (
        <g>
          {/* Full-length Mirror */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('gym_mirror');
            }}
          >
            <rect x="105" y="95" width="175" height="345" rx="8" fill="#D5B895" stroke={stroke} strokeWidth="2.5" />
            <rect x="118" y="108" width="149" height="319" rx="4" fill="#E8F4FC" stroke={stroke} strokeWidth="2" />
            <line x1="140" y1="145" x2="185" y2="190" stroke="#FFFFFF" strokeWidth="4" opacity="0.65" strokeLinecap="round" />
            <polygon points="245,427 267,427 267,405" fill="#B8D4E8" stroke={stroke} strokeWidth="1.2" />
          </g>

          {/* Bench Press */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('무거운 법전 대신 바벨을 드는 곳이다. 오늘은 쉬는 게 좋겠다.');
            }}
          >
            <rect x="345" y="255" width="14" height="145" fill="#9AA5B1" stroke={stroke} strokeWidth="2" />
            <rect x="495" y="255" width="14" height="145" fill="#9AA5B1" stroke={stroke} strokeWidth="2" />
            <line x1="320" y1="275" x2="535" y2="275" stroke="#5C534E" strokeWidth="6" strokeLinecap="round" />
            <rect x="314" y="252" width="14" height="46" rx="3" fill="#B8C4D0" stroke={stroke} strokeWidth="2" />
            <rect x="526" y="252" width="14" height="46" rx="3" fill="#B8C4D0" stroke={stroke} strokeWidth="2" />
            <rect x="360" y="345" width="135" height="24" rx="6" fill="#B9D8F0" stroke={stroke} strokeWidth="2" />
            <rect x="378" y="369" width="14" height="71" fill="#9AA5B1" stroke={stroke} strokeWidth="2" />
            <rect x="462" y="369" width="14" height="71" fill="#9AA5B1" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Bench with Folded Towels */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('gym_towels');
            }}
          >
            <rect x="580" y="360" width="145" height="22" rx="4" fill="#E2C7A6" stroke={stroke} strokeWidth="2" />
            <rect x="595" y="382" width="14" height="58" fill="#C9A882" stroke={stroke} strokeWidth="2" />
            <rect x="695" y="382" width="14" height="58" fill="#C9A882" stroke={stroke} strokeWidth="2" />
            <rect x="615" y="340" width="76" height="20" rx="6" fill="#FAF6EE" stroke={stroke} strokeWidth="1.8" />
            <rect x="618" y="321" width="70" height="19" rx="6" fill="#CBEADF" stroke={stroke} strokeWidth="1.8" />
          </g>

          {/* Scale on floor */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('체중계다. 시험기간 호식이 세마리 치킨의 무게는 측정하지 않기로 했다.');
            }}
          >
            <rect x="295" y="475" width="75" height="45" rx="8" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
            <rect x="315" y="483" width="35" height="14" rx="2" fill="#CBEADF" stroke={stroke} strokeWidth="1.2" />
          </g>
        </g>
      )}

      {dir === 'left' && (
        <g>
          {/* Door back to Central Corridor */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onChangeRoom('corridor', 'right');
              onMessage('중앙 복도로 나왔다.');
            }}
          >
            <rect x="115" y="95" width="175" height="345" rx="4" fill="#CFE4F7" stroke={stroke} strokeWidth="3" />
            <rect x="130" y="110" width="145" height="330" fill="#E3F0FA" stroke={stroke} strokeWidth="2" />
            <circle cx="252" cy="285" r="8" fill="#D4C5B2" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Gym Locker (Openable -> Flyer #10 inside) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              if (!flags.gymLockerOpen) {
                onUpdateFlags((f) => ({ ...f, gymLockerOpen: true }));
                onMessage('사물함 문을 열었다.');
              } else {
                onMessage('비어 있는 체력단련실 사물함이다.');
              }
            }}
          >
            <rect x="355" y="135" width="145" height="305" rx="6" fill="#B9D8F0" stroke={stroke} strokeWidth="2.5" />
            {!flags.gymLockerOpen ? (
              <g>
                <rect x="368" y="148" width="119" height="279" rx="4" fill="#CFE4F7" stroke={stroke} strokeWidth="2" />
                <rect x="385" y="170" width="85" height="8" rx="3" fill={stroke} opacity="0.3" />
                <rect x="385" y="185" width="85" height="8" rx="3" fill={stroke} opacity="0.3" />
                <circle cx="470" cy="288" r="5" fill="#FAF6EE" stroke={stroke} strokeWidth="1.5" />
              </g>
            ) : (
              <g>
                <rect x="368" y="148" width="119" height="279" rx="4" fill="#6F869E" stroke={stroke} strokeWidth="2" />
                <rect x="368" y="295" width="119" height="10" fill="#B9D8F0" stroke={stroke} strokeWidth="1.5" />
                <FlyerPaper
                  x={415}
                  y={264}
                  rotate={-6}
                  scale={1.15}
                  collected={flyers.includes(10)}
                  onClick={() => onCollectFlyer(10)}
                />
              </g>
            )}
          </g>

          {/* Stationary Exercise Bike */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('유산소 운동 기구다. 페달을 밟아도 졸업이 가까워지진 않는다.');
            }}
          >
            <rect x="545" y="425" width="145" height="15" rx="6" fill="#9AA5B1" stroke={stroke} strokeWidth="2" />
            <circle cx="645" cy="365" r="42" fill="#DFD5EC" stroke={stroke} strokeWidth="2.5" />
            <circle cx="645" cy="365" r="16" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
            <line x1="645" y1="365" x2="585" y2="335" stroke={stroke} strokeWidth="6" strokeLinecap="round" />
            <line x1="585" y1="335" x2="575" y2="425" stroke={stroke} strokeWidth="6" strokeLinecap="round" />
            <rect x="562" y="325" width="38" height="12" rx="5" fill="#5C534E" />
            <line x1="645" y1="325" x2="665" y2="265" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
            <path d="M645 265 L685 265" stroke={stroke} strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      )}
    </svg>
  );
};
