import React, { useState } from 'react';
import { RoomSceneProps } from './RoomProps';
import { FlyerPaper } from '../common/FlyerPaper';

export const LectureHallScene: React.FC<RoomSceneProps> = ({
  progress,
  selectedItem,
  zoomTarget,
  onSetZoom,
  onMessage,
  onPlaySfx,
  onCollectItem,
  onCollectFlyer,
  onUpdateFlags,
  onChangeRoom,
}) => {
  const { flags, flyers } = progress;
  const dir = progress.currentDirection;
  const stroke = '#5C534E';

  const [lecternCode, setLecternCode] = useState<string>('');
  const [handoutPage, setHandoutPage] = useState<number>(0);
  const [clockFlipped, setClockFlipped] = useState<boolean>(false);
  const [clockClicks, setClockClicks] = useState<number>(0);
  const [selectedCardIdx, setSelectedCardIdx] = useState<number | null>(null);

  const handleLecternDigit = (d: string) => {
    onPlaySfx('keypad');
    if (lecternCode.length >= 3) return;
    setLecternCode((p) => p + d);
  };

  const handleLecternSubmit = () => {
    if (lecternCode === '725') {
      onPlaySfx('unlock');
      onUpdateFlags((f) => ({ ...f, classroomLecternOpen: true }));
      onMessage('철컥! 교탁 수납함의 잠금이 해제되었다.');
      setLecternCode('');
    } else {
      onPlaySfx('error');
      onMessage('비밀번호가 맞지 않는다.');
      setLecternCode('');
    }
  };

  const handleTurnOnProjector = () => {
    if (flags.classroomProjectorOn) {
      onPlaySfx('click');
      onSetZoom('classroom_projector');
      return;
    }
    if (selectedItem === 'remote_working') {
      onPlaySfx('unlock');
      onUpdateFlags((f) => ({ ...f, classroomProjectorOn: true }));
      onMessage('삐빅! 빔프로젝터가 켜지며 스크린에 강의자료가 비춰졌다.');
      onSetZoom('classroom_projector');
    } else if (selectedItem === 'remote_empty') {
      onPlaySfx('error');
      onMessage('리모컨이 작동하지 않는다. 인벤토리에서 리모컨을 자세히 살펴보자.');
    } else {
      onPlaySfx('click');
      onMessage('천장에 빔프로젝터가 달려 있다. 리모컨으로 켤 수 있을 것 같다.');
    }
  };

  // ZOOMED VIEWS
  if (zoomTarget === 'classroom_projector') {
    const cards = flags.classroomCardOrder;
    const cardNums: Record<string, string> = { 조리: '5', 법률: '7', 관습법: '2' };
    const cardColors: Record<string, string> = {
      조리: '#F5E4B8',
      법률: '#CBEADF',
      관습법: '#D5E5F7',
    };

    const handleCardClick = (idx: number) => {
      onPlaySfx('click');
      if (selectedCardIdx === null) {
        setSelectedCardIdx(idx);
      } else if (selectedCardIdx === idx) {
        setSelectedCardIdx(null);
      } else {
        const next = [...cards];
        const tmp = next[selectedCardIdx];
        next[selectedCardIdx] = next[idx];
        next[idx] = tmp;
        onUpdateFlags((f) => ({ ...f, classroomCardOrder: next }));
        setSelectedCardIdx(null);
        if (next[0] === '법률' && next[1] === '관습법' && next[2] === '조리') {
          onMessage('법률(7) → 관습법(2) → 조리(5). 민법 제1조의 적용 순서가 딱 맞아떨어진다!');
        }
      }
    };

    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#EAE2D3" />
        {/* Screen Canvas */}
        <rect x="75" y="45" width="650" height="335" rx="8" fill={flags.classroomProjectorOn ? '#FFFDF8' : '#E5E7EB'} stroke={stroke} strokeWidth="3" />
        <rect x="65" y="38" width="670" height="16" rx="4" fill="#9AA5B1" stroke={stroke} strokeWidth="2" />

        {!flags.classroomProjectorOn ? (
          <g className="cursor-pointer" onClick={handleTurnOnProjector}>
            <text x="400" y="215" textAnchor="middle" fontSize="18" fill="#6B7280">
              프로젝터 전원이 꺼져 있다.
            </text>
            <text x="400" y="245" textAnchor="middle" fontSize="14" fill="#9CA3AF">
              (작동하는 리모컨을 선택한 뒤 클릭하세요)
            </text>
          </g>
        ) : (
          <g>
            <rect x="95" y="68" width="610" height="292" rx="4" fill="#FAF8F0" stroke="#D5DCE4" strokeWidth="1.5" />
            <text x="400" y="112" textAnchor="middle" fontSize="16" fill="#6B7280">
              민법총칙 제1강 · 민법의 법원
            </text>
            <line x1="150" y1="130" x2="650" y2="130" stroke="#D5DFE8" strokeWidth="2" />
            <text x="400" y="182" textAnchor="middle" fontSize="24" fill="#3D3632" className="font-legal font-bold">
              제1조(법원)
            </text>
            <text x="400" y="232" textAnchor="middle" fontSize="19" fill="#4A423D" className="font-legal">
              민사에 관하여 법률에 규정이 없으면
            </text>
            <text x="400" y="268" textAnchor="middle" fontSize="19" fill="#4A423D" className="font-legal">
              관습법에 의하고 관습법이 없으면 조리에 의한다.
            </text>
            <text x="400" y="325" textAnchor="middle" fontSize="13.5" fill="#7D8894">
              아래 세 장의 카드를 클릭해 순서대로 배열해 볼 수 있습니다.
            </text>
          </g>
        )}

        {/* Three Cards below the Screen (only active/meaningful when Projector is ON) */}
        {flags.classroomProjectorOn &&
          cards.map((label, idx) => {
            const cx = 175 + idx * 165;
            const isSel = selectedCardIdx === idx;
            return (
              <g
                key={label}
                className="cursor-pointer"
                onClick={() => handleCardClick(idx)}
              >
                <rect
                  x={cx}
                  y="412"
                  width="125"
                  height="118"
                  rx="10"
                  fill={cardColors[label]}
                  stroke={isSel ? '#3B82F6' : stroke}
                  strokeWidth={isSel ? 3.5 : 2.5}
                />
                <text x={cx + 62} y="454" textAnchor="middle" fontSize="18" fill="#3D3632" fontWeight="bold">
                  {label}
                </text>
                <line x1={cx + 22} y1="470" x2={cx + 102} y2="470" stroke={stroke} strokeWidth="1.2" opacity="0.3" />
                <text x={cx + 62} y="510" textAnchor="middle" fontSize="34" fill="#3D3632" className="font-code font-bold">
                  {cardNums[label]}
                </text>
              </g>
            );
          })}
      </svg>
    );
  }

  if (zoomTarget === 'classroom_lectern') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#F2E7D5" />
        {/* Lectern Body */}
        <rect x="170" y="70" width="460" height="465" rx="10" fill="#E3C7A4" stroke={stroke} strokeWidth="3" />
        <rect x="150" y="55" width="500" height="40" rx="6" fill="#D4B28C" stroke={stroke} strokeWidth="2.5" />

        {/* Remote on Top (if not taken) */}
        {!flags.classroomRemoteTaken && (
          <g
            className="cursor-pointer"
            onClick={() => {
              onUpdateFlags((f) => ({ ...f, classroomRemoteTaken: true }));
              onCollectItem('remote_empty', '교탁 위에서 리모컨을 획득했다.');
            }}
          >
            <rect x="520" y="34" width="76" height="22" rx="5" fill="#E6E2DA" stroke={stroke} strokeWidth="2" />
            <circle cx="534" cy="45" r="3" fill="#E5989B" />
            <rect x="546" y="41" width="14" height="8" rx="1.5" fill="#B8D4E8" />
          </g>
        )}

        {/* Locked Lectern Compartment (725) */}
        <rect x="215" y="130" width="370" height="240" rx="8" fill="#FAF4E8" stroke={stroke} strokeWidth="2.5" />
        {!flags.classroomLecternOpen ? (
          <g>
            <text x="400" y="168" textAnchor="middle" fontSize="17" fill="#4A423D" fontWeight="bold">
              교탁 수납함 (3자리 잠금)
            </text>
            <rect x="330" y="182" width="140" height="38" rx="6" fill="#2F3B36" stroke={stroke} strokeWidth="2" />
            <text x="400" y="209" textAnchor="middle" fontSize="24" fill="#9BF0C7" className="font-code font-bold tracking-widest">
              {lecternCode.padEnd(3, '-')}
            </text>

            {/* Digits */}
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '확인'].map((btn, idx) => {
              const col = idx % 6;
              const row = Math.floor(idx / 6);
              const bx = 240 + col * 54;
              const by = 236 + row * 54;
              const isAction = btn === 'C' || btn === '확인';
              return (
                <g
                  key={btn}
                  className="cursor-pointer"
                  onClick={() => {
                    if (btn === 'C') {
                      onPlaySfx('click');
                      setLecternCode('');
                    } else if (btn === '확인') {
                      handleLecternSubmit();
                    } else {
                      handleLecternDigit(btn);
                    }
                  }}
                >
                  <rect
                    x={bx}
                    y={by}
                    width="46"
                    height="44"
                    rx="7"
                    fill={btn === 'C' ? '#F2C8CB' : btn === '확인' ? '#B2E2CC' : '#E8E2D6'}
                    stroke={stroke}
                    strokeWidth="1.8"
                  />
                  <text
                    x={bx + 23}
                    y={by + 28}
                    textAnchor="middle"
                    fontSize={isAction ? 13 : 18}
                    fill="#3D3632"
                    fontWeight="bold"
                    className={isAction ? '' : 'font-code'}
                  >
                    {btn}
                  </text>
                </g>
              );
            })}
          </g>
        ) : (
          <g>
            <rect x="230" y="145" width="340" height="210" rx="6" fill="#63584C" stroke={stroke} strokeWidth="2" />
            {!flags.classroomLaptopTaken && (
              <g
                className="cursor-pointer"
                onClick={() => {
                  onUpdateFlags((f) => ({ ...f, classroomLaptopTaken: true }));
                  onCollectItem('laptop_dead', '교탁 수납함에서 노트북을 획득했다! (배터리가 방전되어 있다)');
                }}
              >
                <rect x="305" y="185" width="190" height="125" rx="8" fill="#D7DADF" stroke="#FAF6EE" strokeWidth="2.5" />
                <rect x="320" y="200" width="160" height="95" rx="4" fill="#585F6B" />
                <text x="400" y="254" textAnchor="middle" fontSize="14" fill="#E5989B">배터리 방전</text>
              </g>
            )}
          </g>
        )}

        {/* Lower open shelf of Lectern (교탁 하단) -> Flyer #06 */}
        <rect x="215" y="395" width="370" height="115" rx="6" fill="#B59674" stroke={stroke} strokeWidth="2.5" />
        <FlyerPaper
          x={260}
          y={455}
          rotate={-6}
          scale={1.3}
          collected={flyers.includes(6)}
          onClick={() => onCollectFlyer(6)}
        />
        <text x="440" y="458" textAnchor="middle" fontSize="13" fill="#EFE4D6">
          교탁 하단 수납 선반
        </text>
      </svg>
    );
  }

  if (zoomTarget === 'classroom_desk') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#EFE5D5" />
        {/* Student Desk Surface */}
        <rect x="110" y="110" width="580" height="190" rx="10" fill="#E9D3B4" stroke={stroke} strokeWidth="3" />
        {/* Desk Front & Drawer */}
        <rect x="130" y="300" width="540" height="210" rx="6" fill="#D4B692" stroke={stroke} strokeWidth="2.5" />

        {/* Handout Stack on Desk */}
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onMessage('');
            onSetZoom('classroom_handout');
          }}
        >
          <rect x="195" y="145" width="165" height="125" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="2" transform="rotate(-4 277 207)" />
          <rect x="205" y="140" width="165" height="125" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="2" />
          <text x="287" y="182" textAnchor="middle" fontSize="16" fill="#3D3632" fontWeight="bold">
            강의자료
          </text>
          <line x1="230" y1="202" x2="345" y2="202" stroke="#B8C4D0" strokeWidth="2" />
          <line x1="230" y1="220" x2="335" y2="220" stroke="#B8C4D0" strokeWidth="2" />
          <line x1="230" y1="238" x2="320" y2="238" stroke="#B8C4D0" strokeWidth="2" />
        </g>

        {/* Small Desk Drawer */}
        <g
          className="cursor-pointer"
          onClick={() => {
            if (!flags.classroomDrawerOpen) {
              onPlaySfx('click');
              onUpdateFlags((f) => ({ ...f, classroomDrawerOpen: true }));
              onMessage('책상의 작은 서랍을 열었다.');
            } else if (!flags.classroomBatteryTaken) {
              onUpdateFlags((f) => ({ ...f, classroomBatteryTaken: true }));
              onCollectItem('battery', '서랍 안에서 건전지를 획득했다!');
            } else {
              onPlaySfx('click');
              onMessage('서랍 안은 비어 있다.');
            }
          }}
        >
          {!flags.classroomDrawerOpen ? (
            <g>
              <rect x="250" y="340" width="300" height="110" rx="6" fill="#E6CFAF" stroke={stroke} strokeWidth="2.5" />
              <rect x="370" y="388" width="60" height="14" rx="4" fill="#9E8264" stroke={stroke} strokeWidth="1.5" />
            </g>
          ) : (
            <g>
              <rect x="250" y="340" width="300" height="110" rx="6" fill="#7D6854" stroke={stroke} strokeWidth="2.5" />
              {!flags.classroomBatteryTaken && (
                <g>
                  <rect x="360" y="370" width="24" height="54" rx="4" fill="#A8DFC6" stroke="#FAF6EE" strokeWidth="2" />
                  <rect x="360" y="370" width="24" height="16" rx="3" fill="#F4C983" stroke="#FAF6EE" strokeWidth="1.5" />
                  <rect x="404" y="370" width="24" height="54" rx="4" fill="#A8DFC6" stroke="#FAF6EE" strokeWidth="2" />
                  <rect x="404" y="370" width="24" height="16" rx="3" fill="#F4C983" stroke="#FAF6EE" strokeWidth="1.5" />
                </g>
              )}
            </g>
          )}
        </g>
      </svg>
    );
  }

  if (zoomTarget === 'classroom_handout') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#E9D3B4" />
        <rect x="145" y="50" width="510" height="490" rx="8" fill="#FFFDF8" stroke={stroke} strokeWidth="3" />

        {handoutPage === 0 ? (
          <g>
            <text x="400" y="108" textAnchor="middle" fontSize="22" fill="#3D3632" fontWeight="bold">
              법학입문 강의자료
            </text>
            <line x1="195" y1="128" x2="605" y2="128" stroke="#D5CBBF" strokeWidth="2" />
            <text x="200" y="175" fontSize="16" fill="#4A423D">
              1. 기초법 및 공법·사법의 체계적 이해
            </text>
            <text x="200" y="212" fontSize="15" fill="#6B625C">
              헌법은 국가의 기본질서를 규정하는 최고규범이며,
            </text>
            <text x="200" y="240" fontSize="15" fill="#6B625C">
              민법과 형법, 행정법은 각 영역의 기본 법률이다.
            </text>

            {/* Next Page Button */}
            <g
              className="cursor-pointer"
              onClick={() => {
                onPlaySfx('click');
                setHandoutPage(1);
                onMessage('강의자료 페이지를 넘겼다.');
              }}
            >
              <rect x="495" y="468" width="130" height="42" rx="8" fill="#CFE4F7" stroke={stroke} strokeWidth="2" />
              <text x="560" y="495" textAnchor="middle" fontSize="14" fill="#3D3632" fontWeight="bold">
                페이지 넘기기 →
              </text>
            </g>
          </g>
        ) : (
          <g>
            <text x="400" y="108" textAnchor="middle" fontSize="20" fill="#3D3632" fontWeight="bold">
              강의자료 뒷면 메모
            </text>
            <line x1="195" y1="128" x2="605" y2="128" stroke="#D5CBBF" strokeWidth="2" />
            <rect x="210" y="155" width="380" height="220" rx="8" fill="#FAF4E8" stroke="#D8CBB8" strokeWidth="1.5" />
            <text x="400" y="196" textAnchor="middle" fontSize="18" fill="#3D3632" fontWeight="bold">
              "교수님 연구실의 책 정리 순서"
            </text>
            <text x="400" y="242" textAnchor="middle" fontSize="17" fill="#5C534E">
              "헌법 다음은 민법."
            </text>
            <text x="400" y="280" textAnchor="middle" fontSize="17" fill="#5C534E">
              "행정법은 형법보다 앞에."
            </text>
            <text x="400" y="318" textAnchor="middle" fontSize="17" fill="#5C534E">
              "민법과 행정법은 이웃해야 한다."
            </text>

            {/* Hidden Flyer #08 between pages */}
            <FlyerPaper
              x={215}
              y={405}
              rotate={-8}
              scale={1.6}
              collected={flyers.includes(8)}
              onClick={() => onCollectFlyer(8)}
            />

            <g
              className="cursor-pointer"
              onClick={() => {
                onPlaySfx('click');
                setHandoutPage(0);
              }}
            >
              <rect x="495" y="468" width="130" height="42" rx="8" fill="#E8E2D6" stroke={stroke} strokeWidth="2" />
              <text x="560" y="495" textAnchor="middle" fontSize="14" fill="#3D3632" fontWeight="bold">
                ← 앞 페이지
              </text>
            </g>
          </g>
        )}
      </svg>
    );
  }

  if (zoomTarget === 'classroom_clock') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#F2E7D5" />
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            setClockFlipped((p) => !p);
          }}
        >
          {!clockFlipped ? (
            <g>
              <circle cx="400" cy="275" r="155" fill="#FFFDF8" stroke={stroke} strokeWidth="4" />
              <circle cx="400" cy="275" r="138" fill="none" stroke="#D5DFE8" strokeWidth="2" />
              <line x1="400" y1="275" x2="400" y2="180" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
              <line x1="400" y1="275" x2="468" y2="305" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
              <circle cx="400" cy="275" r="8" fill={stroke} />
            </g>
          ) : (
            <g>
              <circle cx="400" cy="275" r="155" fill="#D4B692" stroke={stroke} strokeWidth="4" />
              <rect x="355" y="230" width="90" height="90" rx="8" fill="#5C534E" />
              <circle cx="400" cy="150" r="8" fill="#9AA5B1" />
              <FlyerPaper
                x={380}
                y={330}
                rotate={10}
                scale={1.8}
                collected={flyers.includes(7)}
                onClick={() => onCollectFlyer(7)}
              />
            </g>
          )}
        </g>
      </svg>
    );
  }

  // ROOM DIRECTION VIEWS
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full select-none">
      {/* Wall & Floor */}
      <rect x="0" y="0" width="800" height="440" fill="#F4E9D6" />
      <rect x="0" y="440" width="800" height="160" fill="#E3D7C3" />
      <line x1="0" y1="440" x2="800" y2="440" stroke={stroke} strokeWidth="2.5" />
      <rect x="0" y="424" width="800" height="16" fill="#D2C2AB" stroke={stroke} strokeWidth="1.5" />

      {dir === 'front' && (
        <g>
          {/* Ceiling Beam Projector */}
          <g className="cursor-pointer" onClick={handleTurnOnProjector}>
            <rect x="385" y="0" width="12" height="34" fill="#9AA5B1" stroke={stroke} strokeWidth="2" />
            <rect x="350" y="34" width="86" height="32" rx="6" fill="#FAF6EE" stroke={stroke} strokeWidth="2.2" />
            <circle cx="420" cy="50" r="9" fill={flags.classroomProjectorOn ? '#A8DFC6' : '#B8C4D0'} stroke={stroke} strokeWidth="1.8" />
          </g>

          {/* Chalkboard */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('민법총칙 판서가 깔끔하게 지워져 있는 칠판이다.');
            }}
          >
            <rect x="85" y="105" width="365" height="205" rx="6" fill="#D5B895" stroke={stroke} strokeWidth="2.5" />
            <rect x="98" y="118" width="339" height="179" fill="#5D8273" stroke={stroke} strokeWidth="2" />
            {/* Tray */}
            <rect x="95" y="298" width="345" height="14" rx="2" fill="#E2C7A6" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Flyer #05 under Chalkboard Eraser */}
          {flags.classroomEraserMoved && (
            <FlyerPaper
              x={315}
              y={270}
              rotate={-6}
              scale={1}
              collected={flyers.includes(5)}
              onClick={() => onCollectFlyer(5)}
            />
          )}

          {/* Chalkboard Eraser */}
          <g
            transform={`translate(${flags.classroomEraserMoved ? -78 : 0}, 0)`}
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              if (!flags.classroomEraserMoved) {
                onUpdateFlags((f) => ({ ...f, classroomEraserMoved: true }));
                onMessage('칠판 지우개를 옆으로 밀었다.');
              } else {
                onMessage('분필 가루가 묻은 칠판 지우개다.');
              }
            }}
          >
            <rect x="305" y="280" width="54" height="18" rx="4" fill="#D5A67A" stroke={stroke} strokeWidth="1.8" />
            <rect x="305" y="291" width="54" height="7" fill="#4B4440" />
          </g>

          {/* Projector Screen */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('classroom_projector');
            }}
          >
            <rect x="480" y="92" width="235" height="175" rx="4" fill={flags.classroomProjectorOn ? '#FFFDF8' : '#E5E9F0'} stroke={stroke} strokeWidth="2.5" />
            <rect x="472" y="84" width="251" height="12" rx="3" fill="#9AA5B1" stroke={stroke} strokeWidth="2" />
            {flags.classroomProjectorOn && (
              <g>
                <text x="597" y="135" textAnchor="middle" fontSize="13" fill="#3D3632" fontWeight="bold">제1조(법원)</text>
                <rect x="515" y="160" width="42" height="44" rx="4" fill="#F5E4B8" stroke={stroke} strokeWidth="1.2" />
                <rect x="576" y="160" width="42" height="44" rx="4" fill="#CBEADF" stroke={stroke} strokeWidth="1.2" />
                <rect x="637" y="160" width="42" height="44" rx="4" fill="#D5E5F7" stroke={stroke} strokeWidth="1.2" />
              </g>
            )}
          </g>

          {/* Lectern (교탁) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('classroom_lectern');
            }}
          >
            <rect x="205" y="335" width="165" height="120" rx="5" fill="#E2C7A6" stroke={stroke} strokeWidth="2.5" />
            <rect x="195" y="325" width="185" height="18" rx="4" fill="#D4B28C" stroke={stroke} strokeWidth="2" />
            {!flags.classroomRemoteTaken && (
              <rect x="322" y="317" width="30" height="8" rx="2" fill="#E6E2DA" stroke={stroke} strokeWidth="1.5" />
            )}
            <rect x="235" y="358" width="105" height="44" rx="3" fill="#FAF4E8" stroke={stroke} strokeWidth="1.8" />
            <rect x="235" y="410" width="105" height="34" rx="3" fill="#B59674" stroke={stroke} strokeWidth="1.5" />
          </g>
        </g>
      )}

      {dir === 'right' && (
        <g>
          {/* Student Desks & Chairs */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('classroom_desk');
            }}
          >
            <rect x="135" y="305" width="245" height="18" rx="4" fill="#E9D3B4" stroke={stroke} strokeWidth="2.5" />
            <rect x="150" y="323" width="215" height="48" rx="3" fill="#D4B692" stroke={stroke} strokeWidth="2" />
            <rect x="155" y="371" width="14" height="90" fill="#B59674" stroke={stroke} strokeWidth="2" />
            <rect x="346" y="371" width="14" height="90" fill="#B59674" stroke={stroke} strokeWidth="2" />
            {/* Handouts */}
            <rect x="180" y="294" width="65" height="11" rx="2" fill="#FFFDF8" stroke={stroke} strokeWidth="1.6" />
          </g>

          {/* Second Desk */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('다른 학생들의 빈 책상이다.');
            }}
          >
            <rect x="445" y="305" width="235" height="18" rx="4" fill="#E9D3B4" stroke={stroke} strokeWidth="2.5" />
            <rect x="460" y="323" width="205" height="48" rx="3" fill="#D4B692" stroke={stroke} strokeWidth="2" />
            <rect x="465" y="371" width="14" height="90" fill="#B59674" stroke={stroke} strokeWidth="2" />
            <rect x="646" y="371" width="14" height="90" fill="#B59674" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Chairs */}
          <rect x="210" y="395" width="90" height="16" rx="5" fill="#CFE4F7" stroke={stroke} strokeWidth="2" />
          <rect x="248" y="411" width="14" height="58" fill="#9AA5B1" stroke={stroke} strokeWidth="1.5" />
          <rect x="520" y="395" width="90" height="16" rx="5" fill="#CFE4F7" stroke={stroke} strokeWidth="2" />
          <rect x="558" y="411" width="14" height="58" fill="#9AA5B1" stroke={stroke} strokeWidth="1.5" />
        </g>
      )}

      {dir === 'left' && (
        <g>
          {/* Wall Clock */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              const next = clockClicks + 1;
              setClockClicks(next);
              if (next >= 2) {
                onMessage('시간은 가지만 진도는 나가지 않는다.');
                onSetZoom('classroom_clock');
              } else {
                onMessage('');
                onSetZoom('classroom_clock');
              }
            }}
          >
            <circle cx="195" cy="145" r="46" fill="#FFFDF8" stroke={stroke} strokeWidth="2.5" />
            <line x1="195" y1="145" x2="195" y2="115" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="195" y1="145" x2="218" y2="155" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            <circle cx="195" cy="145" r="3" fill={stroke} />
          </g>

          {/* Classroom Window */}
          <rect x="335" y="95" width="355" height="215" rx="6" fill="#FFFDF8" stroke={stroke} strokeWidth="2.5" />
          <rect x="352" y="112" width="321" height="181" fill="#2A3852" stroke={stroke} strokeWidth="2" />
          <line x1="512" y1="112" x2="512" y2="293" stroke="#FFFDF8" strokeWidth="6" />
        </g>
      )}

      {dir === 'back' && (
        <g>
          {/* Exit Door to Corridor */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onChangeRoom('corridor', 'right');
              onMessage('중앙 복도로 나왔다.');
            }}
          >
            <rect x="310" y="95" width="180" height="345" rx="4" fill="#EAD6BA" stroke={stroke} strokeWidth="3" />
            <rect x="325" y="110" width="150" height="330" fill="#F4E7D3" stroke={stroke} strokeWidth="2" />
            <rect x="355" y="140" width="90" height="105" rx="4" fill="#CFE4F7" stroke={stroke} strokeWidth="2" />
            <circle cx="452" cy="285" r="8" fill="#D4C5B2" stroke={stroke} strokeWidth="2" />
          </g>
        </g>
      )}
    </svg>
  );
};
