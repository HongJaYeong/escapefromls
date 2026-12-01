import React, { useState } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { AudioSettings } from '../../types/game';
import { SoundEffect } from '../../utils/audio';
import { sanitizePlayerName } from '../../utils/korean';

interface NameInputModalProps {
  initialName?: string;
  hasExistingSave: boolean;
  onCancel: () => void;
  onStart: (playerName: string) => void;
  onPlaySfx: (sfx: SoundEffect) => void;
}

export const NameInputModal: React.FC<NameInputModalProps> = ({
  initialName = '',
  hasExistingSave,
  onCancel,
  onStart,
  onPlaySfx,
}) => {
  const [rawName, setRawName] = useState(initialName);
  const trimmed = sanitizePlayerName(rawName);
  const canStart = trimmed.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canStart) {
      onPlaySfx('error');
      return;
    }
    onPlaySfx('unlock');
    onStart(trimmed);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3D3632]/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onCancel}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-[#FAF6EE] border-2 border-[#5C534E] rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-[#DDF0E9] border-b border-[#5C534E]/20 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#3D3632]">새 게임 시작</h3>
          <button
            type="button"
            onClick={() => {
              onPlaySfx('click');
              onCancel();
            }}
            className="p-1.5 rounded-lg hover:bg-[#5C534E]/10 text-[#5C534E] cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <label className="block text-base font-bold text-[#3D3632]" htmlFor="player-name-input">
            탈출할 로스쿨생의 이름을 입력하세요.
          </label>
          <input
            id="player-name-input"
            type="text"
            maxLength={15}
            autoFocus
            value={rawName}
            onChange={(e) => setRawName(e.target.value)}
            placeholder="이름 입력 (최대 15자)"
            className="w-full px-4 py-3 rounded-xl bg-white border-2 border-[#5C534E]/40 focus:border-[#5C534E] focus:outline-none text-base text-[#3D3632]"
          />
          <div className="flex items-center justify-between text-xs text-[#7A7069]">
            <span>앞뒤 공백은 자동으로 제거됩니다.</span>
            <span className="font-code">{trimmed.length} / 15</span>
          </div>

          {hasExistingSave && (
            <p className="text-xs text-[#B94A48] bg-[#FCECEC] border border-[#E5B5B5] rounded-lg px-3 py-2">
              새 게임을 시작하면 기존에 저장된 진행 기록이 초기화됩니다.
            </p>
          )}

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                onPlaySfx('click');
                onCancel();
              }}
              className="px-4 py-2 rounded-xl border border-[#5C534E]/40 bg-white hover:bg-[#EFE7D8] text-sm font-bold text-[#4A423D] cursor-pointer"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!canStart}
              className={`px-5 py-2 rounded-xl border-2 border-[#5C534E] text-sm font-bold transition-colors ${
                canStart
                  ? 'bg-[#B2E2CC] hover:bg-[#9FD6BD] text-[#2B3330] cursor-pointer'
                  : 'bg-[#E5E2DC] text-[#9E958E] border-[#9E958E]/40 cursor-not-allowed'
              }`}
            >
              입실하기
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

interface HowToPlayModalProps {
  onClose: () => void;
  onPlaySfx: (sfx: SoundEffect) => void;
}

export const HowToPlayModal: React.FC<HowToPlayModalProps> = ({ onClose, onPlaySfx }) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#3D3632]/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF6EE] border-2 border-[#5C534E] rounded-2xl shadow-xl w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-[#CFE4F7] border-b border-[#5C534E]/20 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#3D3632]">조작 방법</h3>
          <button
            onClick={() => {
              onPlaySfx('click');
              onClose();
            }}
            className="p-1.5 rounded-lg hover:bg-[#5C534E]/10 text-[#5C534E] cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-[#4A423D] leading-relaxed">
          <div className="space-y-1">
            <h4 className="font-bold text-[#3D3632]">1. 공간 탐색과 시점 이동</h4>
            <p>
              화면 안의 문, 책상, 서랍, 시계, 액자 등 다양한 사물을 마우스로 직접 클릭해 조사하세요.
              좌우 화살표를 눌러 방 안의 다른 방향을 살펴볼 수 있으며, 확대 화면에서는 하단의 돌아가기 버튼으로 복귀합니다.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-[#3D3632]">2. 아이템 사용과 세부 조사</h4>
            <p>
              오른쪽 소지품 창에서 아이템을 클릭해 선택한 뒤, 화면 속 장치나 문에 사용하면 작동합니다.
              소지품 창에서 "자세히" 버튼을 누르면 물건을 뒤집거나 덮개를 열고, 다른 아이템과 조합할 수 있습니다.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-[#3D3632]">3. 탈출과 행정법 찌라시 20개</h4>
            <p>
              단서들을 연결해 최종 현관문을 열고 탈출하면 클리어합니다.
              건물 곳곳에 숨겨진 행정법 찌라시 20장을 모두 수집해 탈출하면 특별한 완벽 엔딩을 볼 수 있습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SettingsModalProps {
  settings: AudioSettings;
  onChange: (next: AudioSettings) => void;
  onClose: () => void;
  onPlaySfx: (sfx: SoundEffect) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  onChange,
  onClose,
  onPlaySfx,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#3D3632]/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF6EE] border-2 border-[#5C534E] rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-[#DFD5EC] border-b border-[#5C534E]/20 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#3D3632]">음악 및 효과음 설정</h3>
          <button
            onClick={() => {
              onPlaySfx('click');
              onClose();
            }}
            className="p-1.5 rounded-lg hover:bg-[#5C534E]/10 text-[#5C534E] cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* BGM */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#3D3632]">배경 음악 (BGM)</span>
              <button
                onClick={() => {
                  onPlaySfx('click');
                  onChange({ ...settings, bgmEnabled: !settings.bgmEnabled });
                }}
                className={`px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  settings.bgmEnabled
                    ? 'bg-[#B2E2CC] border-[#5C534E] text-[#2B3330]'
                    : 'bg-[#E5E2DC] border-[#9E958E] text-[#6B625C]'
                }`}
              >
                {settings.bgmEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                {settings.bgmEnabled ? '켜짐' : '꺼짐'}
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              disabled={!settings.bgmEnabled}
              value={settings.bgmVolume}
              onChange={(e) => onChange({ ...settings, bgmVolume: parseFloat(e.target.value) })}
              className="w-full accent-[#7EB8A2] cursor-pointer"
            />
          </div>

          {/* SFX */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#3D3632]">효과음 (SFX)</span>
              <button
                onClick={() => {
                  const next = !settings.sfxEnabled;
                  onChange({ ...settings, sfxEnabled: next });
                  if (next) onPlaySfx('pickup');
                }}
                className={`px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  settings.sfxEnabled
                    ? 'bg-[#CFE4F7] border-[#5C534E] text-[#2B3330]'
                    : 'bg-[#E5E2DC] border-[#9E958E] text-[#6B625C]'
                }`}
              >
                {settings.sfxEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                {settings.sfxEnabled ? '켜짐' : '꺼짐'}
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              disabled={!settings.sfxEnabled}
              value={settings.sfxVolume}
              onChange={(e) => {
                onChange({ ...settings, sfxVolume: parseFloat(e.target.value) });
              }}
              onMouseUp={() => onPlaySfx('click')}
              className="w-full accent-[#8AB6DE] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
