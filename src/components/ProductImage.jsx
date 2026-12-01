import React from 'react';

export default function ProductImage({ type, name, className = "" }) {
  // Render high-precision, themed medical equipment SVGs
  const renderGraphic = () => {
    switch (type) {
      case 'apron':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background subtle glow */}
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* Hanger / Collar outline */}
            <path d="M70 30 C70 20, 130 20, 130 30" stroke="#12345A" strokeWidth="3" strokeLinecap="round" />
            <path d="M100 20 L100 32" stroke="#12345A" strokeWidth="3" strokeLinecap="round" />
            {/* Lead Apron Body */}
            <path d="M60 45 L78 45 C82 60 118 60 122 45 L140 45 L152 90 L142 165 C142 170 138 174 133 174 L67 174 C62 174 58 170 58 165 L48 90 Z" fill="#2878B5" stroke="#12345A" strokeWidth="3" strokeLinejoin="round" />
            {/* Contrast accent trim */}
            <path d="M60 45 L78 45 C82 60 118 60 122 45 L140 45" stroke="#18A6A6" strokeWidth="4" strokeLinecap="round" />
            <path d="M58 165 L142 165" stroke="#18A6A6" strokeWidth="3" />
            {/* Ergonomic lumbar belt */}
            <rect x="52" y="100" width="96" height="18" rx="3" fill="#12345A" />
            <circle cx="100" cy="109" r="4" fill="#18A6A6" />
            {/* Radiation Shield Symbol badge */}
            <circle cx="100" cy="74" r="12" fill="#FFFFFF" stroke="#12345A" strokeWidth="1.5" />
            <path d="M100 66 L100 71 M94 77 L98 74 M106 77 L102 74" stroke="#12345A" strokeWidth="2" strokeLinecap="round" />
            <circle cx="100" cy="74" r="2.5" fill="#18A6A6" />
            {/* Texture stitching */}
            <line x1="75" y1="125" x2="75" y2="160" stroke="#1C4B7F" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="125" y1="125" x2="125" y2="160" stroke="#1C4B7F" strokeWidth="1.5" strokeDasharray="3 3" />
          </svg>
        );

      case 'gloves':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* Left Glove */}
            <path d="M60 160 L60 120 C60 100 50 85 55 60 C57 50 63 50 65 60 C68 45 74 45 76 60 C78 42 85 42 87 60 C89 48 95 48 97 65 C100 80 95 105 92 120 L92 160 Z" fill="#2878B5" stroke="#12345A" strokeWidth="2.5" strokeLinejoin="round" />
            {/* Right Glove */}
            <path d="M108 160 L108 120 C105 105 100 80 103 65 C105 48 111 48 113 60 C115 42 122 42 124 60 C126 45 132 45 135 60 C137 50 143 50 145 60 C150 85 140 100 140 120 L140 160 Z" fill="#18A6A6" fillOpacity="0.9" stroke="#12345A" strokeWidth="2.5" strokeLinejoin="round" />
            {/* Tactile Grip dots */}
            <circle cx="70" cy="70" r="1.5" fill="#FFFFFF" />
            <circle cx="76" cy="65" r="1.5" fill="#FFFFFF" />
            <circle cx="82" cy="70" r="1.5" fill="#FFFFFF" />
            <circle cx="118" cy="70" r="1.5" fill="#FFFFFF" />
            <circle cx="124" cy="65" r="1.5" fill="#FFFFFF" />
            <circle cx="130" cy="70" r="1.5" fill="#FFFFFF" />
            {/* Beaded Cuffs */}
            <rect x="57" y="155" width="38" height="8" rx="4" fill="#12345A" />
            <rect x="105" y="155" width="38" height="8" rx="4" fill="#12345A" />
            {/* Lead protection stamp */}
            <text x="100" y="180" textAnchor="middle" fill="#12345A" fontSize="9" fontWeight="700" fontFamily="sans-serif">0.04mm Pb EQUIV</text>
          </svg>
        );

      case 'glass':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* Frame Outer */}
            <rect x="35" y="40" width="130" height="120" rx="6" fill="#12345A" />
            <rect x="43" y="48" width="114" height="104" rx="3" fill="#2878B5" fillOpacity="0.2" stroke="#18A6A6" strokeWidth="2" />
            {/* Glass high-clarity yellow/amber or crystal optical tint */}
            <rect x="47" y="52" width="106" height="96" fill="#F0F8FF" fillOpacity="0.85" />
            {/* Reflection highlights */}
            <path d="M55 140 L130 55 L145 55 L70 140 Z" fill="#FFFFFF" fillOpacity="0.5" />
            <path d="M80 140 L140 80 L145 80 L85 140 Z" fill="#FFFFFF" fillOpacity="0.3" />
            {/* Lead warning stamp */}
            <rect x="75" y="90" width="50" height="20" rx="3" fill="#12345A" fillOpacity="0.9" />
            <text x="100" y="103" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="sans-serif">HIGH-LEAD</text>
            <text x="100" y="125" textAnchor="middle" fill="#12345A" fontSize="9" fontWeight="600" fontFamily="sans-serif">5.05 g/cm³ DENSITY</text>
          </svg>
        );

      case 'barrier':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* Steel Frame */}
            <rect x="50" y="25" width="100" height="140" rx="4" fill="#FFFFFF" stroke="#12345A" strokeWidth="3" />
            {/* Top Transparent Clear-Pb Window */}
            <rect x="58" y="32" width="84" height="50" rx="2" fill="#E6F7F7" stroke="#18A6A6" strokeWidth="2" />
            <line x1="68" y1="75" x2="132" y2="38" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            {/* Lower Solid Lead Panel */}
            <rect x="58" y="88" width="84" height="70" rx="2" fill="#2878B5" stroke="#12345A" strokeWidth="1.5" />
            {/* Push Handle */}
            <line x1="42" y1="92" x2="50" y2="92" stroke="#12345A" strokeWidth="3" strokeLinecap="round" />
            <line x1="42" y1="92" x2="42" y2="115" stroke="#12345A" strokeWidth="3" strokeLinecap="round" />
            <line x1="42" y1="115" x2="50" y2="115" stroke="#12345A" strokeWidth="3" strokeLinecap="round" />
            {/* Radiation Shield Badge */}
            <circle cx="100" cy="120" r="10" fill="#12345A" />
            <circle cx="100" cy="120" r="3" fill="#18A6A6" />
            {/* Heavy-duty Caster Wheels */}
            <circle cx="62" cy="172" r="7" fill="#12345A" />
            <circle cx="62" cy="172" r="3" fill="#FFFFFF" />
            <circle cx="138" cy="172" r="7" fill="#12345A" />
            <circle cx="138" cy="172" r="3" fill="#FFFFFF" />
            <line x1="58" y1="165" x2="66" y2="165" stroke="#12345A" strokeWidth="3" />
            <line x1="134" y1="165" x2="142" y2="165" stroke="#12345A" strokeWidth="3" />
          </svg>
        );

      case 'phantom':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* Main Acrylic Phantom Housing */}
            <rect x="40" y="40" width="120" height="120" rx="8" fill="#FFFFFF" stroke="#12345A" strokeWidth="3" />
            {/* Central Target Grid Matrix */}
            <circle cx="100" cy="100" r="45" fill="#F4F7FB" stroke="#2878B5" strokeWidth="2" />
            <circle cx="100" cy="100" r="30" stroke="#18A6A6" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="100" cy="100" r="15" stroke="#12345A" strokeWidth="1" />
            <circle cx="100" cy="100" r="4" fill="#18A6A6" />
            {/* Line Pairs (lp/mm) resolution bars */}
            <g stroke="#12345A" strokeWidth="2">
              <line x1="68" y1="92" x2="68" y2="108" />
              <line x1="72" y1="92" x2="72" y2="108" />
              <line x1="76" y1="92" x2="76" y2="108" />
              <line x1="80" y1="92" x2="80" y2="108" />
            </g>
            <g stroke="#12345A" strokeWidth="1.2">
              <line x1="120" y1="92" x2="120" y2="108" />
              <line x1="123" y1="92" x2="123" y2="108" />
              <line x1="126" y1="92" x2="126" y2="108" />
              <line x1="129" y1="92" x2="129" y2="108" />
              <line x1="132" y1="92" x2="132" y2="108" />
            </g>
            {/* Crosshairs */}
            <line x1="100" y1="45" x2="100" y2="55" stroke="#12345A" strokeWidth="2" />
            <line x1="100" y1="145" x2="100" y2="155" stroke="#12345A" strokeWidth="2" />
            <line x1="45" y1="100" x2="55" y2="100" stroke="#12345A" strokeWidth="2" />
            <line x1="145" y1="100" x2="155" y2="100" stroke="#12345A" strokeWidth="2" />
            <text x="100" y="174" textAnchor="middle" fill="#12345A" fontSize="9" fontWeight="700" fontFamily="sans-serif">0.5 - 5.0 lp/mm QA</text>
          </svg>
        );

      case 'grid':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* Aluminum Outer Grid Frame */}
            <rect x="35" y="45" width="130" height="110" rx="4" fill="#FFFFFF" stroke="#12345A" strokeWidth="3" />
            {/* Active Grid Channel Area */}
            <rect x="43" y="53" width="114" height="94" fill="#F4F7FB" stroke="#2878B5" strokeWidth="1.5" />
            {/* Micro Strip Lines representing 103 LPI lead strips */}
            {[58, 66, 74, 82, 90, 98, 106, 114, 122, 130, 138, 146].map((x, i) => (
              <line key={i} x1={x} y1="56" x2={x} y2="144" stroke="#2878B5" strokeWidth={i % 2 === 0 ? "1.5" : "0.75"} strokeOpacity="0.8" />
            ))}
            {/* Center Focus Orientation Line */}
            <line x1="100" y1="50" x2="100" y2="150" stroke="#18A6A6" strokeWidth="2.5" />
            {/* Orientation Target Triangle */}
            <polygon points="100,56 95,64 105,64" fill="#18A6A6" />
            <polygon points="100,144 95,136 105,136" fill="#18A6A6" />
            {/* Specification Badge */}
            <rect x="68" y="90" width="64" height="20" rx="3" fill="#12345A" />
            <text x="100" y="103" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700" fontFamily="sans-serif">RATIO 10:1</text>
          </svg>
        );

      case 'pad':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* 3D Isometric View of Table Pad */}
            <path d="M40 90 L130 55 L165 75 L75 110 Z" fill="#2878B5" stroke="#12345A" strokeWidth="2.5" />
            {/* Front Cushion Depth */}
            <path d="M40 90 L75 110 L75 135 L40 115 Z" fill="#12345A" stroke="#12345A" strokeWidth="2" />
            {/* Side Cushion Depth */}
            <path d="M75 110 L165 75 L165 100 L75 135 Z" fill="#1D5D8E" stroke="#12345A" strokeWidth="2" />
            {/* Radiolucent medical seams */}
            <path d="M50 86 L140 51" stroke="#18A6A6" strokeWidth="2" strokeDasharray="3 3" />
            <path d="M60 96 L150 61" stroke="#18A6A6" strokeWidth="2" strokeDasharray="3 3" />
            {/* Brass Hanging Grommets */}
            <circle cx="48" cy="98" r="3" fill="#FFFFFF" stroke="#12345A" strokeWidth="1.5" />
            <circle cx="158" cy="80" r="3" fill="#FFFFFF" stroke="#12345A" strokeWidth="1.5" />
            {/* Radiolucency label */}
            <text x="100" y="165" textAnchor="middle" fill="#12345A" fontSize="9" fontWeight="700" fontFamily="sans-serif">100% RADIOLUCENT</text>
          </svg>
        );

      case 'board':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* Baseboard */}
            <rect x="35" y="115" width="130" height="24" rx="4" fill="#12345A" />
            {/* Angled Merchant Leg Support Racks */}
            <path d="M50 115 L90 50 L110 50 L70 115 Z" fill="#2878B5" stroke="#12345A" strokeWidth="2" />
            <path d="M95 115 L135 50 L155 50 L115 115 Z" fill="#18A6A6" stroke="#12345A" strokeWidth="2" />
            {/* Angle Indicator Markers */}
            <circle cx="90" cy="50" r="4" fill="#FFFFFF" stroke="#12345A" strokeWidth="1.5" />
            <circle cx="135" cy="50" r="4" fill="#FFFFFF" stroke="#12345A" strokeWidth="1.5" />
            {/* Cassette Slot Channel */}
            <rect x="65" y="80" width="70" height="8" rx="2" fill="#FFFFFF" stroke="#12345A" strokeWidth="1.5" />
            {/* Skyline view degree markings */}
            <text x="100" y="165" textAnchor="middle" fill="#12345A" fontSize="9" fontWeight="700" fontFamily="sans-serif">30° / 45° / 60° SKYLINE</text>
          </svg>
        );

      case 'recovery':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* Machine Cabinet */}
            <rect x="55" y="45" width="90" height="110" rx="8" fill="#FFFFFF" stroke="#12345A" strokeWidth="3" />
            {/* Digital Controller Screen */}
            <rect x="65" y="55" width="70" height="25" rx="3" fill="#12345A" />
            <text x="100" y="71" textAnchor="middle" fill="#18A6A6" fontSize="10" fontWeight="700" fontFamily="monospace">99.2% Ag</text>
            {/* Status LED indicators */}
            <circle cx="72" cy="92" r="3" fill="#18A6A6" />
            <circle cx="82" cy="92" r="3" fill="#2878B5" />
            {/* Rotating Electrolytic Recovery Drum Viewport */}
            <circle cx="100" cy="120" r="22" fill="#EAEFF6" stroke="#12345A" strokeWidth="2" />
            <circle cx="100" cy="120" r="14" fill="#2878B5" fillOpacity="0.5" stroke="#18A6A6" strokeWidth="1.5" />
            <path d="M92 120 L108 120 M100 112 L100 128" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            {/* Inlet/Outlet Fluid Ports */}
            <rect x="45" y="110" width="10" height="6" fill="#12345A" rx="1" />
            <rect x="145" y="110" width="10" height="6" fill="#12345A" rx="1" />
          </svg>
        );

      case 'immobilizer':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* V-Shaped Sponge Cradle */}
            <path d="M40 60 L100 135 L160 60 L140 60 L100 110 L60 60 Z" fill="#18A6A6" stroke="#12345A" strokeWidth="3" strokeLinejoin="round" />
            {/* Base Support */}
            <rect x="55" y="135" width="90" height="18" rx="4" fill="#2878B5" stroke="#12345A" strokeWidth="2" />
            {/* Velcro Securing Straps */}
            <line x1="45" y1="85" x2="155" y2="85" stroke="#12345A" strokeWidth="3" strokeDasharray="4 4" />
            <text x="100" y="172" textAnchor="middle" fill="#12345A" fontSize="9" fontWeight="700" fontFamily="sans-serif">VET / PEDIATRIC V-CRADLE</text>
          </svg>
        );

      case 'curtain':
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            {/* Ceiling Track */}
            <rect x="35" y="38" width="130" height="12" rx="2" fill="#12345A" />
            {/* Roller Gliders */}
            <circle cx="55" cy="54" r="3.5" fill="#18A6A6" />
            <circle cx="85" cy="54" r="3.5" fill="#18A6A6" />
            <circle cx="115" cy="54" r="3.5" fill="#18A6A6" />
            <circle cx="145" cy="54" r="3.5" fill="#18A6A6" />
            {/* Overlapping Lead Slats / Panels */}
            <rect x="45" y="58" width="32" height="100" rx="3" fill="#2878B5" stroke="#12345A" strokeWidth="2" />
            <rect x="70" y="58" width="32" height="100" rx="3" fill="#1C4B7F" stroke="#12345A" strokeWidth="2" />
            <rect x="95" y="58" width="32" height="100" rx="3" fill="#2878B5" stroke="#12345A" strokeWidth="2" />
            <rect x="120" y="58" width="32" height="100" rx="3" fill="#1C4B7F" stroke="#12345A" strokeWidth="2" />
            {/* Overlap Seam Indicator */}
            <line x1="72" y1="65" x2="72" y2="150" stroke="#18A6A6" strokeWidth="2" strokeDasharray="3 3" />
            <line x1="97" y1="65" x2="97" y2="150" stroke="#18A6A6" strokeWidth="2" strokeDasharray="3 3" />
            <line x1="122" y1="65" x2="122" y2="150" stroke="#18A6A6" strokeWidth="2" strokeDasharray="3 3" />
            <text x="100" y="174" textAnchor="middle" fill="#12345A" fontSize="9" fontWeight="700" fontFamily="sans-serif">MODULAR LEAD SHIELD</text>
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 200 200" className="w-full h-full p-4" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="85" fill="#EAEFF6" fillOpacity="0.6" />
            <rect x="50" y="50" width="100" height="100" rx="8" fill="#2878B5" stroke="#12345A" strokeWidth="3" />
            <circle cx="100" cy="100" r="25" fill="#FFFFFF" stroke="#18A6A6" strokeWidth="2" />
            <path d="M100 85 L100 115 M85 100 L115 100" stroke="#12345A" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
    }
  };

  return (
    <div className={`relative flex items-center justify-center bg-surface-alt rounded-t-xl overflow-hidden aspect-[4/3] group-hover:bg-blue-50/50 transition-colors duration-200 ${className}`}>
      {renderGraphic()}
    </div>
  );
}
