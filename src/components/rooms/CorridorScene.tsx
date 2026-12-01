import React, { useState } from 'react';
import { RoomSceneProps } from './RoomProps';

export const CorridorScene: React.FC<RoomSceneProps> = ({
  progress,
  selectedItem,
  zoomTarget,
  onSetZoom,
  onMessage,
  onPlaySfx,
  onCollectItem,
  onRemoveItem,
  onUpdateFlags,
  onChangeRoom,
  onTriggerEnding,
}) => {
  const { flags } = progress;
  const dir = progress.currentDirection;
  const stroke = '#5C534E';
  const [placedLaptopKind, setPlacedLaptopKind] = useState<'laptop_dead' | 'laptop_charged'>('laptop_dead');

  // ZOOMED VIEWS
  if (zoomTarget === 'corridor_map') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#ECE6DA" />
        <rect x="85" y="50" width="630" height="490" rx="12" fill="#FFFDF8" stroke={stroke} strokeWidth="3" />
        <text x="400" y="102" textAnchor="middle" fontSize="24" fill="#3D3632" fontWeight="bold">
          법학전문대학원 건물 안내도
        </text>
        <line x1="150" y1="122" x2="650" y2="122" stroke="#D5CBBF" strokeWidth="2" />

        {/* Central Corridor */}
        <rect x="330" y="165" width="140" height="315" rx="8" fill="#E8ECEF" stroke={stroke} strokeWidth="2" />
        <text x="400" y="330" textAnchor="middle" fontSize="16" fill="#4A423D" fontWeight="bold">중앙 복도</text>

        {/* Top: Main Exit */}
        <rect x="345" y="138" width="110" height="34" rx="5" fill="#F2D7A0" stroke={stroke} strokeWidth="2" />
        <text x="400" y="160" textAnchor="middle" fontSize="14" fill="#3D3632" fontWeight="bold">최종 현관문</text>

        {/* Bottom: Reading Room */}
        <rect x="340" y="472" width="120" height="44" rx="6" fill="#D5EFE6" stroke={stroke} strokeWidth="2" />
        <text x="400" y="499" textAnchor="middle" fontSize="15" fill="#3D3632" fontWeight="bold">열람실</text>

        {/* Right Side: Gym & Lecture Hall */}
        <rect x="485" y="185" width="175" height="115" rx="8" fill="#D5E9F7" stroke={stroke} strokeWidth="2" />
        <text x="572" y="249" textAnchor="middle" fontSize="18" fill="#3D3632" fontWeight="bold">체력단련실</text>

        <rect x="485" y="330" width="175" height="115" rx="8" fill="#F4E9D6" stroke={stroke} strokeWidth="2" />
        <text x="572" y="394" textAnchor="middle" fontSize="18" fill="#3D3632" fontWeight="bold">강의실</text>

        {/* Left Side: Prof Office & Moot Court */}
        <rect x="140" y="185" width="175" height="115" rx="8" fill="#E3D9F0" stroke={stroke} strokeWidth="2" />
        <text x="227" y="249" textAnchor="middle" fontSize="18" fill="#3D3632" fontWeight="bold">교수연구실</text>

        <rect x="140" y="330" width="175" height="115" rx="8" fill="#EAD4BE" stroke={stroke} strokeWidth="2" />
        <text x="227" y="394" textAnchor="middle" fontSize="18" fill="#3D3632" fontWeight="bold">모의법정</text>
      </svg>
    );
  }

  if (zoomTarget === 'corridor_board') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#F2EBD9" />
        <rect x="80" y="55" width="640" height="475" rx="10" fill="#D4B595" stroke={stroke} strokeWidth="3" />
        <rect x="100" y="75" width="600" height="435" rx="6" fill="#E7D4BA" stroke={stroke} strokeWidth="2" />

        {/* Notice 1 */}
        <g transform="rotate(-2 240 200)">
          <rect x="130" y="105" width="235" height="175" rx="4" fill="#FFFDF7" stroke={stroke} strokeWidth="2" />
          <circle cx="247" cy="118" r="6" fill="#E5989B" stroke={stroke} strokeWidth="1.5" />
          <text x="247" y="152" textAnchor="middle" fontSize="16" fill="#3D3632" fontWeight="bold">열람실 사석화 금지 공고</text>
          <text x="150" y="186" fontSize="13" fill="#5C534E">장시간 자리를 비울 경우</text>
          <text x="150" y="208" fontSize="13" fill="#5C534E">독서대 및 소지품이 회수될 수</text>
          <text x="150" y="230" fontSize="13" fill="#5C534E">있습니다. (단, 아이스 아메리카노는</text>
          <text x="150" y="252" fontSize="13" fill="#5C534E">생명 유지 물품으로 예외 인정)</text>
        </g>

        {/* Notice 2 */}
        <g transform="rotate(2 540 210)">
          <rect x="420" y="110" width="245" height="185" rx="4" fill="#EFF7F3" stroke={stroke} strokeWidth="2" />
          <circle cx="542" cy="123" r="6" fill="#81C995" stroke={stroke} strokeWidth="1.5" />
          <text x="542" y="156" textAnchor="middle" fontSize="16" fill="#3D3632" fontWeight="bold">행정법 찌라시 분실 신고</text>
          <text x="440" y="190" fontSize="13" fill="#5C534E">"건물 곳곳에 총 20장의</text>
          <text x="440" y="212" fontSize="13" fill="#5C534E">찌라시가 바람에 날려</text>
          <text x="440" y="234" fontSize="13" fill="#5C534E">흩어졌습니다. 주우신 분은</text>
          <text x="440" y="256" fontSize="13" fill="#5C534E">시험 전까지 잘 보관하세요!"</text>
        </g>

        {/* Notice 3 */}
        <rect x="200" y="325" width="400" height="150" rx="5" fill="#F4EFFA" stroke={stroke} strokeWidth="2" />
        <circle cx="400" cy="338" r="6" fill="#B5A6D6" stroke={stroke} strokeWidth="1.5" />
        <text x="400" y="374" textAnchor="middle" fontSize="16" fill="#3D3632" fontWeight="bold">로스쿨생 전용 선반 안내</text>
        <text x="400" y="408" textAnchor="middle" fontSize="14" fill="#5C534E">
          교수연구실 열쇠는 복도 전용 선반 서랍에 보관되어 있습니다.
        </text>
        <text x="400" y="434" textAnchor="middle" fontSize="13" fill="#74698A">
          (독서대 · 노트북 · 출입카드 지정 자리)
        </text>
      </svg>
    );
  }

  if (zoomTarget === 'corridor_device') {
    const slots = flags.corridorSlots;

    const handleSlotClick = (slotType: 'bookstand' | 'laptop' | 'card') => {
      const isFilled = slots[slotType];
      // Retrieve back to inventory after drawer is unlocked
      if (isFilled) {
        if (!flags.corridorDeviceVerified) {
          onPlaySfx('click');
          onMessage('아직 세 자리를 모두 채우지 않았다. 일단 그대로 두자.');
          return;
        }
        onPlaySfx('pickup');
        if (slotType === 'bookstand') {
          onUpdateFlags((f) => ({ ...f, corridorSlots: { ...f.corridorSlots, bookstand: false } }));
          onCollectItem('bookstand', '선반에서 독서대를 다시 챙겼다.');
        } else if (slotType === 'laptop') {
          onUpdateFlags((f) => ({ ...f, corridorSlots: { ...f.corridorSlots, laptop: false } }));
          onCollectItem(placedLaptopKind, '선반에서 노트북을 다시 챙겼다.');
        } else if (slotType === 'card') {
          onUpdateFlags((f) => ({ ...f, corridorSlots: { ...f.corridorSlots, card: false } }));
          onCollectItem('classroom_card', '선반에서 강의실 출입카드를 다시 챙겼다.');
        }
        return;
      }

      // Place matching item onto the shelf
      if (slotType === 'bookstand') {
        if (selectedItem === 'bookstand') {
          onRemoveItem('bookstand');
          const nextSlots = { ...slots, bookstand: true };
          const completed = nextSlots.bookstand && nextSlots.laptop && nextSlots.card;
          onUpdateFlags((f) => ({
            ...f,
            corridorSlots: nextSlots,
            corridorDeviceVerified: f.corridorDeviceVerified || completed,
          }));
          if (completed) {
            onPlaySfx('unlock');
            onMessage('딸칵! 세 물품이 제자리에 놓이자 선반 아래쪽 서랍이 열렸다!');
          } else {
            onPlaySfx('pickup');
            onMessage('선반에 독서대를 올려두었다.');
          }
        } else {
          onPlaySfx('error');
          onMessage('독서대 모양의 자리가 파여 있다. 알맞은 물건을 올려두자.');
        }
      } else if (slotType === 'laptop') {
        if (selectedItem === 'laptop_dead' || selectedItem === 'laptop_charged') {
          const used = selectedItem;
          setPlacedLaptopKind(used);
          onRemoveItem(used);
          const nextSlots = { ...slots, laptop: true };
          const completed = nextSlots.bookstand && nextSlots.laptop && nextSlots.card;
          onUpdateFlags((f) => ({
            ...f,
            corridorSlots: nextSlots,
            corridorDeviceVerified: f.corridorDeviceVerified || completed,
          }));
          if (completed) {
            onPlaySfx('unlock');
            onMessage('딸칵! 세 물품이 제자리에 놓이자 선반 아래쪽 서랍이 열렸다!');
          } else {
            onPlaySfx('pickup');
            onMessage('선반에 노트북을 올려두었다.');
          }
        } else {
          onPlaySfx('error');
          onMessage('노트북 모양의 자리가 파여 있다. 알맞은 물건을 올려두자.');
        }
      } else if (slotType === 'card') {
        if (selectedItem === 'classroom_card') {
          onRemoveItem('classroom_card');
          const nextSlots = { ...slots, card: true };
          const completed = nextSlots.bookstand && nextSlots.laptop && nextSlots.card;
          onUpdateFlags((f) => ({
            ...f,
            corridorSlots: nextSlots,
            corridorDeviceVerified: f.corridorDeviceVerified || completed,
          }));
          if (completed) {
            onPlaySfx('unlock');
            onMessage('딸칵! 세 물품이 제자리에 놓이자 선반 아래쪽 서랍이 열렸다!');
          } else {
            onPlaySfx('pickup');
            onMessage('선반에 출입카드를 올려두었다.');
          }
        } else {
          onPlaySfx('error');
          onMessage('출입카드 모양의 자리가 파여 있다. 알맞은 물건을 올려두자.');
        }
      }
    };

    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#F2EDE2" />
        {/* Pastel Wooden Shelf Unit Body */}
        <rect x="110" y="38" width="580" height="516" rx="14" fill="#D5B895" stroke={stroke} strokeWidth="3" />
        <rect x="130" y="58" width="540" height="476" rx="10" fill="#EFE4D4" stroke={stroke} strokeWidth="2" />

        {/* Wooden Nameplate Header */}
        <rect x="185" y="76" width="430" height="74" rx="8" fill="#FAF7F0" stroke={stroke} strokeWidth="2" />
        <text x="400" y="108" textAnchor="middle" fontSize="22" fill="#3D3632" fontWeight="bold">
          로스쿨생 전용 선반
        </text>
        <text x="400" y="135" textAnchor="middle" fontSize="13.5" fill="#6B625C">
          지정된 자리에 물품을 올려두세요.
        </text>

        {/* Shelf Divider Board */}
        <rect x="130" y="370" width="540" height="16" fill="#C9A882" stroke={stroke} strokeWidth="2" />

        {/* Cubby 1: Bookstand */}
        <g className="cursor-pointer" onClick={() => handleSlotClick('bookstand')}>
          <rect x="164" y="172" width="146" height="196" rx="8" fill="#FAF4E8" stroke={stroke} strokeWidth="2" />
          <text x="237" y="200" textAnchor="middle" fontSize="12.5" fill={slots.bookstand ? '#4F7D6D' : '#78716C'} fontWeight="bold">
            {slots.bookstand ? '독서대 (클릭해 챙기기)' : '독서대 자리'}
          </text>
          {/* Recessed Silhouette */}
          <path d="M196 326 L278 326 L272 336 L202 336 Z" fill="#DFD2C0" stroke={stroke} strokeWidth="1.5" />
          <rect x="198" y="248" width="78" height="76" rx="5" fill={slots.bookstand ? '#EBD4B7' : '#EAE0D2'} stroke={stroke} strokeWidth="2" strokeDasharray={slots.bookstand ? undefined : '4 3'} />
          {slots.bookstand && (
            <g>
              <line x1="237" y1="256" x2="237" y2="316" stroke="#C9A882" strokeWidth="2" />
              <rect x="208" y="316" width="18" height="8" rx="1" fill="#A98260" stroke={stroke} strokeWidth="1.2" />
              <rect x="248" y="316" width="18" height="8" rx="1" fill="#A98260" stroke={stroke} strokeWidth="1.2" />
            </g>
          )}
        </g>

        {/* Cubby 2: Laptop */}
        <g className="cursor-pointer" onClick={() => handleSlotClick('laptop')}>
          <rect x="327" y="172" width="146" height="196" rx="8" fill="#FAF4E8" stroke={stroke} strokeWidth="2" />
          <text x="400" y="200" textAnchor="middle" fontSize="12.5" fill={slots.laptop ? '#4F7D6D' : '#78716C'} fontWeight="bold">
            {slots.laptop ? '노트북 (클릭해 챙기기)' : '노트북 자리'}
          </text>
          <rect x="358" y="250" width="84" height="58" rx="4" fill={slots.laptop ? '#D7DADF' : '#EAE0D2'} stroke={stroke} strokeWidth="2" strokeDasharray={slots.laptop ? undefined : '4 3'} />
          <path d="M348 312 L452 312 L458 332 L342 332 Z" fill={slots.laptop ? '#E8EAEF' : '#DFD2C0'} stroke={stroke} strokeWidth="2" strokeDasharray={slots.laptop ? undefined : '4 3'} />
          {slots.laptop && (
            <rect x="366" y="258" width="68" height="42" rx="2" fill="#585F6B" stroke={stroke} strokeWidth="1.2" />
          )}
        </g>

        {/* Cubby 3: Classroom Card */}
        <g className="cursor-pointer" onClick={() => handleSlotClick('card')}>
          <rect x="490" y="172" width="146" height="196" rx="8" fill="#FAF4E8" stroke={stroke} strokeWidth="2" />
          <text x="563" y="200" textAnchor="middle" fontSize="12.5" fill={slots.card ? '#4F7D6D' : '#78716C'} fontWeight="bold">
            {slots.card ? '출입카드 (클릭해 챙기기)' : '출입카드 자리'}
          </text>
          <rect x="517" y="266" width="92" height="58" rx="6" fill={slots.card ? '#CFE4F7' : '#EAE0D2'} stroke={stroke} strokeWidth="2" strokeDasharray={slots.card ? undefined : '4 3'} />
          {slots.card && (
            <g>
              <rect x="526" y="278" width="22" height="26" rx="2" fill="#FAF6EE" stroke={stroke} strokeWidth="1.2" />
              <rect x="556" y="280" width="40" height="6" rx="1" fill="#7DA8D6" />
              <rect x="556" y="292" width="32" height="4" rx="1" fill="#9BBCE0" />
            </g>
          )}
        </g>

        {/* Lower Built-in Drawer */}
        <g
          className="cursor-pointer"
          onClick={() => {
            if (!flags.corridorDeviceVerified) {
              onPlaySfx('click');
              onMessage('선반 아래쪽 서랍이 잠겨 있다. 위 세 자리에 알맞은 물건을 올려두어야 열릴 것 같다.');
            } else if (!flags.corridorKeyTaken) {
              onUpdateFlags((f) => ({ ...f, corridorKeyTaken: true }));
              onCollectItem('prof_key', '서랍 안에서 교수연구실 열쇠를 획득했다!');
            } else {
              onPlaySfx('click');
              onMessage('서랍 안은 비어 있다. 위 선반에 올려둔 물건은 클릭해서 다시 챙길 수 있다.');
            }
          }}
        >
          <rect
            x="245"
            y="404"
            width="310"
            height="104"
            rx="8"
            fill={flags.corridorDeviceVerified ? '#63564B' : '#DEC3A4'}
            stroke={stroke}
            strokeWidth="2.5"
          />
          {!flags.corridorDeviceVerified ? (
            <g>
              <rect x="362" y="446" width="76" height="14" rx="5" fill="#A98562" stroke={stroke} strokeWidth="1.6" />
              <text x="400" y="432" textAnchor="middle" fontSize="14" fill="#5C534E" fontWeight="bold">
                하단 서랍 (잠김)
              </text>
            </g>
          ) : !flags.corridorKeyTaken ? (
            <g>
              {/* Prof Key inside open drawer */}
              <rect x="330" y="438" width="32" height="34" rx="8" fill="#DDD0EE" stroke="#FAF6EE" strokeWidth="2" />
              <circle cx="346" cy="455" r="6" fill="#63564B" stroke="#FAF6EE" strokeWidth="1.5" />
              <rect x="362" y="450" width="48" height="10" rx="3" fill="#DDD0EE" stroke="#FAF6EE" strokeWidth="2" />
              <rect x="392" y="460" width="6" height="10" fill="#DDD0EE" />
              <rect x="402" y="460" width="6" height="8" fill="#DDD0EE" />
            </g>
          ) : null}
        </g>
      </svg>
    );
  }

  // ROOM DIRECTION VIEWS
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full select-none">
      {/* Wall & Floor */}
      <rect x="0" y="0" width="800" height="440" fill="#F8F3E8" />
      <rect x="0" y="440" width="800" height="160" fill="#E4E7EC" />
      <line x1="0" y1="440" x2="800" y2="440" stroke={stroke} strokeWidth="2.5" />
      <rect x="0" y="424" width="800" height="16" fill="#D5D0C5" stroke={stroke} strokeWidth="1.5" />
      {/* Tile Perspective Lines */}
      <line x1="200" y1="440" x2="80" y2="600" stroke="#CBD2D9" strokeWidth="1.5" />
      <line x1="400" y1="440" x2="400" y2="600" stroke="#CBD2D9" strokeWidth="1.5" />
      <line x1="600" y1="440" x2="720" y2="600" stroke="#CBD2D9" strokeWidth="1.5" />

      {dir === 'front' && (
        <g>
          {/* Main Front Exit Double Door */}
          <g
            className="cursor-pointer"
            onClick={() => {
              if (flags.finalDoorUnlocked || selectedItem === 'final_key') {
                if (!flags.finalDoorUnlocked && selectedItem === 'final_key') {
                  onRemoveItem('final_key');
                  onUpdateFlags((f) => ({ ...f, finalDoorUnlocked: true }));
                }
                onPlaySfx('victory');
                onTriggerEnding();
              } else {
                onPlaySfx('error');
                onMessage('해당 행위에 대한 법률적 검토가 필요합니다.');
              }
            }}
          >
            <rect x="260" y="75" width="280" height="365" rx="6" fill="#B5D4C8" stroke={stroke} strokeWidth="3" />
            <rect x="275" y="92" width="122" height="348" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
            <rect x="403" y="92" width="122" height="348" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
            <rect x="295" y="120" width="82" height="190" rx="4" fill="#D5E9F7" stroke={stroke} strokeWidth="2" />
            <rect x="423" y="120" width="82" height="190" rx="4" fill="#D5E9F7" stroke={stroke} strokeWidth="2" />
            {/* Exit Sign */}
            <rect x="355" y="34" width="90" height="32" rx="4" fill="#81C995" stroke={stroke} strokeWidth="2" />
            <text x="400" y="56" textAnchor="middle" fontSize="15" fill="#FFFFFF" fontWeight="bold">EXIT</text>
            {/* Push bars */}
            <rect x="300" y="330" width="72" height="10" rx="3" fill="#D4B595" stroke={stroke} strokeWidth="1.5" />
            <rect x="428" y="330" width="72" height="10" rx="3" fill="#D4B595" stroke={stroke} strokeWidth="1.5" />
          </g>

          {/* Building Directory Map on Wall */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('corridor_map');
            }}
          >
            <rect x="95" y="135" width="125" height="165" rx="6" fill="#FFFDF7" stroke={stroke} strokeWidth="2.5" />
            <rect x="110" y="150" width="95" height="22" rx="3" fill="#CFE4F7" />
            <text x="157" y="166" textAnchor="middle" fontSize="11" fill="#3D3632" fontWeight="bold">건물 안내도</text>
            <rect x="115" y="185" width="35" height="26" rx="2" fill="#E3D9F0" stroke={stroke} strokeWidth="1" />
            <rect x="165" y="185" width="35" height="26" rx="2" fill="#D5E9F7" stroke={stroke} strokeWidth="1" />
            <rect x="115" y="222" width="35" height="26" rx="2" fill="#EAD4BE" stroke={stroke} strokeWidth="1" />
            <rect x="165" y="222" width="35" height="26" rx="2" fill="#F4E9D6" stroke={stroke} strokeWidth="1" />
            <rect x="135" y="258" width="45" height="24" rx="2" fill="#D5EFE6" stroke={stroke} strokeWidth="1" />
          </g>
        </g>
      )}

      {dir === 'right' && (
        <g>
          {/* Gym Door (Unlocked) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onChangeRoom('gym', 'front');
              onMessage('체력단련실로 들어왔다.');
            }}
          >
            <rect x="95" y="95" width="175" height="345" rx="4" fill="#CFE4F7" stroke={stroke} strokeWidth="3" />
            <rect x="110" y="110" width="145" height="330" fill="#E3F0FA" stroke={stroke} strokeWidth="2" />
            <rect x="135" y="132" width="95" height="34" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="1.8" />
            <text x="182" y="154" textAnchor="middle" fontSize="15" fill="#3D3632" fontWeight="bold">체력단련실</text>
            <circle cx="234" cy="285" r="8" fill="#D4C5B2" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Small Table with Iced Americano */}
          <g>
            <rect x="320" y="340" width="130" height="16" rx="4" fill="#E7CFAF" stroke={stroke} strokeWidth="2" />
            <rect x="335" y="356" width="14" height="84" fill="#D0B28D" stroke={stroke} strokeWidth="2" />
            <rect x="421" y="356" width="14" height="84" fill="#D0B28D" stroke={stroke} strokeWidth="2" />
            {!flags.americanoTaken && (
              <g
                className="cursor-pointer"
                onClick={() => {
                  onUpdateFlags((f) => ({ ...f, americanoTaken: true }));
                  onCollectItem('americano', '아이스 아메리카노를 획득했다. "로스쿨생의 생명 유지에 필요한 물질이다."');
                }}
              >
                <path d="M388 262 L392 262 L390 280 L386 280 Z" fill="#A7D7C5" stroke={stroke} strokeWidth="1.4" />
                <path d="M366 280 L404 280 L398 340 L372 340 Z" fill="#F2F7FA" stroke={stroke} strokeWidth="2" />
                <path d="M368 292 L402 292 L397 338 L373 338 Z" fill="#6F4E37" opacity="0.88" />
                <ellipse cx="385" cy="280" rx="20" ry="5" fill="#FAF6EE" stroke={stroke} strokeWidth="1.8" />
              </g>
            )}
          </g>

          {/* Lecture Hall Door + Card Reader */}
          <g
            className="cursor-pointer"
            onClick={() => {
              if (flags.classroomDoorUnlocked) {
                onPlaySfx('click');
                onChangeRoom('classroom', 'front');
                onMessage('강의실로 들어왔다.');
              } else if (selectedItem === 'classroom_card') {
                onPlaySfx('unlock');
                onUpdateFlags((f) => ({ ...f, classroomDoorUnlocked: true }));
                onMessage('삐빅! 강의실 출입카드가 인식되어 문이 열렸다.');
              } else {
                onPlaySfx('error');
                onMessage('강의실 문이 잠겨 있다. 옆의 카드리더기에 출입카드를 태그해야 한다.');
              }
            }}
          >
            <rect x="505" y="95" width="175" height="345" rx="4" fill="#EAD6BA" stroke={stroke} strokeWidth="3" />
            <rect x="520" y="110" width="145" height="330" fill="#F4E7D3" stroke={stroke} strokeWidth="2" />
            <rect x="545" y="132" width="95" height="34" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="1.8" />
            <text x="592" y="154" textAnchor="middle" fontSize="15" fill="#3D3632" fontWeight="bold">강의실</text>
            <circle cx="540" cy="285" r="8" fill="#D4C5B2" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Card Reader beside Lecture Hall Door */}
          <g
            className="cursor-pointer"
            onClick={() => {
              if (flags.classroomDoorUnlocked) {
                onPlaySfx('click');
                onMessage('강의실 카드리더기에 초록불이 켜져 있다.');
              } else if (selectedItem === 'classroom_card') {
                onPlaySfx('unlock');
                onUpdateFlags((f) => ({ ...f, classroomDoorUnlocked: true }));
                onMessage('삐빅! 강의실 출입카드가 인식되어 문이 열렸다.');
              } else {
                onPlaySfx('error');
                onMessage('출입카드를 대는 카드리더기다. 빨간 불이 들어와 있다.');
              }
            }}
          >
            <rect x="468" y="245" width="28" height="44" rx="4" fill="#E8EAEF" stroke={stroke} strokeWidth="2" />
            <circle cx="482" cy="259" r="4" fill={flags.classroomDoorUnlocked ? '#52C48A' : '#E57373'} />
            <rect x="475" y="270" width="14" height="10" rx="1.5" fill="#B8C4D0" />
          </g>
        </g>
      )}

      {dir === 'left' && (
        <g>
          {/* Professor's Office Door */}
          <g
            className="cursor-pointer"
            onClick={() => {
              if (flags.profDoorUnlocked) {
                onPlaySfx('click');
                onChangeRoom('prof_office', 'front');
                onMessage('교수연구실로 들어왔다.');
              } else if (selectedItem === 'prof_key') {
                onPlaySfx('unlock');
                onRemoveItem('prof_key');
                onUpdateFlags((f) => ({ ...f, profDoorUnlocked: true }));
                onMessage('교수연구실 열쇠로 잠금을 해제했다!');
              } else {
                onPlaySfx('error');
                onMessage('교수연구실 문이 잠겨 있다. 교수연구실 열쇠가 필요하다.');
              }
            }}
          >
            <rect x="90" y="95" width="175" height="345" rx="4" fill="#D9CEE8" stroke={stroke} strokeWidth="3" />
            <rect x="105" y="110" width="145" height="330" fill="#EAE2F3" stroke={stroke} strokeWidth="2" />
            <rect x="130" y="132" width="95" height="34" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="1.8" />
            <text x="177" y="154" textAnchor="middle" fontSize="15" fill="#3D3632" fontWeight="bold">교수연구실</text>
            <circle cx="228" cy="285" r="8" fill="#D4C5B2" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Notice Board */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('corridor_board');
            }}
          >
            <rect x="305" y="135" width="190" height="150" rx="6" fill="#D4B595" stroke={stroke} strokeWidth="2.5" />
            <rect x="317" y="147" width="166" height="126" rx="3" fill="#E7D4BA" stroke={stroke} strokeWidth="1.5" />
            <rect x="330" y="160" width="60" height="50" fill="#FFFDF7" stroke={stroke} strokeWidth="1.2" transform="rotate(-3 360 185)" />
            <rect x="405" y="162" width="62" height="52" fill="#EFF7F3" stroke={stroke} strokeWidth="1.2" transform="rotate(2 435 185)" />
            <rect x="355" y="222" width="90" height="40" fill="#F4EFFA" stroke={stroke} strokeWidth="1.2" />
          </g>

          {/* Moot Court Door */}
          <g
            className="cursor-pointer"
            onClick={() => {
              if (flags.mootDoorUnlocked) {
                onPlaySfx('click');
                onChangeRoom('moot_court', 'front');
                onMessage('모의법정으로 들어왔다.');
              } else if (selectedItem === 'moot_key') {
                onPlaySfx('unlock');
                onRemoveItem('moot_key');
                onUpdateFlags((f) => ({ ...f, mootDoorUnlocked: true }));
                onMessage('모의법정 열쇠로 굳게 닫혀 있던 문을 열었다!');
              } else {
                onPlaySfx('error');
                onMessage('모의법정 문이 잠겨 있다. 모의법정 열쇠가 필요하다.');
              }
            }}
          >
            <rect x="535" y="95" width="175" height="345" rx="4" fill="#DFC3A6" stroke={stroke} strokeWidth="3" />
            <rect x="550" y="110" width="145" height="330" fill="#EED9C4" stroke={stroke} strokeWidth="2" />
            <rect x="575" y="132" width="95" height="34" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="1.8" />
            <text x="622" y="154" textAnchor="middle" fontSize="15" fill="#3D3632" fontWeight="bold">모의법정</text>
            <circle cx="570" cy="285" r="8" fill="#E7C280" stroke={stroke} strokeWidth="2" />
          </g>
        </g>
      )}

      {dir === 'back' && (
        <g>
          {/* Reading Room Door */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onChangeRoom('reading', 'front');
              onMessage('열람실로 돌아왔다.');
            }}
          >
            <rect x="140" y="95" width="180" height="345" rx="4" fill="#CBEADF" stroke={stroke} strokeWidth="3" />
            <rect x="155" y="110" width="150" height="330" fill="#E1F3EC" stroke={stroke} strokeWidth="2" />
            <rect x="182" y="132" width="96" height="34" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="1.8" />
            <text x="230" y="154" textAnchor="middle" fontSize="15" fill="#3D3632" fontWeight="bold">열람실</text>
            <circle cx="284" cy="285" r="8" fill="#D4C5B2" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Law Student Dedicated Shelf (로스쿨생 전용 선반) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('corridor_device');
            }}
          >
            <rect x="425" y="135" width="220" height="245" rx="10" fill="#D5B895" stroke={stroke} strokeWidth="3" />
            <rect x="438" y="148" width="194" height="219" rx="6" fill="#EFE4D4" stroke={stroke} strokeWidth="1.8" />
            <rect x="452" y="158" width="166" height="30" rx="5" fill="#FAF7F0" stroke={stroke} strokeWidth="1.6" />
            <text x="535" y="178" textAnchor="middle" fontSize="12.5" fill="#3D3632" fontWeight="bold">
              로스쿨생 전용 선반
            </text>
            {/* Three Cubbies */}
            <rect x="448" y="200" width="52" height="72" rx="4" fill="#FAF4E8" stroke={stroke} strokeWidth="1.5" />
            <rect x="509" y="200" width="52" height="72" rx="4" fill="#FAF4E8" stroke={stroke} strokeWidth="1.5" />
            <rect x="570" y="200" width="52" height="72" rx="4" fill="#FAF4E8" stroke={stroke} strokeWidth="1.5" />
            {flags.corridorSlots.bookstand && (
              <rect x="458" y="220" width="32" height="36" rx="2" fill="#EBD4B7" stroke={stroke} strokeWidth="1.2" />
            )}
            {flags.corridorSlots.laptop && (
              <rect x="518" y="226" width="34" height="26" rx="2" fill="#D7DADF" stroke={stroke} strokeWidth="1.2" />
            )}
            {flags.corridorSlots.card && (
              <rect x="580" y="232" width="32" height="20" rx="2" fill="#CFE4F7" stroke={stroke} strokeWidth="1.2" />
            )}
            {/* Shelf Board */}
            <rect x="438" y="276" width="194" height="8" fill="#C9A882" stroke={stroke} strokeWidth="1.4" />
            {/* Bottom Drawer */}
            <rect x="475" y="298" width="120" height="52" rx="5" fill={flags.corridorDeviceVerified ? '#63564B' : '#DEC3A4'} stroke={stroke} strokeWidth="1.8" />
            {!flags.corridorDeviceVerified && (
              <rect x="518" y="321" width="34" height="7" rx="3" fill="#A98562" stroke={stroke} strokeWidth="1.2" />
            )}
          </g>
        </g>
      )}
    </svg>
  );
};
