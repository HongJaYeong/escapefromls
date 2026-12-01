import React, { useState } from 'react';
import { RoomSceneProps } from './RoomProps';
import { FlyerPaper } from '../common/FlyerPaper';
import { withParticle } from '../../utils/korean';

export const ReadingRoomScene: React.FC<RoomSceneProps> = ({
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
  const light = flags.readingLightOn;
  const dir = progress.currentDirection;

  const [keypadInput, setKeypadInput] = useState<string>('');
  const [civilPageFlipped, setCivilPageFlipped] = useState<boolean>(false);

  const stroke = light ? '#5C534E' : '#2C3446';
  const wallBg = light ? '#DDF0E9' : '#263042';
  const wallPanel = light ? '#EFE7D8' : '#1E2738';
  const floorBg = light ? '#E8DAC4' : '#202634';
  const woodLight = light ? '#E7CFAF' : '#534A42';
  const woodDark = light ? '#D0B28D' : '#3E3731';
  const mintSoft = light ? '#BEE3D6' : '#354D4D';

  const handleKeypadPress = (digit: string) => {
    onPlaySfx('keypad');
    if (keypadInput.length >= 4) return;
    setKeypadInput((prev) => prev + digit);
  };

  const handleKeypadSubmit = () => {
    if (keypadInput === '0419') {
      onPlaySfx('unlock');
      onUpdateFlags((f) => ({ ...f, readingLockerOpen: true }));
      onMessage('철컥! 사물함이 열렸다.');
      setKeypadInput('');
    } else {
      onPlaySfx('error');
      onMessage('비밀번호가 맞지 않는다.');
      setKeypadInput('');
    }
  };

  // ZOOMED VIEWS
  if (zoomTarget === 'reading_desk') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill={wallPanel} />
        {/* Desk Partition Back */}
        <rect x="40" y="30" width="720" height="310" rx="8" fill={woodLight} stroke={stroke} strokeWidth="2.5" />
        {/* Desk Top */}
        <path d="M20 340 L780 340 L800 600 L0 600 Z" fill={light ? '#F1DFC4' : '#4A4139'} stroke={stroke} strokeWidth="2.5" />

        {/* Desk Lamp */}
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onMessage(light ? '따뜻한 빛을 비추는 스탠드다.' : '방의 주 조명이 꺼져 있어 스탠드도 꺼져 있다.');
          }}
        >
          <ellipse cx="145" cy="345" rx="45" ry="12" fill={mintSoft} stroke={stroke} strokeWidth="2" />
          <path d="M145 340 L145 200 L210 175" fill="none" stroke={stroke} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M180 165 L245 190 L225 220 L165 195 Z" fill={mintSoft} stroke={stroke} strokeWidth="2" />
          {light && (
            <polygon points="168,197 222,220 265,340 125,340" fill="#FFF7D6" opacity="0.28" />
          )}
        </g>

        {/* Sticky Notes on Partition */}
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onMessage('포스트잇에 "민법 총칙 복습 필수"라고 적혀 있다.');
          }}
        >
          <rect x="270" y="110" width="84" height="84" rx="2" fill={light ? '#FFF1B8' : '#57523E'} stroke={stroke} strokeWidth="1.8" transform="rotate(-3 310 150)" />
          <line x1="284" y1="138" x2="338" y2="135" stroke={stroke} strokeWidth="1.5" opacity="0.55" />
          <line x1="285" y1="156" x2="330" y2="153" stroke={stroke} strokeWidth="1.5" opacity="0.55" />
        </g>

        {/* Bookstand (독서대) */}
        {!flags.bookstandTaken && (
          <g
            className="cursor-pointer"
            onClick={() => {
              onUpdateFlags((f) => ({ ...f, bookstandTaken: true }));
              onCollectItem('bookstand', '원목 독서대를 획득했다.');
            }}
          >
            <path d="M250 430 L420 430 L405 462 L265 462 Z" fill={woodDark} stroke={stroke} strokeWidth="2" />
            <rect x="255" y="295" width="160" height="135" rx="6" fill={light ? '#E9D2B3' : '#63564A'} stroke={stroke} strokeWidth="2.5" />
            <line x1="335" y1="305" x2="335" y2="420" stroke={stroke} strokeWidth="1.5" opacity="0.35" />
            <rect x="272" y="420" width="38" height="12" rx="2" fill={woodDark} stroke={stroke} strokeWidth="1.5" />
            <rect x="360" y="420" width="38" height="12" rx="2" fill={woodDark} stroke={stroke} strokeWidth="1.5" />
          </g>
        )}

        {/* Player's LEET Score Report on Desk */}
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onSetZoom('reading_leet');
            onMessage('이 모든 일의 시작이었다.');
          }}
        >
          <g transform="translate(88, 395) rotate(-5)">
            <rect x="0" y="0" width="128" height="156" rx="4" fill={light ? '#FFFDF8' : '#7D8491'} stroke={stroke} strokeWidth="2.2" />
            <text x="64" y="34" textAnchor="middle" fontSize="12" fill={light ? '#3D3632' : '#E5E9F0'} className="font-legal font-bold">
              법학적성시험
            </text>
            <text x="64" y="51" textAnchor="middle" fontSize="11" fill={light ? '#5C534E' : '#D5DAE2'} className="font-legal font-bold">
              성적표
            </text>
            <line x1="18" y1="64" x2="110" y2="64" stroke={stroke} strokeWidth="1.2" opacity="0.45" />
            <line x1="18" y1="84" x2="96" y2="84" stroke={stroke} strokeWidth="1.4" opacity="0.35" />
            <line x1="18" y1="102" x2="88" y2="102" stroke="#B94A48" strokeWidth="1.6" opacity="0.6" />
            <line x1="18" y1="120" x2="104" y2="120" stroke={stroke} strokeWidth="1.4" opacity="0.35" />
          </g>
        </g>

        {/* Civil Code Book (민법 법전) */}
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onMessage('');
            onSetZoom('reading_civil_code');
          }}
        >
          <rect x="470" y="370" width="175" height="125" rx="5" fill={light ? '#C9DFEC' : '#3C4D5E'} stroke={stroke} strokeWidth="2.5" />
          <rect x="470" y="370" width="22" height="125" rx="3" fill={light ? '#A8C6DC' : '#2D3C4B'} stroke={stroke} strokeWidth="2.5" />
          <rect x="515" y="405" width="105" height="46" rx="3" fill={light ? '#FAF6EE' : '#576473'} stroke={stroke} strokeWidth="1.5" />
          <text x="567" y="434" textAnchor="middle" fontSize="20" fill={light ? '#433C38' : '#E5E9F0'} className="font-legal font-bold">
            대한민국 민법
          </text>
        </g>

        {/* Highlighters & Stationery */}
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onMessage('노란색 형광펜과 삼색 볼펜이 가지런히 놓여 있다. 법전 밑줄 긋기의 흔적이 보인다.');
          }}
        >
          <rect x="655" y="295" width="48" height="62" rx="5" fill={light ? '#DFD5EC' : '#4A435C'} stroke={stroke} strokeWidth="2" />
          <rect x="665" y="268" width="9" height="30" rx="2" fill="#F6DF7E" stroke={stroke} strokeWidth="1.5" />
          <rect x="680" y="260" width="9" height="38" rx="2" fill="#A8DFC6" stroke={stroke} strokeWidth="1.5" />
          <rect x="692" y="272" width="7" height="26" rx="2" fill="#F2B5B9" stroke={stroke} strokeWidth="1.5" />
          {/* Loose highlighter */}
          <g transform="translate(520, 520) rotate(-8)">
            <rect x="0" y="0" width="95" height="14" rx="4" fill="#F6DF7E" stroke={stroke} strokeWidth="1.8" />
            <rect x="74" y="0" width="21" height="14" rx="2" fill="#E6C655" stroke={stroke} strokeWidth="1.8" />
          </g>
        </g>
      </svg>
    );
  }

  if (zoomTarget === 'reading_civil_code') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill={light ? '#EAD8BF' : '#322D28'} />
        {/* Open Book */}
        <rect x="90" y="70" width="620" height="440" rx="10" fill={light ? '#A8C6DC' : '#2E3D4D'} stroke={stroke} strokeWidth="3" />
        <rect x="110" y="88" width="290" height="404" rx="4" fill={light ? '#FAF6EC' : '#D5D8DC'} stroke={stroke} strokeWidth="2" />
        <rect x="400" y="88" width="290" height="404" rx="4" fill={light ? '#FFFDF8' : '#E0E3E8'} stroke={stroke} strokeWidth="2" />
        <line x1="400" y1="88" x2="400" y2="492" stroke="#B8AFA6" strokeWidth="2" />

        {!civilPageFlipped ? (
          <g>
            <text x="255" y="145" textAnchor="middle" fontSize="22" fill="#4A423D" className="font-legal font-bold">
              민법 총칙
            </text>
            <line x1="145" y1="165" x2="365" y2="165" stroke="#D5CBBF" strokeWidth="1.5" />
            <text x="145" y="205" fontSize="16" fill="#5C534E" className="font-legal">
              제1편 총칙 · 제2장 인(人)
            </text>
            <text x="145" y="245" fontSize="15" fill="#7A7069" className="font-legal">
              제3조(권리능력의 존속기간)
            </text>
            <text x="145" y="272" fontSize="14" fill="#7A7069" className="font-legal">
              사람은 생존한 동안 권리와 의무의
            </text>
            <text x="145" y="294" fontSize="14" fill="#7A7069" className="font-legal">
              주체가 된다.
            </text>

            {/* Right page: Article 4 highlighted */}
            <rect x="424" y="190" width="242" height="115" rx="6" fill="#FFF4B8" opacity="0.65" />
            <text x="435" y="155" fontSize="17" fill="#7A7069" className="font-legal">
              제1절 능력
            </text>
            <text x="435" y="220" fontSize="21" fill="#3D3632" className="font-legal font-bold">
              제4조(성년)
            </text>
            <text x="435" y="260" fontSize="18" fill="#3D3632" className="font-legal">
              사람은 19세로 성년에
            </text>
            <text x="435" y="288" fontSize="18" fill="#3D3632" className="font-legal">
              이르게 된다.
            </text>

            {/* Page corner to flip */}
            <g
              className="cursor-pointer"
              onClick={() => {
                onPlaySfx('click');
                setCivilPageFlipped(true);
                onMessage('법전의 다음 페이지를 넘겨 보았다.');
              }}
            >
              <polygon points="640,492 690,492 690,442" fill="#E8DFD1" stroke={stroke} strokeWidth="1.5" />
              <text x="615" y="476" fontSize="13" fill="#6F655E">페이지 넘기기</text>
            </g>
          </g>
        ) : (
          <g>
            <text x="255" y="155" textAnchor="middle" fontSize="18" fill="#4A423D" className="font-legal font-bold">
              제5조(미성년자의 능력)
            </text>
            <text x="145" y="200" fontSize="15" fill="#5C534E" className="font-legal">
              ① 미성년자가 법률행위를 함에는
            </text>
            <text x="145" y="226" fontSize="15" fill="#5C534E" className="font-legal">
              법정대리인의 동의를 얻어야 한다.
            </text>
            <text x="435" y="160" fontSize="16" fill="#5C534E" className="font-legal">
              ② 전항의 규정에 위반한 행위는
            </text>
            <text x="435" y="186" fontSize="16" fill="#5C534E" className="font-legal">
              취소할 수 있다.
            </text>

            {/* Hidden Flyer #02 between pages */}
            <FlyerPaper
              x={495}
              y={260}
              rotate={6}
              scale={2.2}
              collected={flyers.includes(2)}
              onClick={() => onCollectFlyer(2)}
            />

            <g
              className="cursor-pointer"
              onClick={() => {
                onPlaySfx('click');
                setCivilPageFlipped(false);
              }}
            >
              <polygon points="110,492 160,492 110,442" fill="#E8DFD1" stroke={stroke} strokeWidth="1.5" />
              <text x="132" y="476" fontSize="13" fill="#6F655E">이전 페이지</text>
            </g>
          </g>
        )}
      </svg>
    );
  }

  if (zoomTarget === 'reading_window') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill={wallBg} />
        {/* Window Frame */}
        <rect x="110" y="40" width="580" height="410" rx="6" fill={light ? '#F5F0E6' : '#353E52'} stroke={stroke} strokeWidth="3" />
        {/* Night Sky Outside */}
        <rect x="135" y="65" width="530" height="360" fill="#23304A" stroke={stroke} strokeWidth="2" />
        {/* Moon & Stars */}
        <circle cx="545" cy="145" r="36" fill="#FFF3C4" />
        <circle cx="530" cy="135" r="32" fill="#23304A" />
        <circle cx="220" cy="120" r="2.5" fill="#FFF9E2" />
        <circle cx="310" cy="170" r="2" fill="#FFF9E2" />
        <circle cx="420" cy="110" r="3" fill="#FFF9E2" />
        <circle cx="260" cy="240" r="2" fill="#FFF9E2" />
        {/* Campus Silhouettes */}
        <rect x="135" y="330" width="140" height="95" fill="#1A2438" />
        <rect x="305" y="300" width="170" height="125" fill="#1D283E" />
        <rect x="505" y="345" width="160" height="80" fill="#1A2438" />
        <line x1="400" y1="65" x2="400" y2="425" stroke={light ? '#F5F0E6' : '#353E52'} strokeWidth="10" />
        <line x1="400" y1="65" x2="400" y2="425" stroke={stroke} strokeWidth="2" />

        {/* Window Sill */}
        <rect x="85" y="445" width="630" height="55" rx="6" fill={light ? '#EADACA' : '#3B4254'} stroke={stroke} strokeWidth="2.5" />
        {/* Hidden Flyer #04 on lower sill */}
        <FlyerPaper
          x={520}
          y={452}
          rotate={-14}
          scale={1.5}
          collected={flyers.includes(4)}
          onClick={() => onCollectFlyer(4)}
        />
      </svg>
    );
  }

  if (zoomTarget === 'reading_locker') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill={wallBg} />
        <rect x="175" y="45" width="450" height="500" rx="12" fill={mintSoft} stroke={stroke} strokeWidth="3" />

        {!flags.readingLockerOpen ? (
          <g>
            {/* Locker Door */}
            <rect x="200" y="70" width="400" height="450" rx="8" fill={light ? '#CFECE2' : '#3F5959'} stroke={stroke} strokeWidth="2.5" />
            {/* Air Vents */}
            <rect x="245" y="105" width="310" height="12" rx="4" fill={stroke} opacity="0.35" />
            <rect x="245" y="130" width="310" height="12" rx="4" fill={stroke} opacity="0.35" />

            {/* Keypad Panel */}
            <rect x="275" y="180" width="250" height="305" rx="12" fill="#FAF6EE" stroke={stroke} strokeWidth="2.5" />
            {/* Digital Display */}
            <rect x="305" y="202" width="190" height="46" rx="6" fill="#2F3B36" stroke={stroke} strokeWidth="2" />
            <text x="400" y="234" textAnchor="middle" fontSize="26" fill="#9BF0C7" className="font-code font-bold tracking-widest">
              {keypadInput.padEnd(4, '-')}
            </text>

            {/* Digits 1-9 */}
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit, idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              const bx = 307 + col * 64;
              const by = 264 + row * 52;
              return (
                <g key={digit} className="cursor-pointer" onClick={() => handleKeypadPress(digit)}>
                  <rect x={bx} y={by} width="54" height="42" rx="7" fill="#E8E2D6" stroke={stroke} strokeWidth="1.8" />
                  <text x={bx + 27} y={by + 28} textAnchor="middle" fontSize="20" fill="#3D3632" className="font-code font-bold">
                    {digit}
                  </text>
                </g>
              );
            })}
            {/* Bottom Row: Clear, 0, Enter */}
            <g className="cursor-pointer" onClick={() => { onPlaySfx('click'); setKeypadInput(''); }}>
              <rect x="307" y="420" width="54" height="42" rx="7" fill="#F2C8CB" stroke={stroke} strokeWidth="1.8" />
              <text x="334" y="446" textAnchor="middle" fontSize="14" fill="#3D3632" fontWeight="bold">C</text>
            </g>
            <g className="cursor-pointer" onClick={() => handleKeypadPress('0')}>
              <rect x="371" y="420" width="54" height="42" rx="7" fill="#E8E2D6" stroke={stroke} strokeWidth="1.8" />
              <text x="398" y="448" textAnchor="middle" fontSize="20" fill="#3D3632" className="font-code font-bold">0</text>
            </g>
            <g className="cursor-pointer" onClick={handleKeypadSubmit}>
              <rect x="435" y="420" width="54" height="42" rx="7" fill="#B2E2CC" stroke={stroke} strokeWidth="1.8" />
              <text x="462" y="446" textAnchor="middle" fontSize="14" fill="#3D3632" fontWeight="bold">확인</text>
            </g>
          </g>
        ) : (
          <g>
            {/* Open Locker Interior */}
            <rect x="200" y="70" width="400" height="450" rx="8" fill={light ? '#A8BDBA' : '#263338'} stroke={stroke} strokeWidth="2.5" />
            <rect x="200" y="290" width="400" height="16" fill={light ? '#D6ECE4' : '#3A4E54'} stroke={stroke} strokeWidth="2" />
            {!flags.readingKeyTaken && (
              <g
                className="cursor-pointer"
                onClick={() => {
                  onUpdateFlags((f) => ({ ...f, readingKeyTaken: true }));
                  onCollectItem('reading_key', '사물함 안에서 열람실 열쇠를 획득했다!');
                }}
              >
                <circle cx="345" cy="245" r="22" fill="#D9E2EC" stroke={stroke} strokeWidth="2.5" />
                <circle cx="345" cy="245" r="8" fill={light ? '#A8BDBA' : '#263338'} stroke={stroke} strokeWidth="2" />
                <rect x="366" y="238" width="66" height="14" rx="4" fill="#D9E2EC" stroke={stroke} strokeWidth="2.5" />
                <rect x="404" y="252" width="10" height="16" rx="2" fill="#D9E2EC" stroke={stroke} strokeWidth="2" />
                <rect x="418" y="252" width="10" height="12" rx="2" fill="#D9E2EC" stroke={stroke} strokeWidth="2" />
              </g>
            )}
          </g>
        )}
      </svg>
    );
  }

  if (zoomTarget === 'reading_leet') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill={light ? '#EAD8BF' : '#322D28'} />
        <rect
          x="185"
          y="55"
          width="430"
          height="490"
          rx="6"
          fill={light ? '#FFFDF8' : '#D5D8DC'}
          stroke={stroke}
          strokeWidth="3"
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onMessage('이 모든 일의 시작이었다.');
          }}
        />
        <text x="400" y="128" textAnchor="middle" fontSize="26" fill="#3D3632" className="font-legal font-bold">
          법학적성시험 성적표
        </text>
        <line x1="235" y1="154" x2="565" y2="154" stroke="#D5CBBF" strokeWidth="2" />
        <rect x="235" y="190" width="330" height="240" rx="6" fill="#FAF6EE" stroke="#E0D5C5" strokeWidth="1.5" />
        <text x="265" y="246" fontSize="20" fill="#3D3632" className="font-legal">
          응시자: {playerName}
        </text>
        <text x="265" y="302" fontSize="20" fill="#B94A48" className="font-legal font-bold">
          성적: 열람 불가
        </text>
        <text x="265" y="368" fontSize="15" fill="#7A7069">
          (언어이해 · 추리논증 · 논술)
        </text>
      </svg>
    );
  }

  if (zoomTarget === 'reading_notice') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill={wallPanel} />
        <rect x="170" y="55" width="460" height="475" rx="8" fill="#FFFDF7" stroke={stroke} strokeWidth="2.5" />
        <rect x="365" y="42" width="70" height="22" rx="3" fill="#B5DFCE" stroke={stroke} strokeWidth="1.5" />
        <text x="400" y="125" textAnchor="middle" fontSize="26" fill="#3D3632" className="font-legal font-bold">
          퇴실 신청 처리 결과
        </text>
        <line x1="220" y1="150" x2="580" y2="150" stroke="#D5CBBF" strokeWidth="2" />
        <text x="230" y="205" fontSize="20" fill="#4A423D" className="font-legal">
          신청인: {playerName}
        </text>
        <text x="230" y="248" fontSize="20" fill="#B94A48" className="font-legal font-bold">
          처리 결과: 기각
        </text>
        <rect x="220" y="285" width="360" height="160" rx="6" fill="#FAF4E8" stroke="#E0D5C5" strokeWidth="1.5" />
        <text x="400" y="340" textAnchor="middle" fontSize="18" fill="#4A423D" className="font-legal">
          "귀하의 퇴실 신청이 기각되었습니다."
        </text>
        <text x="400" y="385" textAnchor="middle" fontSize="17" fill="#4A423D" className="font-legal">
          "적법한 절차에 따라 퇴실 요건을
        </text>
        <text x="400" y="413" textAnchor="middle" fontSize="17" fill="#4A423D" className="font-legal">
          충족하시기 바랍니다."
        </text>
        <circle cx="535" cy="485" r="24" fill="none" stroke="#C96A6A" strokeWidth="2.5" opacity="0.7" />
        <text x="535" y="491" textAnchor="middle" fontSize="14" fill="#C96A6A" fontWeight="bold" opacity="0.8">기각</text>
      </svg>
    );
  }

  // ROOM DIRECTION VIEWS
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full select-none">
      {/* Base Ceiling, Wall, Floor */}
      <rect x="0" y="0" width="800" height="440" fill={wallBg} />
      <rect x="0" y="440" width="800" height="160" fill={floorBg} />
      <line x1="0" y1="440" x2="800" y2="440" stroke={stroke} strokeWidth="2.5" />
      {/* Baseboard */}
      <rect x="0" y="424" width="800" height="16" fill={light ? '#D6C6B2' : '#2C3240'} stroke={stroke} strokeWidth="1.5" />

      {/* Ceiling Light Fixture */}
      <rect x="310" y="0" width="180" height="18" rx="4" fill={light ? '#FFFDF7' : '#3C4659'} stroke={stroke} strokeWidth="2" />
      {light && <polygon points="310,18 490,18 650,260 150,260" fill="#FFFBEB" opacity="0.16" pointerEvents="none" />}

      {dir === 'front' && (
        <g>
          {/* Window */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('reading_window');
            }}
          >
            <rect x="465" y="70" width="235" height="205" rx="6" fill={light ? '#FAF5EB' : '#343F54'} stroke={stroke} strokeWidth="2.5" />
            <rect x="480" y="85" width="205" height="175" fill="#23304A" stroke={stroke} strokeWidth="2" />
            <circle cx="635" cy="128" r="18" fill="#FFF3C4" />
            <circle cx="627" cy="123" r="16" fill="#23304A" />
            <line x1="582" y1="85" x2="582" y2="260" stroke={light ? '#FAF5EB' : '#343F54'} strokeWidth="6" />
            <rect x="455" y="270" width="255" height="14" rx="3" fill={woodLight} stroke={stroke} strokeWidth="2" />
            {!light && (
              <polygon points="480,260 685,260 760,440 430,440" fill="#A9C7F5" opacity="0.1" pointerEvents="none" />
            )}
          </g>

          {/* Carrel Desk */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('reading_desk');
            }}
          >
            {/* Desk Partition */}
            <rect x="115" y="210" width="295" height="125" rx="6" fill={woodLight} stroke={stroke} strokeWidth="2.5" />
            {/* Desk Surface */}
            <rect x="105" y="335" width="315" height="20" rx="3" fill={woodDark} stroke={stroke} strokeWidth="2.5" />
            {/* Desk Legs */}
            <rect x="122" y="355" width="18" height="125" fill={woodDark} stroke={stroke} strokeWidth="2" />
            <rect x="382" y="355" width="18" height="125" fill={woodDark} stroke={stroke} strokeWidth="2" />
            {/* Small Lamp */}
            <path d="M150 335 L150 280 L182 268" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M170 264 L198 274 L188 286 L162 276 Z" fill={mintSoft} stroke={stroke} strokeWidth="1.5" />
            {/* Bookstand miniature */}
            {!flags.bookstandTaken && (
              <rect x="215" y="295" width="54" height="40" rx="2" fill={light ? '#E9D2B3' : '#63564A'} stroke={stroke} strokeWidth="1.8" />
            )}
            {/* Civil Code miniature */}
            <rect x="292" y="314" width="66" height="21" rx="2" fill={light ? '#C9DFEC' : '#3C4D5E'} stroke={stroke} strokeWidth="1.8" />
          </g>

          {/* Hidden Flyer #03 behind Chair */}
          {flags.readingChairMoved && (
            <FlyerPaper
              x={235}
              y={465}
              rotate={-12}
              scale={1.1}
              collected={flyers.includes(3)}
              onClick={() => onCollectFlyer(3)}
            />
          )}

          {/* Chair (Moves aside when clicked) */}
          <g
            className="cursor-pointer"
            transform={`translate(${flags.readingChairMoved ? 115 : 0}, 0)`}
            onClick={() => {
              onPlaySfx('click');
              if (!flags.readingChairMoved) {
                onUpdateFlags((f) => ({ ...f, readingChairMoved: true }));
                onMessage('의자를 옆으로 밀었다.');
              } else {
                onMessage('열람실 의자다.');
              }
            }}
          >
            <rect x="215" y="340" width="84" height="72" rx="10" fill={light ? '#DFD5EC' : '#4A435C'} stroke={stroke} strokeWidth="2.2" />
            <rect x="208" y="410" width="98" height="16" rx="5" fill={light ? '#CBBCE0' : '#3B344B'} stroke={stroke} strokeWidth="2.2" />
            <line x1="257" y1="426" x2="257" y2="485" stroke={stroke} strokeWidth="6" />
            <line x1="227" y1="485" x2="287" y2="485" stroke={stroke} strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      )}

      {dir === 'right' && (
        <g>
          {/* Wall Clock (11:55 - approaching midnight) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('자정을 향하고 있는 열람실 시계다. 얼른 탈출해야겠다.');
            }}
          >
            <circle cx="220" cy="145" r="48" fill={light ? '#FAF6EE' : '#3C4659'} stroke={stroke} strokeWidth="2.5" />
            <circle cx="220" cy="145" r="40" fill="none" stroke={stroke} strokeWidth="1" opacity="0.25" />
            {/* 12, 3, 6, 9 hour ticks */}
            <line x1="220" y1="104" x2="220" y2="112" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
            <line x1="261" y1="145" x2="253" y2="145" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            <line x1="220" y1="186" x2="220" y2="178" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            <line x1="179" y1="145" x2="187" y2="145" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
            {/* Short Hour Hand (~11:55, nearly at 12) */}
            <line x1="220" y1="145" x2="218" y2="122" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
            {/* Long Minute Hand (at 55 min / 11 o'clock) */}
            <line x1="220" y1="145" x2="203" y2="115" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="220" cy="145" r="3.2" fill={stroke} />
          </g>

          {/* Wall Light Lever (조명 레버) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('switch');
              const nextLight = !light;
              onUpdateFlags((f) => ({ ...f, readingLightOn: nextLight }));
              onMessage(
                nextLight
                  ? '딸깍! 열람실 조명이 다시 켜졌다.'
                  : '딸깍! 열람실의 모든 조명이 꺼졌다.'
              );
            }}
          >
            <rect x="195" y="255" width="52" height="76" rx="6" fill={light ? '#EFE8DA' : '#384152'} stroke={stroke} strokeWidth="2" />
            <rect x="213" y="270" width="16" height="46" rx="4" fill={light ? '#D3CBC0' : '#252B38'} stroke={stroke} strokeWidth="1.5" />
            {/* Lever Handle */}
            <circle cx="221" cy={light ? 280 : 306} r="9" fill={light ? '#A8DFC6' : '#E5989B'} stroke={stroke} strokeWidth="2" />
          </g>

          {/* Locker Unit */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('reading_locker');
            }}
          >
            <rect x="370" y="130" width="240" height="330" rx="8" fill={mintSoft} stroke={stroke} strokeWidth="2.5" />
            <rect x="390" y="150" width="200" height="290" rx="5" fill={light ? '#D6EFE6' : '#405B5B'} stroke={stroke} strokeWidth="2" />
            <rect x="415" y="175" width="150" height="8" rx="3" fill={stroke} opacity="0.3" />
            <rect x="415" y="192" width="150" height="8" rx="3" fill={stroke} opacity="0.3" />
            {/* Keypad mini icon */}
            <rect x="520" y="275" width="42" height="58" rx="4" fill="#FAF6EE" stroke={stroke} strokeWidth="1.8" />
            <circle cx="534" cy="292" r="2.5" fill={flags.readingLockerOpen ? '#65B891' : '#D98287'} />
          </g>
        </g>
      )}

      {dir === 'back' && (
        <g>
          {/* Exit Door */}
          <g
            className="cursor-pointer"
            onClick={() => {
              if (flags.readingDoorUnlocked) {
                onPlaySfx('click');
                onChangeRoom('corridor', 'front');
                onMessage('열람실 문을 열고 중앙 복도로 나왔다.');
              } else if (selectedItem === 'reading_key') {
                onPlaySfx('unlock');
                onRemoveItem('reading_key');
                onUpdateFlags((f) => ({ ...f, readingDoorUnlocked: true }));
                onMessage('열람실 열쇠로 잠금을 해제했다! 이제 복도로 나갈 수 있다.');
              } else {
                onPlaySfx('error');
                onMessage('문이 잠겨 있다. 열람실 열쇠가 필요할 것 같다.');
              }
            }}
          >
            <rect x="275" y="95" width="200" height="345" rx="4" fill={woodLight} stroke={stroke} strokeWidth="3" />
            <rect x="292" y="112" width="166" height="328" fill={light ? '#EAD7BE' : '#4C433B'} stroke={stroke} strokeWidth="2" />
            {/* Frosted glass window in door */}
            <rect x="325" y="142" width="100" height="125" rx="4" fill={light ? '#CFE4F7' : '#2C3A4F'} stroke={stroke} strokeWidth="2" />
            {/* Door Handle */}
            <circle cx="436" cy="292" r="10" fill="#D4C5B2" stroke={stroke} strokeWidth="2" />
            <rect x="424" y="289" width="22" height="6" rx="3" fill="#B8A690" stroke={stroke} strokeWidth="1.5" />
          </g>

          {/* Dismissal Notice (퇴실 기각 안내문) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('reading_notice');
            }}
          >
            <rect x="515" y="160" width="90" height="120" rx="3" fill={light ? '#FFFDF7' : '#8F96A3'} stroke={stroke} strokeWidth="2" />
            <rect x="545" y="154" width="30" height="10" rx="2" fill="#A8DFC6" stroke={stroke} strokeWidth="1" />
            <line x1="530" y1="186" x2="590" y2="186" stroke="#5C534E" strokeWidth="2" />
            <line x1="530" y1="205" x2="585" y2="205" stroke="#B94A48" strokeWidth="2" />
            <line x1="530" y1="224" x2="588" y2="224" stroke="#8C827A" strokeWidth="1.5" />
            <line x1="530" y1="240" x2="578" y2="240" stroke="#8C827A" strokeWidth="1.5" />
            <circle cx="582" cy="260" r="8" fill="none" stroke="#C96A6A" strokeWidth="1.5" />
          </g>
        </g>
      )}

      {dir === 'left' && (
        <g>
          {/* Bookshelf */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage(`${withParticle(playerName, '이/가')} 자주 보던 판례집과 기본서들이 꽂혀 있다.`);
            }}
          >
            <rect x="95" y="95" width="250" height="345" rx="6" fill={woodDark} stroke={stroke} strokeWidth="2.5" />
            {[165, 245, 325, 405].map((sy) => (
              <rect key={sy} x="108" y={sy} width="224" height="12" fill={woodLight} stroke={stroke} strokeWidth="1.5" />
            ))}
            {/* Decorative pastel books */}
            <rect x="120" y="118" width="20" height="47" rx="2" fill="#BFDDF2" stroke={stroke} strokeWidth="1.5" />
            <rect x="142" y="122" width="18" height="43" rx="2" fill="#DFD5EC" stroke={stroke} strokeWidth="1.5" />
            <rect x="162" y="114" width="22" height="51" rx="2" fill="#BEE3D6" stroke={stroke} strokeWidth="1.5" />
            <rect x="195" y="198" width="24" height="47" rx="2" fill="#F2D2B6" stroke={stroke} strokeWidth="1.5" />
            <rect x="221" y="204" width="18" height="41" rx="2" fill="#EBBCC2" stroke={stroke} strokeWidth="1.5" />
            <rect x="125" y="275" width="22" height="50" rx="2" fill="#DFD5EC" stroke={stroke} strokeWidth="1.5" />
            <rect x="149" y="281" width="20" height="44" rx="2" fill="#BFDDF2" stroke={stroke} strokeWidth="1.5" />
          </g>

          {/* Wall Panel (Blank in light, Glow-in-the-dark message in dark!) */}
          <rect
            x="405"
            y="120"
            width="320"
            height="205"
            rx="8"
            fill={light ? '#ECE5D8' : '#182130'}
            stroke={stroke}
            strokeWidth="2.5"
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              if (light) {
                onMessage('아무것도 적혀 있지 않은 깔끔한 벽면 게시판이다.');
              } else {
                onMessage('어둠 속에서 야광 글씨가 또렷하게 빛나고 있다!');
              }
            }}
          />

          {/* Phosphor Glow-in-the-dark Clue: ONLY visible when light is OFF */}
          {!light && (
            <g pointerEvents="none">
              <text
                x="565"
                y="195"
                textAnchor="middle"
                fontSize="24"
                fill="#7EFFD4"
                fontWeight="bold"
                style={{ filter: 'drop-shadow(0 0 6px rgba(126,255,212,0.85))' }}
              >
                "성년의 시작."
              </text>
              <text
                x="565"
                y="242"
                textAnchor="middle"
                fontSize="16"
                fill="#7EFFD4"
                style={{ filter: 'drop-shadow(0 0 5px rgba(126,255,212,0.75))' }}
              >
                조문 번호 두 자리와
              </text>
              <text
                x="565"
                y="268"
                textAnchor="middle"
                fontSize="16"
                fill="#7EFFD4"
                style={{ filter: 'drop-shadow(0 0 5px rgba(126,255,212,0.75))' }}
              >
                나이 두 자리를 이어라.
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
};
