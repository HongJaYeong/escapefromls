import React, { useState } from 'react';
import { ChevronRight, SkipForward } from 'lucide-react';
import { SoundEffect } from '../../utils/audio';
import { withParticle } from '../../utils/korean';

interface OpeningScreenProps {
  playerName: string;
  onComplete: () => void;
  onPlaySfx: (sfx: SoundEffect) => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  playerName,
  onComplete,
  onPlaySfx,
}) => {
  const [step, setStep] = useState(0);
  const stroke = '#5C534E';

  const scenes = [
    {
      text: `${withParticle(playerName, '은/는')} 로스쿨 열람실에서 행정법과 민법을 공부하다가 그만 깜빡 잠이 들고 말았다.`,
      visual: (
        <svg viewBox="0 0 800 420" className="w-full h-full">
          <rect width="800" height="420" fill="#2A3447" />
          <rect x="520" y="55" width="180" height="145" rx="6" fill="#1B2436" stroke="#475569" strokeWidth="3" />
          <circle cx="645" cy="105" r="22" fill="#FFF3C4" />
          <circle cx="635" cy="99" r="20" fill="#1B2436" />
          <rect x="130" y="250" width="420" height="130" rx="8" fill="#534A42" stroke="#2C3446" strokeWidth="3" />
          <rect x="240" y="220" width="140" height="30" rx="4" fill="#A8C6DC" stroke="#2C3446" strokeWidth="2" />
          <text x="200" y="175" fontSize="22" fill="#CBEADF" opacity="0.85">z z Z ...</text>
        </svg>
      ),
    },
    {
      text: '눈을 떠 보니 사방이 고요하고 주변에는 아무도 없다. 집으로 돌아가기 위해 출입문 손잡이를 돌렸지만 문이 꿈쩍도 하지 않는다.',
      visual: (
        <svg viewBox="0 0 800 420" className="w-full h-full">
          <rect width="800" height="420" fill="#DDF0E9" />
          <rect x="0" y="340" width="800" height="80" fill="#E8DAC4" />
          <line x1="0" y1="340" x2="800" y2="340" stroke={stroke} strokeWidth="2.5" />
          <rect x="300" y="65" width="200" height="275" rx="4" fill="#E7CFAF" stroke={stroke} strokeWidth="3" />
          <rect x="315" y="80" width="170" height="260" fill="#F1E0C8" stroke={stroke} strokeWidth="2" />
          <rect x="350" y="110" width="100" height="105" rx="4" fill="#CFE4F7" stroke={stroke} strokeWidth="2" />
          <circle cx="460" cy="235" r="10" fill="#D4C5B2" stroke={stroke} strokeWidth="2" />
          <path d="M475 215 L495 205 M475 235 L500 235 M475 255 L495 265" stroke="#B94A48" strokeWidth="3" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      text: '잠긴 문 옆 벽면에는 낯선 공식 안내문이 한 장 붙어 있었다.',
      visual: (
        <svg viewBox="0 0 800 420" className="w-full h-full">
          <rect width="800" height="420" fill="#EFE7D8" />
          <rect x="205" y="25" width="390" height="370" rx="8" fill="#FFFDF7" stroke={stroke} strokeWidth="3" />
          <rect x="365" y="14" width="70" height="20" rx="3" fill="#B5DFCE" stroke={stroke} strokeWidth="1.5" />
          <text x="400" y="75" textAnchor="middle" fontSize="22" fill="#3D3632" className="font-legal font-bold">
            퇴실 신청 처리 결과
          </text>
          <line x1="250" y1="95" x2="550" y2="95" stroke="#D5CBBF" strokeWidth="2" />
          <text x="255" y="140" fontSize="18" fill="#4A423D" className="font-legal">
            신청인: {playerName}
          </text>
          <text x="255" y="176" fontSize="18" fill="#B94A48" className="font-legal font-bold">
            처리 결과: 기각
          </text>
          <rect x="245" y="205" width="310" height="140" rx="6" fill="#FAF4E8" stroke="#E0D5C5" strokeWidth="1.5" />
          <text x="400" y="250" textAnchor="middle" fontSize="15" fill="#4A423D" className="font-legal">
            "귀하의 퇴실 신청이 기각되었습니다."
          </text>
          <text x="400" y="286" textAnchor="middle" fontSize="14.5" fill="#4A423D" className="font-legal">
            "적법한 절차에 따라 퇴실 요건을
          </text>
          <text x="400" y="312" textAnchor="middle" fontSize="14.5" fill="#4A423D" className="font-legal">
            충족하시기 바랍니다."
          </text>
        </svg>
      ),
    },
    {
      text: `건물 곳곳을 탐색해 정문으로 탈출해야 한다. 한편 건물 안에는 누군가 숨겨둔 행정법 시험 대비 찌라시 20개가 흩어져 있다고 한다. 전부 모아서 탈출하면 특별한 결말을 맞이할지도 모른다!`,
      visual: (
        <svg viewBox="0 0 800 420" className="w-full h-full">
          <rect width="800" height="420" fill="#DFEFE9" />
          <rect x="195" y="65" width="410" height="290" rx="14" fill="#FAF6EE" stroke={stroke} strokeWidth="3" />
          {/* Cute Flyer Stack */}
          <g transform="translate(275, 115) rotate(-8)">
            <rect x="0" y="0" width="90" height="115" rx="4" fill="#FFF8DF" stroke={stroke} strokeWidth="2" />
            <line x1="16" y1="28" x2="74" y2="28" stroke="#9BBCE0" strokeWidth="3" />
            <line x1="16" y1="48" x2="68" y2="48" stroke="#B9B0A8" strokeWidth="2.5" />
            <line x1="16" y1="68" x2="62" y2="68" stroke="#B9B0A8" strokeWidth="2.5" />
          </g>
          <g transform="translate(425, 115) rotate(6)">
            <rect x="0" y="0" width="90" height="115" rx="4" fill="#FFF8DF" stroke={stroke} strokeWidth="2" />
            <line x1="16" y1="28" x2="74" y2="28" stroke="#9BBCE0" strokeWidth="3" />
            <line x1="16" y1="48" x2="68" y2="48" stroke="#B9B0A8" strokeWidth="2.5" />
            <circle cx="65" cy="92" r="8" fill="#E8B4B8" />
          </g>
          <text x="400" y="310" textAnchor="middle" fontSize="20" fill="#3D3632" fontWeight="bold">
            행정법 핵심 찌라시 · 총 20장
          </text>
        </svg>
      ),
    },
  ];

  const isLast = step === scenes.length - 1;

  return (
    <div className="w-full h-full bg-[#FAF6EE] flex flex-col justify-between select-none">
      {/* Top Bar */}
      <div className="px-5 py-2.5 bg-[#EFE7D8] border-b border-[#5C534E]/20 flex items-center justify-between">
        <span className="text-xs font-bold text-[#6B625C]">
          프롤로그 ({step + 1} / {scenes.length})
        </span>
        <button
          onClick={() => {
            onPlaySfx('click');
            onComplete();
          }}
          className="px-3 py-1 rounded-lg bg-white hover:bg-[#FAF6EE] border border-[#5C534E]/35 text-xs font-bold text-[#4A423D] flex items-center gap-1 cursor-pointer"
        >
          <span>건너뛰기</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Visual Frame */}
      <div className="flex-1 overflow-hidden bg-[#EFE7D8]">{scenes[step].visual}</div>

      {/* Story Text & Next Button */}
      <div className="p-5 bg-[#FAF6EE] border-t-2 border-[#5C534E]/30 flex flex-col sm:flex-row items-center justify-between gap-4 min-h-[120px]">
        <p className="text-sm sm:text-base text-[#3D3632] leading-relaxed flex-1">
          {scenes[step].text}
        </p>
        <button
          onClick={() => {
            onPlaySfx(isLast ? 'unlock' : 'click');
            if (isLast) {
              onComplete();
            } else {
              setStep((s) => s + 1);
            }
          }}
          className="px-5 py-2.5 rounded-xl bg-[#B2E2CC] hover:bg-[#9FD6BD] border-2 border-[#5C534E] text-[#2B3330] font-bold text-sm flex items-center gap-1.5 shrink-0 cursor-pointer transition-transform active:scale-95"
        >
          <span>{isLast ? '탐색 시작' : '다음'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
