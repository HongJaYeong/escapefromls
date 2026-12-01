import React, { useState } from 'react';
import { RoomSceneProps } from './RoomProps';
import { FlyerPaper } from '../common/FlyerPaper';

export const MootCourtScene: React.FC<RoomSceneProps> = ({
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

  const [evidenceCode, setEvidenceCode] = useState<string>('');
  const [gallerySeatLifted, setGallerySeatLifted] = useState<boolean>(false);

  const handleEvidenceDigit = (d: string) => {
    onPlaySfx('keypad');
    if (evidenceCode.length >= 4) return;
    setEvidenceCode((p) => p + d);
  };

  const handleEvidenceSubmit = () => {
    if (evidenceCode === '1235') {
      onPlaySfx('unlock');
      onUpdateFlags((f) => ({ ...f, mootEvidenceOpen: true }));
      onMessage('철컥! 증거물 보관함이 열렸다.');
      setEvidenceCode('');
    } else {
      onPlaySfx('error');
      onMessage('증거물 보관함 비밀번호가 맞지 않는다.');
      setEvidenceCode('');
    }
  };

  const handleStrikeGavel = () => {
    if (flags.mootGavelStruck) {
      onPlaySfx('click');
      onMessage('이미 퇴실 허가 판결이 확정되었다.');
      return;
    }
    if (selectedItem === 'gavel') {
      onPlaySfx('gavel');
      window.setTimeout(() => onPlaySfx('gavel'), 220);
      window.setTimeout(() => onPlaySfx('gavel'), 440);
      window.setTimeout(() => onPlaySfx('unlock'), 700);
      onRemoveItem('gavel');
      onUpdateFlags((f) => ({
        ...f,
        mootGavelStruck: true,
        mootJudgeDrawerOpen: true,
      }));
      onMessage(`탕! 탕! 탕! "${playerName}의 퇴실 기각 처분을 취소한다. 퇴실을 허가한다!" 재판장석 서랍이 열렸다!`);
    } else {
      onPlaySfx('click');
      onMessage('판결을 선고할 때 법봉을 내리치는 원목 타격판이다.');
    }
  };

  // ZOOMED VIEWS
  if (zoomTarget === 'moot_clock') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#EFE4D6" />
        <circle cx="400" cy="255" r="165" fill="#D5B895" stroke={stroke} strokeWidth="4" />
        <circle cx="400" cy="255" r="142" fill="#FFFDF8" stroke={stroke} strokeWidth="2.5" />
        {/* 12 Hour Markers */}
        {[...Array(12)].map((_, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x1 = 400 + Math.cos(angle) * 118;
          const y1 = 255 + Math.sin(angle) * 118;
          const x2 = 400 + Math.cos(angle) * 132;
          const y2 = 255 + Math.sin(angle) * 132;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={i % 3 === 0 ? 4 : 2} strokeLinecap="round" />;
        })}
        {/* Hour hand at ~9:35 (between 9 and 10) */}
        <line x1="400" y1="255" x2="322" y2="232" stroke={stroke} strokeWidth="7" strokeLinecap="round" />
        {/* Minute hand at 35 min (pointing to 7) */}
        <line x1="400" y1="255" x2="345" y2="355" stroke="#B94A48" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="400" cy="255" r="8" fill={stroke} />

        {/* Brass Plaque */}
        <rect x="295" y="455" width="210" height="54" rx="8" fill="#F2D7A0" stroke={stroke} strokeWidth="2.5" />
        <text x="400" y="489" textAnchor="middle" fontSize="20" fill="#3D3632" className="font-code font-bold">
          정지 시각 09:35
        </text>
      </svg>
    );
  }

  if (zoomTarget === 'moot_judge_bench') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#EFE4D6" />
        {/* Bench Top */}
        <rect x="85" y="85" width="630" height="235" rx="10" fill="#D5B895" stroke={stroke} strokeWidth="3" />
        <rect x="105" y="105" width="590" height="195" rx="6" fill="#E6CFAF" stroke={stroke} strokeWidth="2" />

        {/* Written Judgment (판결문) */}
        <g
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            onMessage('');
            onSetZoom('moot_judgment');
          }}
        >
          <rect x="175" y="130" width="185" height="145" rx="5" fill="#FFFDF8" stroke={stroke} strokeWidth="2.2" transform="rotate(-3 267 202)" />
          <text x="267" y="172" textAnchor="middle" fontSize="18" fill="#3D3632" className="font-legal font-bold" transform="rotate(-3 267 172)">
            판 결 문
          </text>
          <line x1="205" y1="190" x2="330" y2="184" stroke="#D5CBBF" strokeWidth="1.8" />
          <line x1="205" y1="212" x2="332" y2="206" stroke="#9AA5B1" strokeWidth="1.5" />
          <line x1="205" y1="232" x2="320" y2="226" stroke="#9AA5B1" strokeWidth="1.5" />
          <line x1="205" y1="252" x2="310" y2="246" stroke="#9AA5B1" strokeWidth="1.5" />
        </g>

        {/* Gavel Sounding Block (타격판) */}
        <g className="cursor-pointer" onClick={handleStrikeGavel}>
          <ellipse cx="525" cy="215" rx="74" ry="26" fill="#B58A63" stroke={stroke} strokeWidth="2.5" />
          <ellipse cx="525" cy="208" rx="64" ry="20" fill="#C99E76" stroke={stroke} strokeWidth="2" />
          {flags.mootGavelStruck && (
            <g transform="translate(505, 165) rotate(-25)">
              <rect x="0" y="0" width="46" height="22" rx="5" fill="#B58A63" stroke={stroke} strokeWidth="2" />
              <rect x="18" y="22" width="10" height="44" rx="4" fill="#D9B48F" stroke={stroke} strokeWidth="2" />
            </g>
          )}
        </g>

        {/* Lower Drawer on Judge's Bench */}
        <g
          className="cursor-pointer"
          onClick={() => {
            if (!flags.mootJudgeDrawerOpen) {
              onPlaySfx('error');
              onMessage('재판장석 하단 서랍이다. 정식 퇴실 허가 선고 후에만 열리는 것 같다.');
            } else if (!flags.mootFinalKeyTaken) {
              onUpdateFlags((f) => ({ ...f, mootFinalKeyTaken: true }));
              onCollectItem('final_key', '재판장석 서랍에서 최종 현관문 열쇠를 획득했다! 이제 로스쿨 정문으로 나갈 수 있다!');
            } else {
              onPlaySfx('click');
              onMessage('서랍 안은 비어 있다.');
            }
          }}
        >
          <rect
            x="225"
            y="360"
            width="350"
            height="155"
            rx="10"
            fill={flags.mootJudgeDrawerOpen ? '#5C4E43' : '#C9A882'}
            stroke={stroke}
            strokeWidth="3"
          />
          {!flags.mootJudgeDrawerOpen ? (
            <g>
              <rect x="355" y="425" width="90" height="16" rx="5" fill="#9E8264" stroke={stroke} strokeWidth="1.8" />
              <text x="400" y="400" textAnchor="middle" fontSize="14" fill="#4A423D" fontWeight="bold">
                재판장석 서랍 (잠김)
              </text>
            </g>
          ) : !flags.mootFinalKeyTaken ? (
            <g>
              <path d="M325 438 C325 415 362 415 362 438 C362 461 325 461 325 438 Z" fill="#F7DC94" stroke="#FAF6EE" strokeWidth="2.5" />
              <circle cx="343" cy="438" r="7" fill="#A8DEC9" stroke="#FAF6EE" strokeWidth="1.5" />
              <rect x="362" y="431" width="76" height="14" rx="4" fill="#F7DC94" stroke="#FAF6EE" strokeWidth="2.5" />
              <rect x="402" y="445" width="10" height="18" rx="2" fill="#F7DC94" stroke="#FAF6EE" strokeWidth="2" />
              <rect x="420" y="445" width="12" height="20" rx="2" fill="#F7DC94" stroke="#FAF6EE" strokeWidth="2" />
            </g>
          ) : null}
        </g>
      </svg>
    );
  }

  if (zoomTarget === 'moot_judgment') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#D5B895" />
        <rect x="135" y="45" width="530" height="505" rx="8" fill="#FFFDF8" stroke={stroke} strokeWidth="3" />
        <text x="400" y="102" textAnchor="middle" fontSize="26" fill="#3D3632" className="font-legal font-bold">
          판 결 문
        </text>
        <line x1="185" y1="124" x2="615" y2="124" stroke="#D5CBBF" strokeWidth="2" />
        <text x="195" y="168" fontSize="17" fill="#4A423D" className="font-legal">
          사건: 2026구합 퇴실 기각 처분 취소 청구
        </text>
        <text x="195" y="202" fontSize="17" fill="#4A423D" className="font-legal">
          신청인(원고): {playerName}
        </text>
        <rect x="190" y="232" width="420" height="255" rx="8" fill="#FAF5EA" stroke="#DFD5C5" strokeWidth="1.5" />
        <text x="400" y="272" textAnchor="middle" fontSize="18" fill="#3D3632" className="font-legal font-bold">
          주 문
        </text>
        <text x="215" y="315" fontSize="15" fill="#4A423D" className="font-legal">
          1. 원고석 법전이 가리키는 '신체의 자유' 헌법 조문
        </text>
        <text x="235" y="343" fontSize="15" fill="#4A423D" className="font-legal">
          번호 두 자리와 법정 시계가 멈춘 '분(Minute)'
        </text>
        <text x="235" y="371" fontSize="15" fill="#4A423D" className="font-legal">
          두 자리를 차례로 이어 증거물 보관함을 열라.
        </text>
        <text x="215" y="415" fontSize="15" fill="#4A423D" className="font-legal">
          2. 보관함에서 법봉을 회수하여 재판장석 타격판에
        </text>
        <text x="235" y="443" fontSize="15" fill="#4A423D" className="font-legal">
          두드리면 정식 퇴실 허가가 확정된다.
        </text>
      </svg>
    );
  }

  if (zoomTarget === 'moot_plaintiff') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#EFE4D6" />
        <rect x="120" y="55" width="560" height="315" rx="10" fill="#FAF6EC" stroke={stroke} strokeWidth="3" />
        <rect x="135" y="70" width="530" height="285" rx="6" fill="#E3D2BE" stroke={stroke} strokeWidth="2" />
        <text x="400" y="102" textAnchor="middle" fontSize="16" fill="#4A423D" fontWeight="bold">
          원고석 · 대한민국 헌법
        </text>

        {/* Open Constitution Book */}
        <rect x="180" y="118" width="440" height="220" rx="6" fill="#FFFDF8" stroke={stroke} strokeWidth="2.5" />
        <line x1="400" y1="118" x2="400" y2="338" stroke="#C9B9A6" strokeWidth="2" />
        <rect x="202" y="156" width="176" height="90" rx="4" fill="#FFF4B8" opacity="0.65" />
        <text x="290" y="188" textAnchor="middle" fontSize="20" fill="#3D3632" className="font-legal font-bold">
          헌법 제12조
        </text>
        <text x="290" y="222" textAnchor="middle" fontSize="17" fill="#3D3632" className="font-legal font-bold">
          (신체의 자유)
        </text>
        <text x="422" y="170" fontSize="13.5" fill="#4A423D" className="font-legal">
          ① 모든 국민은 신체의 자유를
        </text>
        <text x="422" y="198" fontSize="13.5" fill="#4A423D" className="font-legal">
          가진다. 누구든지 법률에 의하지
        </text>
        <text x="422" y="226" fontSize="13.5" fill="#4A423D" className="font-legal">
          아니하고는 체포·구속·압수·수색
        </text>
        <text x="422" y="254" fontSize="13.5" fill="#4A423D" className="font-legal">
          또는 심문을 받지 아니한다.
        </text>

        {/* Open shelf underneath Plaintiff's desk -> Flyer #17 */}
        <rect x="150" y="395" width="500" height="140" rx="8" fill="#B59674" stroke={stroke} strokeWidth="2.5" />
        <text x="400" y="425" textAnchor="middle" fontSize="13" fill="#EFE4D6">
          원고석 하단 선반
        </text>
        <FlyerPaper
          x={215}
          y={460}
          rotate={-10}
          scale={1.4}
          collected={flyers.includes(17)}
          onClick={() => onCollectFlyer(17)}
        />
      </svg>
    );
  }

  if (zoomTarget === 'moot_defendant') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#EFE4D6" />
        <rect x="120" y="95" width="560" height="390" rx="10" fill="#D9BE9E" stroke={stroke} strokeWidth="3" />
        <rect x="145" y="120" width="510" height="340" rx="6" fill="#EBD7BE" stroke={stroke} strokeWidth="2" />

        {/* Flyer #18 hidden under Defendant's brief folder */}
        {flags.mootDefendantPaperMoved && (
          <FlyerPaper
            x={370}
            y={255}
            rotate={8}
            scale={1.8}
            collected={flyers.includes(18)}
            onClick={() => onCollectFlyer(18)}
          />
        )}

        {/* Defendant Brief Folder */}
        <g
          transform={`translate(${flags.mootDefendantPaperMoved ? 165 : 0}, ${flags.mootDefendantPaperMoved ? -45 : 0})`}
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            if (!flags.mootDefendantPaperMoved) {
              onUpdateFlags((f) => ({ ...f, mootDefendantPaperMoved: true }));
              onMessage('피고측 준비서면 철을 옆으로 치웠다.');
            } else {
              onMessage(`피고측 준비서면: "${playerName}의 밤샘 공부 후 무단 퇴실 방지를 위한 정당한 조치였음을 항변함."`);
            }
          }}
        >
          <rect x="255" y="185" width="290" height="215" rx="6" fill="#CFE4F7" stroke={stroke} strokeWidth="2.5" />
          <rect x="275" y="205" width="250" height="175" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="1.8" />
          <text x="400" y="262" textAnchor="middle" fontSize="18" fill="#3D3632" fontWeight="bold">
            피고측 준비서면
          </text>
          <text x="400" y="305" textAnchor="middle" fontSize="13.5" fill="#5C534E">
            사건명: 퇴실 기각 처분 취소
          </text>
        </g>
      </svg>
    );
  }

  if (zoomTarget === 'moot_gallery') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#EFE4D6" />
        {/* Gallery Benches */}
        <rect x="100" y="130" width="600" height="75" rx="8" fill="#C9A882" stroke={stroke} strokeWidth="2.5" />
        <rect x="100" y="235" width="600" height="105" rx="8" fill="#D5B895" stroke={stroke} strokeWidth="2.5" />
        <rect x="100" y="375" width="600" height="115" rx="8" fill="#C9A882" stroke={stroke} strokeWidth="2.5" />

        {/* Flyer #19 tucked in seat gap */}
        {gallerySeatLifted && (
          <FlyerPaper
            x={475}
            y={305}
            rotate={-12}
            scale={1.5}
            collected={flyers.includes(19)}
            onClick={() => onCollectFlyer(19)}
          />
        )}

        {/* Seat cushion on middle bench */}
        <g
          transform={`translate(0, ${gallerySeatLifted ? -28 : 0})`}
          className="cursor-pointer"
          onClick={() => {
            onPlaySfx('click');
            if (!gallerySeatLifted) {
              setGallerySeatLifted(true);
              onMessage('방청석 방석을 살짝 들어 올렸다.');
            } else {
              onMessage('방청석 나무 벤치다.');
            }
          }}
        >
          <rect x="420" y="245" width="210" height="78" rx="10" fill="#DFD5EC" stroke={stroke} strokeWidth="2.2" />
          <text x="525" y="290" textAnchor="middle" fontSize="13" fill="#5C534E">
            방청석 방석
          </text>
        </g>
      </svg>
    );
  }

  if (zoomTarget === 'moot_evidence') {
    return (
      <svg viewBox="0 0 800 600" className="w-full h-full select-none">
        <rect width="800" height="600" fill="#ECE1D3" />
        <rect x="165" y="45" width="470" height="505" rx="12" fill="#C9A882" stroke={stroke} strokeWidth="3" />

        {!flags.mootEvidenceOpen ? (
          <g>
            <rect x="195" y="75" width="410" height="445" rx="8" fill="#E3D0B8" stroke={stroke} strokeWidth="2.5" />
            <text x="400" y="122" textAnchor="middle" fontSize="20" fill="#3D3632" fontWeight="bold">
              증거물 보관함
            </text>
            {/* Digital Keypad */}
            <rect x="275" y="150" width="250" height="335" rx="12" fill="#FAF6EE" stroke={stroke} strokeWidth="2.5" />
            <rect x="305" y="172" width="190" height="46" rx="6" fill="#2F3B36" stroke={stroke} strokeWidth="2" />
            <text x="400" y="204" textAnchor="middle" fontSize="26" fill="#9BF0C7" className="font-code font-bold tracking-widest">
              {evidenceCode.padEnd(4, '-')}
            </text>

            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit, idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              const bx = 307 + col * 64;
              const by = 236 + row * 54;
              return (
                <g key={digit} className="cursor-pointer" onClick={() => handleEvidenceDigit(digit)}>
                  <rect x={bx} y={by} width="54" height="44" rx="7" fill="#E8E2D6" stroke={stroke} strokeWidth="1.8" />
                  <text x={bx + 27} y={by + 29} textAnchor="middle" fontSize="20" fill="#3D3632" className="font-code font-bold">
                    {digit}
                  </text>
                </g>
              );
            })}
            <g className="cursor-pointer" onClick={() => { onPlaySfx('click'); setEvidenceCode(''); }}>
              <rect x="307" y="398" width="54" height="44" rx="7" fill="#F2C8CB" stroke={stroke} strokeWidth="1.8" />
              <text x="334" y="425" textAnchor="middle" fontSize="14" fill="#3D3632" fontWeight="bold">C</text>
            </g>
            <g className="cursor-pointer" onClick={() => handleEvidenceDigit('0')}>
              <rect x="371" y="398" width="54" height="44" rx="7" fill="#E8E2D6" stroke={stroke} strokeWidth="1.8" />
              <text x="398" y="427" textAnchor="middle" fontSize="20" fill="#3D3632" className="font-code font-bold">0</text>
            </g>
            <g className="cursor-pointer" onClick={handleEvidenceSubmit}>
              <rect x="435" y="398" width="54" height="44" rx="7" fill="#B2E2CC" stroke={stroke} strokeWidth="1.8" />
              <text x="462" y="425" textAnchor="middle" fontSize="14" fill="#3D3632" fontWeight="bold">확인</text>
            </g>
          </g>
        ) : (
          <g>
            <rect x="195" y="75" width="410" height="445" rx="8" fill="#5D4F44" stroke={stroke} strokeWidth="2.5" />
            {/* Velvet Cushion */}
            <rect x="255" y="215" width="290" height="120" rx="10" fill="#9E5B68" stroke="#FAF6EE" strokeWidth="2" />
            <rect x="195" y="365" width="410" height="16" fill="#C9A882" stroke={stroke} strokeWidth="2" />

            {/* Flyer #20 inside unlocked Evidence Cabinet */}
            <FlyerPaper
              x={245}
              y={420}
              rotate={10}
              scale={1.5}
              collected={flyers.includes(20)}
              onClick={() => onCollectFlyer(20)}
            />

            {/* Gavel on Cushion */}
            {!flags.mootGavelTaken && (
              <g
                className="cursor-pointer"
                onClick={() => {
                  onUpdateFlags((f) => ({ ...f, mootGavelTaken: true }));
                  onCollectItem('gavel', '증거물 보관함에서 법봉을 회수했다!');
                }}
              >
                <g transform="translate(335, 250) rotate(-18)">
                  <rect x="0" y="0" width="76" height="32" rx="8" fill="#C99E76" stroke="#FAF6EE" strokeWidth="2.5" />
                  <rect x="6" y="0" width="10" height="32" fill="#EBD5B8" stroke="#FAF6EE" strokeWidth="1.5" />
                  <rect x="60" y="0" width="10" height="32" fill="#EBD5B8" stroke="#FAF6EE" strokeWidth="1.5" />
                  <rect x="32" y="32" width="12" height="62" rx="5" fill="#D9B48F" stroke="#FAF6EE" strokeWidth="2.5" />
                </g>
              </g>
            )}
          </g>
        )}
      </svg>
    );
  }

  // ROOM DIRECTION VIEWS
  return (
    <svg viewBox="0 0 800 600" className="w-full h-full select-none">
      {/* Wall & Floor */}
      <rect x="0" y="0" width="800" height="440" fill="#F4ECE1" />
      <rect x="0" y="180" width="800" height="260" fill="#E7D4BD" />
      <rect x="0" y="440" width="800" height="160" fill="#DFCBB4" />
      <line x1="0" y1="180" x2="800" y2="180" stroke={stroke} strokeWidth="2" />
      <line x1="0" y1="440" x2="800" y2="440" stroke={stroke} strokeWidth="2.5" />

      {dir === 'front' && (
        <g>
          {/* Korean Moot Court Architectural Wood Paneling behind Judge's Bench */}
          <rect x="140" y="45" width="520" height="135" fill="#E3CEB4" stroke={stroke} strokeWidth="2" />
          <rect x="160" y="60" width="135" height="105" rx="3" fill="#ECDAC4" stroke="#B59674" strokeWidth="1.8" />
          <rect x="315" y="60" width="170" height="105" rx="3" fill="#ECDAC4" stroke="#B59674" strokeWidth="1.8" />
          <rect x="505" y="60" width="135" height="105" rx="3" fill="#ECDAC4" stroke="#B59674" strokeWidth="1.8" />

          {/* Clean Centered Courtroom Plaque */}
          <rect x="342" y="88" width="116" height="46" rx="4" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
          <text x="400" y="118" textAnchor="middle" fontSize="18" fill="#3D3632" className="font-legal font-bold" letterSpacing="4">
            모의법정
          </text>

          {/* Vertical Wainscot Trim Lines */}
          <line x1="140" y1="180" x2="140" y2="440" stroke="#C9A882" strokeWidth="2" />
          <line x1="660" y1="180" x2="660" y2="440" stroke="#C9A882" strokeWidth="2" />

          {/* Court Clock mounted cleanly on right upper panel */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('법정 시계가 9시 35분에 멈춰 있다.');
              onSetZoom('moot_clock');
            }}
          >
            <circle cx="572" cy="112" r="38" fill="#FFFDF8" stroke={stroke} strokeWidth="2.5" />
            <line x1="572" y1="112" x2="554" y2="106" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
            <line x1="572" y1="112" x2="558" y2="134" stroke="#B94A48" strokeWidth="2" strokeLinecap="round" />
            <circle cx="572" cy="112" r="3" fill={stroke} />
          </g>

          {/* Judge's Bench (재판장석) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('moot_judge_bench');
            }}
          >
            {/* Elevated Platform Step */}
            <rect x="130" y="424" width="540" height="22" rx="3" fill="#C4A07A" stroke={stroke} strokeWidth="2.2" />
            {/* Main Bench */}
            <rect x="175" y="255" width="450" height="170" rx="6" fill="#C9A882" stroke={stroke} strokeWidth="3" />
            <rect x="160" y="242" width="480" height="22" rx="4" fill="#B59069" stroke={stroke} strokeWidth="2.5" />
            <rect x="200" y="280" width="185" height="125" rx="4" fill="#D5B895" stroke={stroke} strokeWidth="1.8" />
            <rect x="415" y="280" width="185" height="125" rx="4" fill="#D5B895" stroke={stroke} strokeWidth="1.8" />
            {/* Judgment paper preview */}
            <rect x="245" y="226" width="56" height="16" rx="2" fill="#FFFDF8" stroke={stroke} strokeWidth="1.5" />
            {/* Sounding block preview */}
            <ellipse cx="485" cy="238" rx="34" ry="8" fill="#9E7650" stroke={stroke} strokeWidth="1.6" />
          </g>
        </g>
      )}

      {dir === 'right' && (
        <g>
          {/* Plaintiff's Desk (원고석) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('moot_plaintiff');
            }}
          >
            <rect x="95" y="275" width="265" height="165" rx="6" fill="#D5B895" stroke={stroke} strokeWidth="2.5" />
            <rect x="85" y="262" width="285" height="20" rx="4" fill="#C9A882" stroke={stroke} strokeWidth="2" />
            <rect x="170" y="295" width="115" height="32" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="1.8" />
            <text x="227" y="317" textAnchor="middle" fontSize="15" fill="#3D3632" fontWeight="bold">원고석</text>
            {/* Law Book */}
            <rect x="180" y="244" width="90" height="18" rx="2" fill="#DFD5EC" stroke={stroke} strokeWidth="1.8" />
          </g>

          {/* Defendant's Desk (피고석) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('moot_defendant');
            }}
          >
            <rect x="440" y="275" width="265" height="165" rx="6" fill="#D5B895" stroke={stroke} strokeWidth="2.5" />
            <rect x="430" y="262" width="285" height="20" rx="4" fill="#C9A882" stroke={stroke} strokeWidth="2" />
            <rect x="515" y="295" width="115" height="32" rx="4" fill="#FFFDF8" stroke={stroke} strokeWidth="1.8" />
            <text x="572" y="317" textAnchor="middle" fontSize="15" fill="#3D3632" fontWeight="bold">피고석</text>
            {/* Brief Folder */}
            <rect x="530" y="248" width="84" height="14" rx="2" fill="#CFE4F7" stroke={stroke} strokeWidth="1.8" />
          </g>
        </g>
      )}

      {dir === 'left' && (
        <g>
          {/* Locked Evidence Cabinet (잠긴 증거물 보관함) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('moot_evidence');
            }}
          >
            <rect x="260" y="135" width="280" height="305" rx="10" fill="#C9A882" stroke={stroke} strokeWidth="3" />
            <rect x="282" y="158" width="236" height="260" rx="6" fill={flags.mootEvidenceOpen ? '#5D4F44' : '#E3D0B8'} stroke={stroke} strokeWidth="2" />
            <rect x="355" y="235" width="90" height="115" rx="6" fill="#FAF6EE" stroke={stroke} strokeWidth="2" />
            <circle cx="400" cy="260" r="6" fill={flags.mootEvidenceOpen ? '#52C48A' : '#E57373'} />
            <text x="400" y="198" textAnchor="middle" fontSize="15" fill={flags.mootEvidenceOpen ? '#FAF6EE' : '#3D3632'} fontWeight="bold">
              증거물 보관함
            </text>
          </g>
        </g>
      )}

      {dir === 'back' && (
        <g>
          {/* Moot Court Exit Door */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onChangeRoom('corridor', 'left');
              onMessage('중앙 복도로 나왔다.');
            }}
          >
            <rect x="115" y="95" width="180" height="345" rx="4" fill="#DFC3A6" stroke={stroke} strokeWidth="3" />
            <rect x="130" y="110" width="150" height="330" fill="#EED9C4" stroke={stroke} strokeWidth="2" />
            <circle cx="252" cy="285" r="8" fill="#E7C280" stroke={stroke} strokeWidth="2" />
          </g>

          {/* Gallery Benches (방청석) */}
          <g
            className="cursor-pointer"
            onClick={() => {
              onPlaySfx('click');
              onMessage('');
              onSetZoom('moot_gallery');
            }}
          >
            <rect x="360" y="305" width="335" height="45" rx="6" fill="#C9A882" stroke={stroke} strokeWidth="2.5" />
            <rect x="360" y="350" width="335" height="65" rx="6" fill="#D5B895" stroke={stroke} strokeWidth="2.5" />
            <rect x="375" y="415" width="18" height="40" fill="#B59069" stroke={stroke} strokeWidth="2" />
            <rect x="662" y="415" width="18" height="40" fill="#B59069" stroke={stroke} strokeWidth="2" />
            <rect x="520" y="346" width="110" height="22" rx="4" fill="#DFD5EC" stroke={stroke} strokeWidth="1.8" />
          </g>
        </g>
      )}
    </svg>
  );
};
