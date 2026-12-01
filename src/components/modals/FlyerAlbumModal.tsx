import React from 'react';
import { X } from 'lucide-react';
import { FLYERS } from '../../data/items';
import { SoundEffect } from '../../utils/audio';

interface FlyerAlbumModalProps {
  collectedFlyers: number[];
  onClose: () => void;
  onPlaySfx: (sfx: SoundEffect) => void;
}

export const FlyerAlbumModal: React.FC<FlyerAlbumModalProps> = ({
  collectedFlyers,
  onClose,
  onPlaySfx,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#3D3632]/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF6EE] border-2 border-[#5C534E] rounded-2xl shadow-xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-[#EFE7D8] border-b border-[#5C534E]/20 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <h3 className="text-lg font-bold text-[#3D3632]">수집한 행정법 찌라시</h3>
            <span className="text-sm font-code font-bold text-[#5C7A6F]">
              {collectedFlyers.length} / 20
            </span>
          </div>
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

        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          {FLYERS.map((flyer) => {
            const isCollected = collectedFlyers.includes(flyer.id);
            return (
              <div
                key={flyer.id}
                className={`rounded-xl border p-3.5 transition-colors ${
                  isCollected
                    ? 'bg-[#FFFDF6] border-[#5C534E]/35'
                    : 'bg-[#F0EAE0]/70 border-[#5C534E]/15'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-code font-bold text-[#6B625C]">
                    #{String(flyer.id).padStart(2, '0')}
                  </span>
                  {isCollected && (
                    <span className="text-[#4F8A73] font-bold">수집 완료</span>
                  )}
                </div>
                {isCollected ? (
                  <>
                    <h4 className="text-sm font-bold text-[#3D3632] mb-1">
                      {flyer.title.replace(/^행정법 찌라시 #\d+ · /, '')}
                    </h4>
                    <p className="text-xs text-[#5C534E] leading-relaxed">
                      {flyer.summary}
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-[#9E958E]">
                    아직 발견하지 못한 찌라시입니다.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
