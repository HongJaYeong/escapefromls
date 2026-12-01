import React, { useState } from 'react';
import { RoomSceneProps } from './RoomProps';
import { FlyerPaper } from '../common/FlyerPaper';
import { withParticle } from '../../utils/korean';

export const ProfOfficeScene: React.FC<RoomSceneProps> = ({
  progress,
  selectedItem,
  zoomTarget,
  onSetZoom,
  onMessage,
  onPlaySfx,
  onCollectItem,
  onRemoveItem,
  onCollectFlyer,
  onUpdateFlags,
  onChangeRoom,
}) => {
  const { flags, flyers, playerName } = progress;
  const dir = progress.currentDirection;
  const stroke = '#5C534E';

  const [selectedBookIdx, setSelectedBookIdx] = useState<number | null>(null);
  const [frameFlipped, setFrameFlipped] = useState<boolean>(false);
  const [laptopLoggedIn, setLaptopLoggedIn] = useState<boolean>(false);
  const [laptopTab, setLaptopTab] = useState<'desktop' | 'grades_loading' | 'lecture' | 'memo'>('desktop');

  const bookColors: Record<string, string> = {
    형법: '#F3C7CB',
    행정법: '#B9E2D0',
    헌법: '#DFD5EC',
    민법: '#CFE4F7',
  };

  const handleBookClick = (idx: number) => {
    if (flags.profBookshelfOpen) return;
    onPlaySfx('click');
    if (selectedBookIdx === null) {
      setSelectedBookIdx(idx);
    } else if (selectedBookIdx === idx) {
      setSelectedBookIdx(null);
    } else {
      const next = [...flags.profBooks];
      const tmp = next[selectedBookIdx];
      next[selectedBookIdx] = next[idx];
      next[idx] = tmp;

      const solved =
        next[0] === '헌법' &&
        next[1] === '민법' &&
        next[2] === '행정법' &&
        next[3] === '형법';

      onUpdateFlags((f) => ({
        ...f,
        profBooks: next,
        profBookshelfOpen: f.profBookshelfOpen || solved,
      }));
      setSelectedBookIdx(null);

      if (solved) {
        onPlaySfx('unlock');
        onMessage('달칵! 법전을 올바른 순서로 정리하자 책장 뒤편의 숨겨진 수납함이 열렸다!');
      }
    }
  };

  // ZOOMED VIEWS
  if (zoomTarget === 'prof_bookshelf') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#EAE0D5" />
        <rect x="115" y="45" width="570" height="510" rx="10" fill="#D5B895" stroke={stroke} strokeWidth="3" />
        <rect x="135" y="65" width="530" height="470" rx="6" fill="#E8D7C3" stroke={stroke} strokeWidth="2" />

        {/* Shelf Divider */}
        <rect x="135" y="315" width="530" height="18" fill="#C9A882" stroke={stroke} strokeWidth="2" />

        {/* 4 Swappable Law Books */}
        <text x="400" y="102" textAnchor="middle" fontSize="15" fill="#5C534E" fontWeight="bold">
          두 권의 법전을 차례로 클릭해 위치를 교환할 수 있다.
        </text>
        {flags.profBooks.map((book, idx) => {
          const bx = 215 + idx * 96;
          const isSel = selectedBookIdx === idx;
          return (
            <g
              key={book}
              className="cursor-pointer"
              transform={`translate(0, ${isSel ? -16 : 0})`}
              onClick={() => handleBookClick(idx)}
            >
              <rect
                x={bx}
                y="142"
                width="76"
                height="173"
                rx="6"
                fill={bookColors[book]}
                stroke={isSel ? '#3B82F6' : stroke}
                strokeWidth={isSel ? 3.5 : 2.5}
              />
              <rect x={bx + 12} y="164" width="52" height="118" rx="3" fill="#FFFDF8" opacity="0.7" />
              <text
                x={bx + 38}
                y="218"
                textAnchor="middle"
                fontSize="20"
                fill="#3D3632"
                className="font-legal font-bold"
                style={{ writingMode: 'vertical-rl' }}
              >
                {book}
              </text>
            </g>
          );
        })}

        {/* Hidden Compartment on Lower Shelf */}
        <g
          className="cursor-pointer"
          onClick={() => {
            if (!flags.profBookshelfOpen) {
              onPlaySfx('click');
              onMessage('책장 아래쪽에 닫힌 수납함이 있다.');
            } else if (!flags.profChargerTaken) {
              onUpdateFlags((f) => ({ ...f, profChargerTaken: true }));
              onCollectItem('charger', '숨겨진 수납함에서 노트북 충전기를 획득했다!');
            } else {
              onPlaySfx('click');
              onMessage('수납함 안은 비어 있다.');
            }
          }}
        >
          <rect
            x="245"
            y="362"
            width="310"
            height="135"
            rx="8"
            fill={flags.profBookshelfOpen ? '#594C42' : '#D4B692'}
            stroke={stroke}
            strokeWidth="2.5"
          />
          {!flags.profBookshelfOpen ? (
            <text x="400" y="435" textAnchor="middle" fontSize="15" fill="#5C534E" fontWeight="bold">
              비밀 수납함 (잠김)
            </text>
          ) : !flags.profChargerTaken ? (
            <g>
              <rect x="335" y="405" width="46" height="48" rx="6" fill="#F2EFE9" stroke="#FAF6EE" strokeWidth="2" />
              <line x1="348" y1="390" x2="348" y2="405" stroke="#FAF6EE" strokeWidth="4" strokeLinecap="round" />
              <line x1="368" y1="390" x2="368" y2="405" stroke="#FAF6EE" strokeWidth="4" strokeLinecap="round" />
              <path d="M381 430 C410 430 415 450 435 442 C450 435 445 405 432 400" fill="none" stroke="#FAF6EE" strokeWidth="3" strokeLinecap="round" />
              <rect x="424" y="388" width="14" height="18" rx="3" fill="#B5D9C8" stroke="#FAF6EE" strokeWidth="1.5" />
            </g>
          ) : null}
        </g>
      </svg>
    );
  }

  if (zoomTarget === 'prof_laptop_screen') {
    return (
      <div className="w-full h-full bg-[#3E4552] flex flex-col items-center justify-center p-5 select-none">
        {/* Laptop Screen Bezel */}
        <div className="w-full h-full bg-[#F5F7FA] rounded-xl border-4 border-[#5C534E] shadow-inner overflow-hidden flex flex-col">
          {/* Top OS Bar */}
          <div className="bg-[#DFD5EC] px-4 py-2 border-b border-[#5C534E]/20 flex items-center justify-between text-xs text-[#3D3632]">
            <span className="font-bold">LawBook OS · {playerName}</span>
            {laptopLoggedIn && laptopTab !== 'desktop' && (
              <button
                onClick={() => {
                  onPlaySfx('click');
                  setLaptopTab('desktop');
                }}
                className="px-2.5 py-1 bg-white rounded border border-[#5C534E]/30 hover:bg-[#FAF6EE] cursor-pointer font-bold"
              >
                바탕화면으로
              </button>
            )}
          </div>

          {!laptopLoggedIn ? (
            <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-[#E5DCF2] to-[#F7F3FB] gap-4 p-6">
              <div className="w-20 h-20 rounded-full bg-white border-2 border-[#5C534E] flex items-center justify-center text-2xl font-bold text-[#6F5E8D]">
                {playerName.slice(0, 1)}
              </div>
              <p className="text-xl font-bold text-[#3D3632]">{playerName}님, 환영합니다.</p>
              <button
                onClick={() => {
                  onPlaySfx('unlock');
                  setLaptopLoggedIn(true);
                  setLaptopTab('desktop');
                }}
                className="px-6 py-2.5 bg-[#9AC8B8] hover:bg-[#86BCA9] text-[#2B3330] font-bold rounded-lg border-2 border-[#5C534E] cursor-pointer transition-colors"
              >
                로그인
              </button>
            </div>
          ) : laptopTab === 'desktop' ? (
            <div className="flex-1 bg-[#EBF3FA] p-8 flex flex-col justify-between">
              <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto my-auto">
                <button
                  onClick={() => {
                    onPlaySfx('click');
                    setLaptopTab('grades_loading');
                    window.setTimeout(() => {
                      onPlaySfx('error');
                      setLaptopTab('desktop');
                      onSetZoom(null);
                      onMessage(`${withParticle(playerName, '은/는')} 조용히 노트북을 닫았다.`);
                    }, 1250);
                  }}
                  className="flex flex-col items-center gap-2.5 p-4 bg-white/85 hover:bg-white rounded-xl border-2 border-[#5C534E] cursor-pointer transition-transform active:scale-95"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#F3C7CB] border border-[#5C534E] flex items-center justify-center font-bold text-[#3D3632]">
                    A+
                  </div>
                  <span className="text-sm font-bold text-[#3D3632]">학점 확인</span>
                </button>

                <button
                  onClick={() => {
                    onPlaySfx('click');
                    setLaptopTab('lecture');
                  }}
                  className="flex flex-col items-center gap-2.5 p-4 bg-white/85 hover:bg-white rounded-xl border-2 border-[#5C534E] cursor-pointer transition-transform active:scale-95"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#CFE4F7] border border-[#5C534E] flex items-center justify-center font-bold text-[#3D3632]">
                    PDF
                  </div>
                  <span className="text-sm font-bold text-[#3D3632]">강의자료</span>
                </button>

                <button
                  onClick={() => {
                    onPlaySfx('click');
                    setLaptopTab('memo');
                  }}
                  className="flex flex-col items-center gap-2.5 p-4 bg-white/85 hover:bg-white rounded-xl border-2 border-[#5C534E] cursor-pointer transition-transform active:scale-95"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#FFF1B8] border border-[#5C534E] flex items-center justify-center font-bold text-[#3D3632]">
                    MEMO
                  </div>
                  <span className="text-sm font-bold text-[#3D3632]">내부 메모</span>
                </button>
              </div>
              <p className="text-center text-xs text-[#6B7280]">
                확인할 항목을 클릭하세요.
              </p>
            </div>
          ) : laptopTab === 'grades_loading' ? (
            <div className="flex-1 flex flex-col items-center justify-center bg-white gap-3">
              <div className="w-9 h-9 border-4 border-[#CFE4F7] border-t-[#5C534E] rounded-full animate-spin" />
              <p className="text-base font-bold text-[#4A423D]">학점 조회 시스템 접속 중...</p>
            </div>
          ) : laptopTab === 'lecture' ? (
            <div className="flex-1 bg-white p-6 overflow-y-auto space-y-3 text-[#3D3632]">
              <h3 className="text-lg font-bold border-b pb-2 border-[#E5E7EB]">행정법 특강 요약</h3>
              <p className="text-sm leading-relaxed">
                · 취소소송의 대상이 되는 처분은 구체적 사실에 관한 법집행으로서의 공권력 행사이다.
              </p>
              <p className="text-sm leading-relaxed">
                · 퇴실 거부와 같은 공권력 행사에 불복할 때는 정당한 절차와 판결 선고가 필요하다.
              </p>
              <p className="text-sm text-[#6B7280] pt-2">
                참고: 교수연구실 서랍의 보안장치를 확인하려면 '내부 메모'를 참고할 것.
              </p>
            </div>
          ) : (
            <div className="flex-1 bg-[#FFFDF6] p-7 flex flex-col justify-center">
              <div className="max-w-md mx-auto bg-[#FFF7D6] border-2 border-[#5C534E] rounded-xl p-5 space-y-3">
                <h3 className="text-lg font-bold text-[#3D3632] border-b border-[#5C534E]/20 pb-2">
                  연구실 보안장치 개편 안내
                </h3>
                <p className="text-sm leading-relaxed text-[#4A423D]">
                  교수 책상의 원형 홈은 특정 물건의 모양과 무게를 인식합니다.
                </p>
                <p className="text-sm font-bold leading-relaxed text-[#3D3632]">
                  "뚜껑이 있고, 차갑고, 검은 액체가 담긴 로스쿨생의 필수품."
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (zoomTarget === 'prof_drawer') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#E8D7C3" />
        {/* Open Drawer Interior */}
        <rect x="135" y="75" width="530" height="445" rx="10" fill="#C9A882" stroke={stroke} strokeWidth="3" />
        <rect x="160" y="100" width="480" height="395" rx="6" fill="#6F5B49" stroke={stroke} strokeWidth="2.5" />

        {/* Hidden Flyer #15 inside inner corner of drawer */}
        <FlyerPaper
          x={555}
          y={135}
          rotate={15}
          scale={1.5}
          collected={flyers.includes(15)}
          onClick={() => onCollectFlyer(15)}
        />

        {/* Professor's Wooden Name Stamp & Case */}
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onMessage('교수님의 연구실 직인과 인주함이다.');
          }}
        >
          <rect x="210" y="210" width="135" height="90" rx="8" fill="#E8D7C3" stroke={stroke} strokeWidth="2.2" />
          <circle cx="252" cy="255" r="24" fill="#D97B7B" stroke={stroke} strokeWidth="2" />
          <rect x="292" y="226" width="32" height="58" rx="4" fill="#B59069" stroke={stroke} strokeWidth="2" />
        </g>

        {/* Moot Court Key */}
        {!flags.profMootKeyTaken && (
          <g
            className="cursor-pointer"
            onClick={() => {
              onUpdateFlags((f) => ({ ...f, profMootKeyTaken: true }));
              onCollectItem('moot_key', '서랍 안에서 모의법정 열쇠를 획득했다!');
            }}
          >
            <circle cx="430" cy="315" r="24" fill="#F2D29B" stroke="#FAF6EE" strokeWidth="2.5" />
            <circle cx="430" cy="315" r="9" fill="#6F5B49" stroke="#FAF6EE" strokeWidth="1.8" />
            <rect x="453" y="308" width="66" height="14" rx="4" fill="#F2D29B" stroke="#FAF6EE" strokeWidth="2.5" />
            <rect x="489" y="322" width="11" height="16" rx="2" fill="#F2D29B" stroke="#FAF6EE" strokeWidth="2" />
            <rect x="505" y="322" width="9" height="12" rx="2" fill="#F2D29B" stroke="#FAF6EE" strokeWidth="2" />
          </g>
        )}
      </svg>
    );
  }

  if (zoomTarget === 'prof_frame') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#EFE8EE" />
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            setFrameFlipped((p) => !p);
          }}
        >
          {!frameFlipped ? (
            <g>
              <rect x="195" y="80" width="410" height="410" rx="8" fill="#C9A882" stroke={stroke} strokeWidth="3" />
              <rect x="225" y="110" width="350" height="350" rx="4" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
              <text x="400" y="245" textAnchor="middle" fontSize="34" fill="#3D3632" className="font-legal font-bold">
                法 治 主 義
              </text>
              <text x="400" y="305" textAnchor="middle" fontSize="16" fill="#7A7069">
                법률에 의한 행정의 원리
              </text>
            </g>
          ) : (
            <g>
              <rect x="195" y="80" width="410" height="410" rx="8" fill="#B59674" stroke={stroke} strokeWidth="3" />
              <rect x="225" y="110" width="350" height="350" rx="4" fill="#9E8264" stroke={stroke} strokeWidth="2" />
              <FlyerPaper
                x={365}
                y={220}
                rotate={-8}
                scale={2}
                collected={flyers.includes(14)}
                onClick={() => onCollectFlyer(14)}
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
      <rect x="0" y="0" width="800" height="440" fill="#EFE7EF" />
      <rect x="0" y="440" width="800" height="160" fill="#DFCDB9" />
      <line x1="0" y1="440" x2="800" y2="440" stroke={stroke} strokeWidth="2.5" />
      <rect x="0" y="424" width="800" height="16" fill="#C9B29B" stroke={stroke} strokeWidth="1.5" />

      {dir === 'front' && (
        <g>
          {/* Professor's Desk */}
          <rect x="110" y="305" width="580" height="22" rx="4" fill="#C9A882" stroke={stroke} strokeWidth="2.5" />
          <rect x="130" y="327" width="170" height="150" rx="4" fill="#D9BE9E" stroke={stroke} strokeWidth="2.5" />
          <rect x="500" y="327" width="170" height="150" rx="4" fill="#D9BE9E" stroke={stroke} strokeWidth="2.5" />

          {/* Stack of Academic Papers (논문 더미) - Layered Journals & Bound Papers */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('읽는 데만 한 학기가 걸릴 것 같다.');
            }}
          >
            {/* Bottom thick journal */}
            <rect x="142" y="286" width="118" height="19" rx="2" fill="#D5E4F0" stroke={stroke} strokeWidth="2" />
            <line x1="154" y1="296" x2="246" y2="296" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
            {/* Middle bound papers */}
            <rect x="148" y="269" width="110" height="17" rx="2" fill="#FFFDF8" stroke={stroke} strokeWidth="2" />
            <line x1="156" y1="276" x2="250" y2="276" stroke="#CBD5E1" strokeWidth="1.5" />
            <line x1="156" y1="281" x2="244" y2="281" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Lavender journal */}
            <rect x="145" y="253" width="112" height="16" rx="2" fill="#DFD5EC" stroke={stroke} strokeWidth="2" />
            {/* Top slanted thesis stack */}
            <g transform="rotate(-3 200 245)">
              <rect x="150" y="236" width="102" height="17" rx="2" fill="#FFFDF8" stroke={stroke} strokeWidth="2" />
              <line x1="158" y1="243" x2="244" y2="243" stroke="#B8C4D0" strokeWidth="1.5" />
              <line x1="158" y1="248" x2="236" y2="248" stroke="#B8C4D0" strokeWidth="1.5" />
              {/* Sticky page flags sticking out */}
              <rect x="252" y="239" width="11" height="5" rx="1" fill="#F2B5B9" stroke={stroke} strokeWidth="1" />
              <rect x="252" y="246" width="9" height="5" rx="1" fill="#F6DF7E" stroke={stroke} strokeWidth="1" />
            </g>
          </g>

          {/* Graded Exam Papers (채점된 답안지) - Perspective Exam Sheets + Red Grading Pen */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('논점은 잘 잡았으나 포섭이 부족함.');
            }}
          >
            {/* Under-sheet */}
            <polygon points="286,304 374,304 388,284 300,284" fill="#EFEAE0" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
            {/* Top graded exam sheet */}
            <polygon points="292,304 382,304 398,278 310,278" fill="#FFFDF8" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
            {/* Faint lined answer rows */}
            <line x1="316" y1="286" x2="380" y2="286" stroke="#D5DFE8" strokeWidth="1.4" />
            <line x1="310" y1="292" x2="375" y2="292" stroke="#D5DFE8" strokeWidth="1.4" />
            <line x1="304" y1="298" x2="368" y2="298" stroke="#D5DFE8" strokeWidth="1.4" />
            {/* Red grading check/underline marks */}
            <path d="M358 282 L364 288 L374 280" fill="none" stroke="#D95D5D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="316" y1="295" x2="346" y2="295" stroke="#D95D5D" strokeWidth="1.8" strokeLinecap="round" />
            {/* Red grading pen resting beside exam sheet */}
            <g transform="translate(384, 297) rotate(-28)">
              <rect x="0" y="-3" width="38" height="6" rx="2" fill="#E06D6D" stroke={stroke} strokeWidth="1.4" />
              <polygon points="38,-3 44,0 38,3" fill="#FAF6EE" stroke={stroke} strokeWidth="1.2" />
            </g>
          </g>

          {/* Flyer #16 under Coaster */}
          {flags.profCoasterMoved && (
            <FlyerPaper
              x={435}
              y={278}
              rotate={8}
              scale={1}
              collected={flyers.includes(16)}
              onClick={() => onCollectFlyer(16)}
            />
          )}

          {/* Coaster (커피잔 받침) */}
          <g
            transform={`translate(${flags.profCoasterMoved ? -42 : 0}, 0)`}
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              if (!flags.profCoasterMoved) {
                onUpdateFlags((f) => ({ ...f, profCoasterMoved: true }));
                onMessage('커피잔 받침을 옆으로 옮겼다.');
              } else {
                onMessage('코르크 재질의 커피잔 받침이다.');
              }
            }}
          >
            <ellipse cx="450" cy="300" rx="30" ry="7" fill="#B5926E" stroke={stroke} strokeWidth="1.8" />
          </g>

          {/* Circular Recessed Device on Desk (원형 홈이 있는 장치) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              if (flags.profAmericanoPlaced) {
                onPlaySfx('click');
                onMessage('아이스 아메리카노가 정확히 인식되어 잠긴 서랍이 열렸다.');
              } else if (selectedItem === 'americano') {
                onPlaySfx('unlock');
                onRemoveItem('americano');
                onUpdateFlags((f) => ({
                  ...f,
                  profAmericanoPlaced: true,
                  profDrawerOpen: true,
                }));
                onMessage('원형 홈에 아이스 아메리카노를 올리자 표시등이 켜지며 서랍이 열렸다!');
              } else {
                onPlaySfx('click');
                onMessage('컵 모양의 원형 홈이 파여 있는 보안장치다. 차갑고 무거운 무언가를 인식하는 것 같다.');
              }
            }}
          >
            <rect x="520" y="280" width="120" height="25" rx="6" fill="#DFD5EC" stroke={stroke} strokeWidth="2" />
            <ellipse cx="570" cy="288" rx="28" ry="8" fill="#8C7DA6" stroke={stroke} strokeWidth="1.5" />
            <circle cx="622" cy="292" r="5" fill={flags.profAmericanoPlaced ? '#52C48A' : '#E5989B'} stroke={stroke} strokeWidth="1.2" />

            {flags.profAmericanoPlaced && (
              <g>
                <path d="M573 218 L577 218 L575 234 L571 234 Z" fill="#A7D7C5" stroke={stroke} strokeWidth="1.4" />
                <path d="M550 234 L590 234 L584 288 L556 288 Z" fill="#F2F7FA" stroke={stroke} strokeWidth="1.8" />
                <path d="M552 246 L588 246 L583 286 L557 286 Z" fill="#6F4E37" opacity="0.88" />
                <ellipse cx="570" cy="234" rx="21" ry="4.5" fill="#FAF6EE" stroke={stroke} strokeWidth="1.6" />
              </g>
            )}
          </g>

          {/* Locked / Open Desk Drawer */}
          <g
            className="cursor-pointer"
            onClick={() => {
              if (!flags.profDrawerOpen) {
                onPlaySfx('error');
                onMessage('서랍이 단단히 잠겨 있다. 열쇠 구멍은 보이지 않는다.');
              } else {
                onPlaySfx('click');
                onMessage('');
                onSetZoom('prof_drawer');
              }
            }}
          >
            <rect x="515" y="345" width="140" height="58" rx="4" fill={flags.profDrawerOpen ? '#7D6854' : '#E6CFAF'} stroke={stroke} strokeWidth="2" />
            <rect x="565" y="370" width="40" height="9" rx="3" fill="#9E8264" stroke={stroke} strokeWidth="1.2" />
          </g>
        </g>
      )}

      {dir === 'right' && (
        <g>
          {/* Large Bookshelf */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('prof_bookshelf');
            }}
          >
            <rect x="195" y="85" width="410" height="355" rx="8" fill="#D5B895" stroke={stroke} strokeWidth="3" />
            <rect x="215" y="105" width="370" height="315" rx="4" fill="#E8D7C3" stroke={stroke} strokeWidth="2" />
            <rect x="215" y="255" width="370" height="14" fill="#C9A882" stroke={stroke} strokeWidth="1.8" />
            {/* 4 Law Books preview */}
            {flags.profBooks.map((book, idx) => (
              <rect
                key={book}
                x={280 + idx * 58}
                y="155"
                width="44"
                height="100"
                rx="4"
                fill={bookColors[book]}
                stroke={stroke}
                strokeWidth="2"
              />
            ))}
            {/* Compartment preview */}
            <rect x="295" y="295" width="210" height="88" rx="6" fill={flags.profBookshelfOpen ? '#594C42' : '#D4B692'} stroke={stroke} strokeWidth="2" />
          </g>
        </g>
      )}

      {dir === 'left' && (
        <g>
          {/* Framed Picture on Wall */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('prof_frame');
            }}
          >
            <rect x="145" y="110" width="160" height="160" rx="6" fill="#C9A882" stroke={stroke} strokeWidth="2.5" />
            <rect x="160" y="125" width="130" height="130" rx="3" fill="#FAF6EE" stroke={stroke} strokeWidth="1.8" />
            <text x="225" y="196" textAnchor="middle" fontSize="18" fill="#3D3632" className="font-legal font-bold">
              法治主義
            </text>
          </g>

          {/* Flyer #13 under Potted Plant */}
          {flags.profPlantMoved && (
            <FlyerPaper
              x={210}
              y={452}
              rotate={-10}
              scale={1.1}
              collected={flyers.includes(13)}
              onClick={() => onCollectFlyer(13)}
            />
          )}

          {/* Potted Plant */}
          <g
            transform={`translate(${flags.profPlantMoved ? 88 : 0}, 0)`}
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              if (!flags.profPlantMoved) {
                onUpdateFlags((f) => ({ ...f, profPlantMoved: true }));
                onMessage('화분을 살짝 옮겼다.');
              } else {
                onMessage('연구실에 놓인 싱그러운 관엽식물이다.');
              }
            }}
          >
            <path d="M185 390 L265 390 L252 465 L198 465 Z" fill="#E3B598" stroke={stroke} strokeWidth="2.2" />
            <ellipse cx="225" cy="390" rx="42" ry="9" fill="#8C6E58" stroke={stroke} strokeWidth="2" />
            <path d="M225 385 Q200 325 182 340 Q198 370 225 385" fill="#95C9A8" stroke={stroke} strokeWidth="2" />
            <path d="M225 385 Q250 320 270 335 Q255 370 225 385" fill="#A8DFC6" stroke={stroke} strokeWidth="2" />
            <path d="M225 385 Q225 305 232 300 Q245 345 225 385" fill="#81BA97" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Wall Outlet + Side Table for Laptop */}
          <rect x="460" y="340" width="220" height="18" rx="4" fill="#D5B895" stroke={stroke} strokeWidth="2.5" />
          <rect x="480" y="358" width="16" height="82" fill="#C9A882" stroke={stroke} strokeWidth="2" />
          <rect x="644" y="358" width="16" height="82" fill="#C9A882" stroke={stroke} strokeWidth="2" />

          {/* Power Outlet */}
          <g
            className="cursor-pointer"
            onClick={() => {
              if (flags.profLaptopPlugged) {
                onPlaySfx('click');
                onSetZoom('prof_laptop_screen');
              } else if (selectedItem === 'laptop_charged') {
                onPlaySfx('unlock');
                onUpdateFlags((f) => ({ ...f, profLaptopPlugged: true }));
                onMessage('충전기를 콘센트에 꽂자 노트북 전원이 들어왔다!');
                onSetZoom('prof_laptop_screen');
              } else if (selectedItem === 'laptop_dead') {
                onPlaySfx('error');
                onMessage('노트북 충전기가 연결되어 있지 않아 콘센트에 꽂을 수 없다.');
              } else {
                onPlaySfx('click');
                onMessage('벽면 전원 콘센트다. 전자기기를 연결해 사용할 수 있다.');
              }
            }}
          >
            <rect x="540" y="258" width="60" height="54" rx="6" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
            <circle cx="570" cy="285" r="14" fill="#E6E1D8" stroke={stroke} strokeWidth="1.5" />
            <circle cx="564" cy="285" r="2.5" fill={stroke} />
            <circle cx="576" cy="285" r="2.5" fill={stroke} />
          </g>

          {/* Plugged-in Laptop on Table */}
          {flags.profLaptopPlugged && (
            <g
              className="cursor-pointer"
              onClick={() => {
                onPlaySfx('click');
                onSetZoom('prof_laptop_screen');
              }}
            >
              <rect x="515" y="268" width="105" height="62" rx="4" fill="#D7DADF" stroke={stroke} strokeWidth="2" />
              <rect x="523" y="276" width="89" height="46" rx="2" fill="#C7E7F8" stroke={stroke} strokeWidth="1.2" />
              <path d="M505 330 L630 330 L636 340 L499 340 Z" fill="#E8EAEF" stroke={stroke} strokeWidth="2" />
            </g>
          )}
        </g>
      )}

      {dir === 'back' && (
        <g>
          {/* Door back to Central Corridor */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onChangeRoom('corridor', 'left');
              onMessage('중앙 복도로 나왔다.');
            }}
          >
            <rect x="310" y="95" width="180" height="345" rx="4" fill="#D9CEE8" stroke={stroke} strokeWidth="3" />
            <rect x="325" y="110" width="150" height="330" fill="#EAE2F3" stroke={stroke} strokeWidth="2" />
            <circle cx="452" cy="285" r="8" fill="#D4C5B2" stroke={stroke} strokeWidth="2" />
          </g>
        </g>
      )}
    </svg>
  );
};
