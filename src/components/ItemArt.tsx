import React from 'react';
import { ItemId } from '../types/game';

interface ItemArtProps {
  itemId: ItemId;
  size?: number;
  className?: string;
}

export const ItemArt: React.FC<ItemArtProps> = ({ itemId, size = 48, className = '' }) => {
  const stroke = '#5C534E';

  switch (itemId) {
    case 'bookstand':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <path d="M12 46 L52 46 L48 52 L16 52 Z" fill="#D9B99B" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          <rect x="14" y="14" width="36" height="30" rx="3" fill="#EBD4B7" stroke={stroke} strokeWidth="2" />
          <line x1="32" y1="16" x2="32" y2="42" stroke="#C9A882" strokeWidth="1.5" />
          <rect x="18" y="42" width="10" height="4" rx="1" fill="#A98260" stroke={stroke} strokeWidth="1.5" />
          <rect x="36" y="42" width="10" height="4" rx="1" fill="#A98260" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );

    case 'reading_key':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <circle cx="20" cy="32" r="10" fill="#D9E2EC" stroke={stroke} strokeWidth="2" />
          <circle cx="20" cy="32" r="4" fill="#FAF6EE" stroke={stroke} strokeWidth="1.5" />
          <rect x="29" y="29" width="24" height="6" rx="2" fill="#D9E2EC" stroke={stroke} strokeWidth="2" />
          <rect x="42" y="35" width="4" height="7" rx="1" fill="#D9E2EC" stroke={stroke} strokeWidth="1.8" />
          <rect x="48" y="35" width="4" height="5" rx="1" fill="#D9E2EC" stroke={stroke} strokeWidth="1.8" />
        </svg>
      );

    case 'americano':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <path d="M35 8 L39 8 L37 22 L33 22 Z" fill="#A7D7C5" stroke={stroke} strokeWidth="1.6" />
          <path d="M18 22 L46 22 L42 54 C42 56 22 56 22 54 Z" fill="#F2F7FA" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 29 L44 29 L41.5 52 C41.5 53.5 22.5 53.5 22.5 52 Z" fill="#6F4E37" opacity="0.88" />
          <rect x="23" y="31" width="7" height="7" rx="1.5" fill="#DCEEF7" opacity="0.85" transform="rotate(-10 26 34)" />
          <rect x="33" y="32" width="7" height="7" rx="1.5" fill="#DCEEF7" opacity="0.85" transform="rotate(14 36 35)" />
          <ellipse cx="32" cy="22" rx="15" ry="4" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
          <path d="M21 20 C21 16 43 16 43 20" fill="none" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );

    case 'classroom_card':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <rect x="10" y="18" width="44" height="28" rx="4" fill="#CFE4F7" stroke={stroke} strokeWidth="2" />
          <rect x="15" y="24" width="12" height="14" rx="2" fill="#FAF6EE" stroke={stroke} strokeWidth="1.5" />
          <circle cx="21" cy="29" r="2.5" fill="#A99EC7" />
          <path d="M17 36 C17 33 25 33 25 36" fill="#A99EC7" />
          <rect x="32" y="25" width="16" height="3.5" rx="1" fill="#7DA8D6" />
          <rect x="32" y="32" width="12" height="2.5" rx="1" fill="#9BBCE0" />
          <rect x="32" y="37" width="16" height="4" rx="1" fill="#F2D7A0" stroke={stroke} strokeWidth="1" />
        </svg>
      );

    case 'remote_empty':
    case 'remote_working':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <rect x="22" y="8" width="20" height="48" rx="5" fill="#E6E2DA" stroke={stroke} strokeWidth="2" />
          <circle
            cx="32"
            cy="17"
            r="3.5"
            fill={itemId === 'remote_working' ? '#81C995' : '#E5989B'}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect x="26" y="25" width="12" height="6" rx="1.5" fill="#B8D4E8" stroke={stroke} strokeWidth="1.4" />
          <circle cx="28" cy="37" r="2.2" fill="#9E958E" />
          <circle cx="36" cy="37" r="2.2" fill="#9E958E" />
          <circle cx="28" cy="44" r="2.2" fill="#9E958E" />
          <circle cx="36" cy="44" r="2.2" fill="#9E958E" />
          <circle cx="32" cy="50" r="2.2" fill="#9E958E" />
        </svg>
      );

    case 'battery':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <g transform="rotate(-12 24 32)">
            <rect x="16" y="16" width="13" height="34" rx="2.5" fill="#A8DFC6" stroke={stroke} strokeWidth="2" />
            <rect x="16" y="16" width="13" height="10" rx="2" fill="#F4C983" stroke={stroke} strokeWidth="2" />
            <rect x="20" y="12" width="5" height="4" rx="1" fill="#D4D4D8" stroke={stroke} strokeWidth="1.5" />
            <text x="22.5" y="24" textAnchor="middle" fontSize="8" fill={stroke} fontWeight="bold">+</text>
          </g>
          <g transform="rotate(8 42 32)">
            <rect x="34" y="16" width="13" height="34" rx="2.5" fill="#A8DFC6" stroke={stroke} strokeWidth="2" />
            <rect x="34" y="16" width="13" height="10" rx="2" fill="#F4C983" stroke={stroke} strokeWidth="2" />
            <rect x="38" y="12" width="5" height="4" rx="1" fill="#D4D4D8" stroke={stroke} strokeWidth="1.5" />
            <text x="40.5" y="24" textAnchor="middle" fontSize="8" fill={stroke} fontWeight="bold">+</text>
          </g>
        </svg>
      );

    case 'laptop_dead':
    case 'laptop_charged':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <rect x="12" y="14" width="40" height="27" rx="3" fill="#D7DADF" stroke={stroke} strokeWidth="2" />
          <rect
            x="16"
            y="18"
            width="32"
            height="19"
            rx="1.5"
            fill={itemId === 'laptop_charged' ? '#C7E7F8' : '#585F6B'}
            stroke={stroke}
            strokeWidth="1.4"
          />
          <path d="M8 42 L56 42 L59 50 L5 50 Z" fill="#E8EAEF" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          <rect x="26" y="45" width="12" height="3" rx="1" fill="#C4C9D1" />
          {itemId === 'laptop_charged' && (
            <path d="M52 36 C58 36 58 26 55 22" fill="none" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" />
          )}
          {itemId === 'laptop_dead' && (
            <rect x="26" y="24" width="12" height="6" rx="1" fill="none" stroke="#E5989B" strokeWidth="1.5" />
          )}
        </svg>
      );

    case 'prof_key':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <rect x="10" y="22" width="18" height="20" rx="6" fill="#DDD0EE" stroke={stroke} strokeWidth="2" />
          <circle cx="19" cy="32" r="4" fill="#FAF6EE" stroke={stroke} strokeWidth="1.5" />
          <rect x="28" y="29" width="25" height="6" rx="2" fill="#DDD0EE" stroke={stroke} strokeWidth="2" />
          <rect x="42" y="35" width="4" height="7" rx="1" fill="#DDD0EE" stroke={stroke} strokeWidth="1.8" />
          <rect x="48" y="35" width="4" height="6" rx="1" fill="#DDD0EE" stroke={stroke} strokeWidth="1.8" />
        </svg>
      );

    case 'charger':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <rect x="16" y="24" width="20" height="22" rx="4" fill="#F2EFE9" stroke={stroke} strokeWidth="2" />
          <line x1="21" y1="16" x2="21" y2="24" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <line x1="31" y1="16" x2="31" y2="24" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
          <path d="M36 35 C48 35 46 48 52 44 C56 41 52 24 46 20" fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="43" y="14" width="6" height="8" rx="1.5" fill="#B5D9C8" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );

    case 'moot_key':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <circle cx="20" cy="32" r="10" fill="#F2D29B" stroke={stroke} strokeWidth="2" />
          <circle cx="20" cy="32" r="4" fill="#FAF6EE" stroke={stroke} strokeWidth="1.5" />
          <rect x="29" y="29" width="24" height="6" rx="2" fill="#F2D29B" stroke={stroke} strokeWidth="2" />
          <rect x="41" y="35" width="5" height="8" rx="1" fill="#F2D29B" stroke={stroke} strokeWidth="1.8" />
          <rect x="48" y="35" width="4" height="6" rx="1" fill="#F2D29B" stroke={stroke} strokeWidth="1.8" />
        </svg>
      );

    case 'gavel':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <g transform="rotate(-32 32 32)">
            <rect x="17" y="13" width="28" height="14" rx="4" fill="#C99E76" stroke={stroke} strokeWidth="2" />
            <rect x="19" y="13" width="4" height="14" fill="#EBD5B8" stroke={stroke} strokeWidth="1.5" />
            <rect x="39" y="13" width="4" height="14" fill="#EBD5B8" stroke={stroke} strokeWidth="1.5" />
            <rect x="28" y="27" width="6" height="27" rx="3" fill="#D9B48F" stroke={stroke} strokeWidth="2" />
          </g>
        </svg>
      );

    case 'final_key':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className}>
          <path d="M12 32 C12 22 28 22 28 32 C28 42 12 42 12 32 Z" fill="#F7DC94" stroke={stroke} strokeWidth="2" />
          <circle cx="20" cy="32" r="3.5" fill="#A8DEC9" stroke={stroke} strokeWidth="1.5" />
          <rect x="28" y="29" width="26" height="6" rx="2" fill="#F7DC94" stroke={stroke} strokeWidth="2" />
          <rect x="41" y="35" width="4" height="8" rx="1" fill="#F7DC94" stroke={stroke} strokeWidth="1.8" />
          <rect x="48" y="35" width="5" height="9" rx="1" fill="#F7DC94" stroke={stroke} strokeWidth="1.8" />
        </svg>
      );
  }
};
