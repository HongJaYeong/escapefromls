import React from 'react';
import { SoundEffect } from '../../utils/audio';

interface TitleScreenProps {
  savedPlayerName: string | null;
  onNewGame: () => void;
  onContinue: () => void;
  onHowToPlay: () => void;
  onSettings: () => void;
  onPlaySfx: (sfx: SoundEffect) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  savedPlayerName,
  onNewGame,
  onContinue,
  onHowToPlay,
  onSettings,
  onPlaySfx,
}) => {
  const stroke = '#5C534E';

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#DDF0E9]">
      {/* Pastel Reading Room Backdrop Illustration */}
      <svg viewBox="0 0 800 600" className="w-full h-full">
        {/* Walls & Floor */}
        <rect x="0" y="0" width="800" height="440" fill="#DDF0E9" />
        <rect x="0" y="440" width="800" height="160" fill="#E8DAC4" />
        <line x1="0" y1="440" x2="800" y2="440" stroke={stroke} strokeWidth="2.5" />
        <rect x="0" y="424" width="800" height="16" fill="#D6C6B2" stroke={stroke} strokeWidth="1.5" />

        {/* Left Bookshelf */}
        <rect x="45" y="105" width="165" height="319" rx="6" fill="#D0B28D" stroke={stroke} strokeWidth="2.5" />
        {[175, 250, 325, 395].map((y) => (
          <rect key={y} x="55" y={y} width="145" height="10" fill="#E7CFAF" stroke={stroke} strokeWidth="1.5" />
        ))}
        <rect x="65" y="128" width="18" height="47" rx="2" fill="#CFE4F7" stroke={stroke} strokeWidth="1.5" />
        <rect x="85" y="134" width="16" height="41" rx="2" fill="#DFD5EC" stroke={stroke} strokeWidth="1.5" />
        <rect x="103" y="124" width="20" height="51" rx="2" fill="#BEE3D6" stroke={stroke} strokeWidth="1.5" />
        <rect x="135" y="205" width="22" height="45" rx="2" fill="#F2D2B6" stroke={stroke} strokeWidth="1.5" />
        <rect x="159" y="212" width="16" height="38" rx="2" fill="#EBBCC2" stroke={stroke} strokeWidth="1.5" />

        {/* Right Window with Crescent Moon */}
        <rect x="530" y="75" width="220" height="190" rx="6" fill="#FAF5EB" stroke={stroke} strokeWidth="2.5" />
        <rect x="545" y="90" width="190" height="160" fill="#273652" stroke={stroke} strokeWidth="2" />
        <circle cx="685" cy="135" r="20" fill="#FFF3C4" />
        <circle cx="677" cy="129" r="18" fill="#273652" />
        <circle cx="585" cy="125" r="2.5" fill="#FFF9E2" />
        <circle cx="620" cy="175" r="2" fill="#FFF9E2" />
        <line x1="640" y1="90" x2="640" y2="250" stroke="#FAF5EB" strokeWidth="5" />

        {/* Center Study Carrel Desk */}
        <rect x="245" y="220" width="265" height="115" rx="6" fill="#E7CFAF" stroke={stroke} strokeWidth="2.5" />
        <rect x="235" y="335" width="285" height="18" rx="3" fill="#D0B28D" stroke={stroke} strokeWidth="2.5" />
        <rect x="252" y="353" width="16" height="105" fill="#D0B28D" stroke={stroke} strokeWidth="2" />
        <rect x="486" y="353" width="16" height="105" fill="#D0B28D" stroke={stroke} strokeWidth="2" />
        {/* Warm Lamp */}
        <path d="M275 335 L275 282 L305 270" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M294 265 L322 276 L312 288 L286 277 Z" fill="#BEE3D6" stroke={stroke} strokeWidth="1.8" />
        <polygon points="290,280 315,288 340,335 262,335" fill="#FFF8D6" opacity="0.32" />
        {/* Bookstand & Civil Code */}
        <rect x="342" y="295" width="48" height="40" rx="3" fill="#E9D2B3" stroke={stroke} strokeWidth="1.8" />
        <rect x="415" y="315" width="58" height="20" rx="2" fill="#C9DFEC" stroke={stroke} strokeWidth="1.8" />
        {/* Pastel Chair */}
        <rect x="342" y="348" width="76" height="62" rx="10" fill="#DFD5EC" stroke={stroke} strokeWidth="2.2" />
        <rect x="336" y="408" width="88" height="14" rx="5" fill="#CBBCE0" stroke={stroke} strokeWidth="2.2" />
        <line x1="380" y1="422" x2="380" y2="472" stroke={stroke} strokeWidth="5" />
        <line x1="354" y1="472" x2="406" y2="472" stroke={stroke} strokeWidth="5" strokeLinecap="round" />

        {/* Soft Center Title Card Backdrop */}
        <rect x="170" y="96" width="460" height="144" rx="18" fill="#FAF6EE" fillOpacity="0.92" stroke={stroke} strokeWidth="2.5" />
      </svg>

      {/* Center Title Overlay */}
      <div className="absolute inset-x-0 top-[18%] flex flex-col items-center text-center pointer-events-none px-4">
        <h1 className="text-4xl sm:text-5xl font-bold text-[#3D3632] tracking-tight mb-2">
          로스쿨 탈출하기
        </h1>
        <p className="text-base sm:text-lg text-[#6B625C] tracking-wide font-medium">
          Escape from Law School
        </p>
      </div>

      {/* Bottom Menu Buttons */}
      <div className="absolute inset-x-0 bottom-7 flex flex-col items-center gap-2.5 px-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => {
              onPlaySfx('click');
              onNewGame();
            }}
            className="px-6 py-2.5 rounded-xl bg-[#B2E2CC] hover:bg-[#9FD6BD] border-2 border-[#5C534E] text-[#2B3330] font-bold text-base shadow-sm cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            새 게임
          </button>

          <button
            disabled={!savedPlayerName}
            onClick={() => {
              if (!savedPlayerName) return;
              onPlaySfx('click');
              onContinue();
            }}
            className={`px-6 py-2.5 rounded-xl border-2 font-bold text-base shadow-sm transition-transform whitespace-nowrap ${
              savedPlayerName
                ? 'bg-[#CFE4F7] hover:bg-[#BBD7F2] border-[#5C534E] text-[#2B3745] cursor-pointer active:scale-95'
                : 'bg-[#E8E4DC]/90 border-[#9E958E]/50 text-[#9E958E] cursor-not-allowed'
            }`}
          >
            {savedPlayerName ? `이어하기 (${savedPlayerName})` : '이어하기'}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => {
              onPlaySfx('click');
              onHowToPlay();
            }}
            className="px-4 py-2 rounded-xl bg-[#FAF6EE]/95 hover:bg-white border-2 border-[#5C534E] text-[#4A423D] font-bold text-sm shadow-xs cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            조작 방법
          </button>

          <button
            onClick={() => {
              onPlaySfx('click');
              onSettings();
            }}
            className="px-4 py-2 rounded-xl bg-[#DFD5EC]/95 hover:bg-[#D4C7E6] border-2 border-[#5C534E] text-[#3D3632] font-bold text-sm shadow-xs cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
          >
            음악 및 효과음 설정
          </button>
        </div>
      </div>
    </div>
  );
};
