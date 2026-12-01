import React, { useState } from 'react';
import { RotateCw, X } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { ItemId } from '../../types/game';
import { SoundEffect } from '../../utils/audio';
import { ItemArt } from '../ItemArt';
import { FlyerPaper } from '../common/FlyerPaper';

interface ItemInspectModalProps {
  itemId: ItemId;
  inventory: ItemId[];
  flyers: number[];
  onClose: () => void;
  onPlaySfx: (sfx: SoundEffect) => void;
  onMessage: (msg: string) => void;
  onCollectFlyer: (id: number) => void;
  onCombine: (itemA: ItemId, itemB: ItemId, result: ItemId, msg: string) => void;
}

export const ItemInspectModal: React.FC<ItemInspectModalProps> = ({
  itemId,
  inventory,
  flyers,
  onClose,
  onPlaySfx,
  onMessage,
  onCollectFlyer,
  onCombine,
}) => {
  const item = ITEMS[itemId];
  const [flipped, setFlipped] = useState(false);
  const [batteryCoverOpen, setBatteryCoverOpen] = useState(false);
  const [activeCombineItem, setActiveCombineItem] = useState<ItemId | null>(null);

  const stroke = '#5C534E';
  const canFlip = itemId === 'bookstand' || itemId === 'remote_empty' || itemId === 'remote_working';
  const otherItems = inventory.filter((id) => id !== itemId);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3D3632]/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF6EE] border-2 border-[#5C534E] rounded-2xl shadow-xl w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#EFE7D8] border-b border-[#5C534E]/20 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#3D3632]">{item.name}</h3>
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

        {/* Inspection Canvas */}
        <div className="p-5 space-y-4">
          <div className="relative bg-[#F3ECE0] border-2 border-[#5C534E]/25 rounded-xl h-64 flex items-center justify-center overflow-hidden">
            {/* Bookstand Back Side -> Flyer #01 */}
            {itemId === 'bookstand' && flipped ? (
              <svg viewBox="0 0 240 200" className="w-60 h-52">
                <rect x="40" y="20" width="160" height="140" rx="8" fill="#D5B895" stroke={stroke} strokeWidth="2.5" />
                <rect x="92" y="132" width="56" height="22" rx="4" fill="#B59069" stroke={stroke} strokeWidth="2" />
                <line x1="120" y1="32" x2="120" y2="124" stroke="#B59069" strokeWidth="3" />
                <FlyerPaper
                  x={102}
                  y={52}
                  rotate={-7}
                  scale={1.55}
                  collected={flyers.includes(1)}
                  onClick={() => onCollectFlyer(1)}
                />
              </svg>
            ) : itemId === 'remote_empty' && flipped ? (
              <svg viewBox="0 0 240 200" className="w-60 h-52">
                <rect x="85" y="15" width="70" height="170" rx="12" fill="#DDD8CE" stroke={stroke} strokeWidth="2.5" />
                {!batteryCoverOpen ? (
                  <g
                    className="cursor-pointer"
                    onClick={() => {
                      onPlaySfx('click');
                      setBatteryCoverOpen(true);
                      onMessage('리모컨 뒷면의 배터리 덮개를 열었다. 건전지가 비어 있다.');
                    }}
                  >
                    <rect x="96" y="72" width="48" height="96" rx="6" fill="#C9C3B8" stroke={stroke} strokeWidth="2" />
                    <path d="M112 88 L128 88 L120 79 Z" fill={stroke} />
                    <text x="120" y="128" textAnchor="middle" fontSize="11" fill={stroke} fontWeight="bold">
                      열기
                    </text>
                  </g>
                ) : (
                  <g
                    className="cursor-pointer"
                    onClick={() => {
                      if (activeCombineItem === 'battery') {
                        onCombine(
                          'remote_empty',
                          'battery',
                          'remote_working',
                          '리모컨에 건전지를 끼워 넣었다! 이제 작동할 것 같다.'
                        );
                      } else {
                        onPlaySfx('click');
                        onMessage('건전지 수납부가 비어 있다. 아래에서 건전지를 선택한 뒤 여기를 클릭하자.');
                      }
                    }}
                  >
                    <rect x="96" y="72" width="48" height="96" rx="6" fill="#5D5650" stroke={stroke} strokeWidth="2" />
                    <rect x="102" y="82" width="16" height="76" rx="3" fill="#46403B" stroke="#9E958E" strokeWidth="1.2" />
                    <rect x="122" y="82" width="16" height="76" rx="3" fill="#46403B" stroke="#9E958E" strokeWidth="1.2" />
                    <text x="120" y="124" textAnchor="middle" fontSize="10" fill="#E6DDD0">
                      + -
                    </text>
                  </g>
                )}
              </svg>
            ) : itemId === 'remote_working' && flipped ? (
              <svg viewBox="0 0 240 200" className="w-60 h-52">
                <rect x="85" y="15" width="70" height="170" rx="12" fill="#DDD8CE" stroke={stroke} strokeWidth="2.5" />
                {!batteryCoverOpen ? (
                  <g
                    className="cursor-pointer"
                    onClick={() => {
                      onPlaySfx('click');
                      setBatteryCoverOpen(true);
                    }}
                  >
                    <rect x="96" y="72" width="48" height="96" rx="6" fill="#C9C3B8" stroke={stroke} strokeWidth="2" />
                    <path d="M112 88 L128 88 L120 79 Z" fill={stroke} />
                    <circle cx="120" cy="44" r="4" fill="#81C995" stroke={stroke} strokeWidth="1.2" />
                  </g>
                ) : (
                  <g
                    className="cursor-pointer"
                    onClick={() => {
                      onPlaySfx('click');
                      setBatteryCoverOpen(false);
                    }}
                  >
                    <rect x="96" y="72" width="48" height="96" rx="6" fill="#5D5650" stroke={stroke} strokeWidth="2" />
                    {/* Left installed AA Battery */}
                    <rect x="102" y="84" width="16" height="72" rx="3" fill="#A8DFC6" stroke={stroke} strokeWidth="1.6" />
                    <rect x="102" y="84" width="16" height="20" rx="2" fill="#F4C983" stroke={stroke} strokeWidth="1.5" />
                    <rect x="107" y="80" width="6" height="4" rx="1" fill="#D4D4D8" stroke={stroke} strokeWidth="1.2" />
                    {/* Right installed AA Battery */}
                    <rect x="122" y="84" width="16" height="72" rx="3" fill="#A8DFC6" stroke={stroke} strokeWidth="1.6" />
                    <rect x="122" y="136" width="16" height="20" rx="2" fill="#F4C983" stroke={stroke} strokeWidth="1.5" />
                    <rect x="127" y="156" width="6" height="4" rx="1" fill="#D4D4D8" stroke={stroke} strokeWidth="1.2" />
                  </g>
                )}
              </svg>
            ) : itemId === 'laptop_dead' ? (
              <svg viewBox="0 0 260 200" className="w-64 h-52">
                <rect x="38" y="28" width="168" height="108" rx="8" fill="#D7DADF" stroke={stroke} strokeWidth="2.5" />
                <rect x="50" y="40" width="144" height="84" rx="4" fill="#585F6B" stroke={stroke} strokeWidth="1.8" />
                <text x="122" y="86" textAnchor="middle" fontSize="12" fill="#E5989B" fontWeight="bold">
                  배터리 방전
                </text>
                <path d="M22 138 L222 138 L234 166 L10 166 Z" fill="#E8EAEF" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
                {/* Side Power Port */}
                <g
                  className="cursor-pointer"
                  onClick={() => {
                    if (activeCombineItem === 'charger') {
                      onCombine(
                        'laptop_dead',
                        'charger',
                        'laptop_charged',
                        '노트북에 충전기를 연결했다! 이제 콘센트에 꽂을 수 있다.'
                      );
                    } else {
                      onPlaySfx('click');
                      onMessage('노트북 측면 충전 단자다. 충전기를 선택해 연결할 수 있다.');
                    }
                  }}
                >
                  <circle cx="218" cy="122" r="14" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
                  <circle cx="218" cy="122" r="5" fill="#5C534E" />
                </g>
              </svg>
            ) : (
              <div className="flex flex-col items-center">
                <ItemArt itemId={itemId} size={150} />
              </div>
            )}

            {canFlip && (
              <button
                onClick={() => {
                  onPlaySfx('click');
                  setFlipped((p) => !p);
                }}
                className="absolute bottom-3 right-3 px-3 py-1.5 bg-white hover:bg-[#FAF6EE] border border-[#5C534E] rounded-lg text-xs font-bold text-[#3D3632] flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <RotateCw className="w-3.5 h-3.5" />
                {flipped ? '앞면 보기' : '뒤집어 보기'}
              </button>
            )}
          </div>

          {/* Item Description */}
          <div className="bg-white/75 border border-[#5C534E]/15 rounded-xl p-3.5">
            <p className="text-sm text-[#3D3632] leading-relaxed">{item.description}</p>
          </div>

          {/* Americano Protection Interaction */}
          {itemId === 'americano' && (
            <div className="flex justify-end">
              <button
                onClick={() => {
                  onPlaySfx('error');
                  onMessage('아직 마실 수 없다. 로스쿨생의 생명 유지에 꼭 필요한 물품이다.');
                }}
                className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-[#EFE7D8] hover:bg-[#E5DAC5] border border-[#5C534E]/40 text-[#4A423D] cursor-pointer"
              >
                마셔보기
              </button>
            </div>
          )}

          {/* Combine with another inventory item */}
          {(itemId === 'remote_empty' || itemId === 'laptop_dead') && otherItems.length > 0 && (
            <div className="space-y-2 pt-1 border-t border-[#5C534E]/15">
              <p className="text-xs font-bold text-[#6B625C]">
                다른 아이템과 조합하기 (선택 후 위 장치의 단자나 수납부를 클릭하세요)
              </p>
              <div className="flex flex-wrap gap-2">
                {otherItems.map((oid) => (
                  <button
                    key={oid}
                    onClick={() => {
                      onPlaySfx('click');
                      setActiveCombineItem((prev) => (prev === oid ? null : oid));
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition-colors ${
                      activeCombineItem === oid
                        ? 'bg-[#CFE4F7] border-[#3B82F6] text-[#1E3A5F]'
                        : 'bg-white border-[#5C534E]/30 text-[#4A423D] hover:bg-[#FAF6EE]'
                    }`}
                  >
                    <ItemArt itemId={oid} size={22} />
                    <span>{ITEMS[oid].name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
