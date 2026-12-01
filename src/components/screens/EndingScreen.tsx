import React from 'react';
import { BookOpen, Home, RotateCcw } from 'lucide-react';
import { SoundEffect } from '../../utils/audio';
import { withParticle } from '../../utils/korean';

interface EndingScreenProps {
  playerName: string;
  collectedFlyersCount: number;
  clicksCount: number;
  elapsedSeconds: number;
  onOpenFlyerAlbum: () => void;
  onContinueCollecting: () => void;
  onReturnTitle: () => void;
  onPlaySfx: (sfx: SoundEffect) => void;
}

function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  if (hours > 0) {
    return `${hours}시간 ${minutes}분 ${seconds}초`;
  }
  return `${minutes}분 ${seconds}초`;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({
  playerName,
  collectedFlyersCount,
  clicksCount,
  elapsedSeconds,
  onOpenFlyerAlbum,
  onContinueCollecting,
  onReturnTitle,
  onPlaySfx,
}) => {
  const isPerfect = collectedFlyersCount >= 20;
  const stroke = '#5C534E';

  return (
    <div className="w-full h-full bg-[#FAF6EE] flex flex-col justify-between overflow-hidden select-none">
      {/* Pastel Dawn Illustration */}
      <div className="relative flex-1 overflow-hidden">
        <svg viewBox="0 0 800 380" className="w-full h-full">
          {/* Sky */}
          <rect
            width="800"
            height="380"
            fill={isPerfect ? '#FCEAD2' : '#DCEEF8'}
          />
          <circle
            cx="400"
            cy="210"
            r="95"
            fill={isPerfect ? '#FFF6B8' : '#FFFDF4'}
            opacity="0.85"
          />
          {/* Law School Gate & Building */}
          <rect x="0" y="295" width="800" height="85" fill="#D5E4D2" />
          <line x1="0" y1="295" x2="800" y2="295" stroke={stroke} strokeWidth="2.5" />
          <rect x="220" y="130" width="360" height="165" rx="6" fill="#FAF6EE" stroke={stroke} strokeWidth="2.5" />
          <rect x="200" y="112" width="400" height="24" rx="4" fill="#B5D4C8" stroke={stroke} strokeWidth="2.5" />
          <text x="400" y="175" textAnchor="middle" fontSize="18" fill="#3D3632" className="font-legal font-bold">
            법학전문대학원
          </text>
          {/* Open Front Doors */}
          <rect x="345" y="210" width="110" height="85" fill="#FFFDF8" stroke={stroke} strokeWidth="2" />
          <rect x="320" y="210" width="25" height="85" fill="#B5D4C8" stroke={stroke} strokeWidth="2" />
          <rect x="455" y="210" width="25" height="85" fill="#B5D4C8" stroke={stroke} strokeWidth="2" />

          {/* Cherry Blossom Petals for Perfect Ending */}
          {isPerfect && (
            <g>
              <circle cx="145" cy="95" r="7" fill="#F5BDC6" />
              <circle cx="195" cy="145" r="5" fill="#F5BDC6" />
              <circle cx="625" cy="105" r="6" fill="#F5BDC6" />
              <circle cx="675" cy="160" r="7" fill="#F5BDC6" />
              <circle cx="515" cy="85" r="5" fill="#F5BDC6" />
              <circle cx="290" cy="80" r="6" fill="#F5BDC6" />
            </g>
          )}
        </svg>

        <div className="absolute top-4 left-4 bg-[#FAF6EE]/90 border-2 border-[#5C534E] rounded-xl px-4 py-1.5">
          <span className="text-xs font-bold text-[#4A423D]">
            {isPerfect ? 'PERFECT ENDING · 완벽 탈출' : 'NORMAL ENDING · 무사 탈출'}
          </span>
        </div>
      </div>

      {/* Narrative & Controls */}
      <div className="p-6 bg-[#FAF6EE] border-t-2 border-[#5C534E]/30 space-y-4">
        <div className="space-y-1.5 text-center">
          <h2 className="text-2xl font-bold text-[#3D3632]">
            {isPerfect
              ? '완벽한 탈출! 행정법 마스터'
              : '무사히 로스쿨 탈출 성공!'}
          </h2>
          {isPerfect ? (
            <p className="text-sm text-[#4A423D] leading-relaxed max-w-xl mx-auto">
              {withParticle(playerName, '은/는')} 건물 곳곳에 숨겨진 행정법 핵심 찌라시 20장을 모두 모아 당당히 정문을 나섰다.
              이제 어떤 불복 절차도, 기습 퀴즈도 두렵지 않다.
              &ldquo;이 사건 퇴실 처분은 적법·타당하게 완결되었다!&rdquo;
            </p>
          ) : (
            <p className="text-sm text-[#4A423D] leading-relaxed max-w-xl mx-auto">
              {withParticle(playerName, '은/는')} 무거운 법전을 뒤로하고 로스쿨 건물 밖으로 걸어 나왔다.
              선선한 새벽 공기를 마시며 대학동 자취방으로 향하지만, 어딘가 빠뜨린 행정법 찌라시 생각이 문득 스쳐 지나간다...
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-[#6B625C] font-code">
          <span>수집한 찌라시: {collectedFlyersCount} / 20</span>
          <span>·</span>
          <span>총 소요 시간: {formatDuration(elapsedSeconds)}</span>
          <span>·</span>
          <span>총 탐색 클릭: {clicksCount}회</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            onClick={() => {
              onPlaySfx('click');
              onOpenFlyerAlbum();
            }}
            className="px-4 py-2 rounded-xl bg-[#FFFDF7] hover:bg-white border-2 border-[#5C534E] text-sm font-bold text-[#3D3632] flex items-center gap-1.5 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>수집한 찌라시 보기</span>
          </button>

          {!isPerfect && (
            <button
              onClick={() => {
                onPlaySfx('click');
                onContinueCollecting();
              }}
              className="px-4 py-2 rounded-xl bg-[#CFE4F7] hover:bg-[#BBD7F2] border-2 border-[#5C534E] text-sm font-bold text-[#2B3745] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>남은 찌라시 마저 찾기</span>
            </button>
          )}

          <button
            onClick={() => {
              onPlaySfx('click');
              onReturnTitle();
            }}
            className="px-5 py-2 rounded-xl bg-[#B2E2CC] hover:bg-[#9FD6BD] border-2 border-[#5C534E] text-sm font-bold text-[#2B3330] flex items-center gap-1.5 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>처음으로</span>
          </button>
        </div>
      </div>
    </div>
  );
};
