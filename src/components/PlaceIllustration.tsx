import React from 'react';
import { PlaceId } from '../data/ninhBinhData';

interface PlaceIllustrationProps {
  placeId: PlaceId;
  className?: string;
}

export const PlaceIllustration: React.FC<PlaceIllustrationProps> = ({
  placeId,
  className = 'w-full h-full',
}) => {
  switch (placeId) {
    case 'trang-an':
      return (
        <svg
          viewBox="0 0 800 500"
          className={className}
          role="img"
          aria-label="Minh họa Quần thể Danh thắng Tràng An"
        >
          <defs>
            <linearGradient id="taSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="65%" stopColor="#d1fae5" />
              <stop offset="100%" stopColor="#a7f3d0" />
            </linearGradient>
            <linearGradient id="taWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#047857" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#taSky)" />
          <circle cx="620" cy="115" r="46" fill="#f59e0b" opacity="0.35" />
          <circle cx="620" cy="115" r="28" fill="#fbbf24" opacity="0.7" />
          <path
            d="M0 320 L95 160 L195 270 L320 120 L460 280 L580 140 L710 250 L800 175 L800 340 L0 340 Z"
            fill="#065f46"
            opacity="0.35"
          />
          <path
            d="M0 340 L70 210 L175 305 L285 150 L415 310 L540 175 L675 295 L800 215 L800 350 L0 350 Z"
            fill="#064e3b"
          />
          <rect x="0" y="340" width="800" height="160" fill="url(#taWater)" />
          {/* Thủy Đình */}
          <g transform="translate(260, 255)">
            <rect x="18" y="65" width="94" height="14" fill="#d6d3d1" />
            <rect x="28" y="42" width="10" height="24" fill="#78350f" />
            <rect x="60" y="42" width="10" height="24" fill="#78350f" />
            <rect x="92" y="42" width="10" height="24" fill="#78350f" />
            <path d="M5 42 L65 18 L125 42 Z" fill="#92400e" />
            <path d="M18 24 L65 4 L112 24 Z" fill="#b45309" />
          </g>
          {/* Thuyền nan & sóng nước */}
          <path
            d="M475 405 Q540 422 605 402 L585 418 Q535 428 490 416 Z"
            fill="#f59e0b"
          />
          <circle cx="535" cy="390" r="7" fill="#fef3c7" />
          <path d="M524 391 L546 391 L535 380 Z" fill="#fde68a" />
          <path
            d="M60 390 Q180 375 300 390 T540 390 T760 390"
            fill="none"
            stroke="#6ee7b7"
            strokeWidth="2"
            opacity="0.45"
          />
          <path
            d="M110 435 Q250 422 390 435 T670 435"
            fill="none"
            stroke="#6ee7b7"
            strokeWidth="2"
            opacity="0.35"
          />
        </svg>
      );

    case 'tam-coc':
      return (
        <svg
          viewBox="0 0 800 500"
          className={className}
          role="img"
          aria-label="Minh họa Tam Cốc – Bích Động"
        >
          <defs>
            <linearGradient id="tcSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id="tcField" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#tcSky)" />
          <path
            d="M0 290 L120 140 L250 245 L395 105 L535 245 L665 130 L800 265 L800 320 L0 320 Z"
            fill="#14532d"
            opacity="0.85"
          />
          {/* Cánh đồng lúa vàng */}
          <rect x="0" y="305" width="800" height="195" fill="url(#tcField)" />
          {/* Dòng sông Ngô Đồng uốn lượn */}
          <path
            d="M360 305 C320 350, 490 385, 420 435 C375 468, 280 482, 240 500 L435 500 C475 470, 565 440, 520 390 C485 350, 415 335, 420 305 Z"
            fill="#0d9488"
          />
          {/* Vòm hang đá */}
          <path d="M335 305 Q390 235 445 305 Z" fill="#064e3b" />
          {/* Thuyền nhỏ trên sông */}
          <path d="M395 415 Q430 426 465 413 L452 424 Q425 430 403 422 Z" fill="#fffbeb" />
          <path
            d="M30 360 L260 360 M60 405 L310 405 M550 365 L770 365 M545 430 L780 430"
            stroke="#fef3c7"
            strokeWidth="2"
            opacity="0.45"
          />
        </svg>
      );

    case 'hang-mua':
      return (
        <svg
          viewBox="0 0 800 500"
          className={className}
          role="img"
          aria-label="Minh họa Hang Múa – Đỉnh Ngọa Long"
        >
          <defs>
            <linearGradient id="hmSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffedd5" />
              <stop offset="60%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#d1fae5" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#hmSky)" />
          <circle cx="200" cy="130" r="52" fill="#f97316" opacity="0.25" />
          <path
            d="M0 390 L180 230 L405 110 L620 245 L800 385 L800 500 L0 500 Z"
            fill="#065f46"
          />
          <path
            d="M70 500 L260 280 L405 110 L550 285 L730 500 Z"
            fill="#047857"
            opacity="0.7"
          />
          {/* Bậc thang đá rồng uốn lượn */}
          <path
            d="M405 128 C440 190, 355 245, 420 300 C475 348, 375 405, 465 495"
            fill="none"
            stroke="#fef3c7"
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray="10 8"
          />
          {/* Tháp cổ trên đỉnh Ngọa Long */}
          <g transform="translate(385, 65)">
            <rect x="10" y="24" width="20" height="26" fill="#f59e0b" />
            <path d="M2 24 L20 4 L38 24 Z" fill="#b45309" />
          </g>
          {/* Đầm sen chân núi */}
          <ellipse cx="165" cy="445" rx="135" ry="38" fill="#0d9488" opacity="0.85" />
          <circle cx="130" cy="442" r="10" fill="#fb7185" />
          <circle cx="178" cy="450" r="11" fill="#f43f5e" />
          <circle cx="218" cy="438" r="9" fill="#fb7185" />
        </svg>
      );

    case 'hoa-lu':
      return (
        <svg
          viewBox="0 0 800 500"
          className={className}
          role="img"
          aria-label="Minh họa Cố đô Hoa Lư"
        >
          <defs>
            <linearGradient id="hlSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#e7e5e4" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#hlSky)" />
          <path
            d="M0 320 L130 165 L290 265 L430 155 L580 260 L720 170 L800 280 L800 360 L0 360 Z"
            fill="#1c1917"
            opacity="0.22"
          />
          {/* Tường thành đá cổ */}
          <rect x="0" y="340" width="800" height="160" fill="#78716c" opacity="0.35" />
          <rect x="110" y="295" width="580" height="125" fill="#d6d3d1" />
          {/* Cổng Tam Quan Cố Đô */}
          <g transform="translate(230, 170)">
            <rect x="45" y="95" width="250" height="115" fill="#a8a29e" />
            <path d="M125 210 L125 145 Q170 115 215 145 L215 210 Z" fill="#44403c" />
            <rect x="115" y="48" width="110" height="48" fill="#92400e" />
            <path d="M90 52 L170 10 L250 52 Z" fill="#b45309" />
            <path d="M25 98 L170 68 L315 98 Z" fill="#78350f" />
          </g>
          {/* Sân gạch Bát Tràng */}
          <rect x="0" y="420" width="800" height="80" fill="#a16207" opacity="0.3" />
        </svg>
      );

    case 'cuc-phuong':
      return (
        <svg
          viewBox="0 0 800 500"
          className={className}
          role="img"
          aria-label="Minh họa Vườn Quốc gia Cúc Phương"
        >
          <defs>
            <linearGradient id="cpBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d1fae5" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#cpBg)" />
          {/* Tán rừng nguyên sinh */}
          <circle cx="140" cy="240" r="130" fill="#065f46" opacity="0.7" />
          <circle cx="650" cy="220" r="145" fill="#065f46" opacity="0.75" />
          <circle cx="400" cy="185" r="175" fill="#047857" />
          {/* Cây Chò Chỉ ngàn năm */}
          <path
            d="M365 500 L380 220 L420 220 L445 500 C425 460, 385 460, 365 500 Z"
            fill="#451a03"
          />
          <path d="M395 250 L315 170 M405 245 L495 165" stroke="#451a03" strokeWidth="14" strokeLinecap="round" />
          {/* Đàn bướm rừng */}
          <g fill="#fef08a">
            <ellipse cx="210" cy="315" rx="11" ry="6" transform="rotate(-25 210 315)" />
            <ellipse cx="222" cy="315" rx="11" ry="6" transform="rotate(25 222 315)" />
            <ellipse cx="560" cy="295" rx="12" ry="7" transform="rotate(-20 560 295)" />
            <ellipse cx="574" cy="295" rx="12" ry="7" transform="rotate(20 574 295)" />
            <ellipse cx="290" cy="370" rx="9" ry="5" transform="rotate(-15 290 370)" />
            <ellipse cx="300" cy="370" rx="9" ry="5" transform="rotate(15 300 370)" />
          </g>
          {/* Thảm cỏ & lối mòn */}
          <path d="M0 430 Q400 395 800 430 L800 500 L0 500 Z" fill="#064e3b" />
        </svg>
      );
  }
};
