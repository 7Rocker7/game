/**
 * PTFS-style Realistic Articulated Aircraft Catalog & Aerodynamic 3D Rigs.
 * Uses NACA lofted swept airfoil wings, blended sharklets/winglets,
 * swept tapered tail fins with national flags, contoured Lathe turbofan nacelles,
 * and flush dual-side fuselage liveries with realistic proportions.
 */
window.PTFSAircraft = (() => {
  const CATALOG = [
    // --- PASSENGER AIRLINERS ---
    {
      id: 'indigo',
      name: 'IndiGo A320neo',
      category: 'PASSENGER PLANE',
      badge: '6E · INDIGO',
      price: 0,
      minKt: 92, cruiseKt: 225, maxKt: 340,
      turnFactor: 0.62, climbRate: 1.0, gearOffset: 2.1,
      cockpitEye: [0, 0.42, -7.25], camDist: 38, camHeight: 10.5,
      trailOffsets: [[-10.2, 0.55, 2.2], [10.2, 0.55, 2.2]],
    },
    {
      id: 'airindia',
      name: 'Air India A350-900',
      category: 'PASSENGER PLANE',
      badge: 'AI · AIR INDIA',
      price: 350,
      minKt: 105, cruiseKt: 245, maxKt: 370,
      turnFactor: 0.56, climbRate: 0.95, gearOffset: 2.58,
      cockpitEye: [0, 0.46, -8.35], camDist: 46, camHeight: 12.6,
      trailOffsets: [[-12.6, 0.72, 2.8], [12.6, 0.72, 2.8]],
    },
    {
      id: 'airindia_express',
      name: 'Air India Express 737',
      category: 'PASSENGER PLANE',
      badge: 'IX · AI EXPRESS',
      price: 150,
      minKt: 92, cruiseKt: 220, maxKt: 335,
      turnFactor: 0.64, climbRate: 1.0, gearOffset: 2.1,
      cockpitEye: [0, 0.42, -7.25], camDist: 38, camHeight: 10.5,
      trailOffsets: [[-10.2, 0.55, 2.2], [10.2, 0.55, 2.2]],
    },
    {
      id: 'spicejet',
      name: 'SpiceJet 737-800',
      category: 'PASSENGER PLANE',
      badge: 'SG · SPICEJET',
      price: 180,
      minKt: 90, cruiseKt: 220, maxKt: 335,
      turnFactor: 0.64, climbRate: 1.0, gearOffset: 2.1,
      cockpitEye: [0, 0.42, -7.25], camDist: 38, camHeight: 10.5,
      trailOffsets: [[-10.2, 0.55, 2.2], [10.2, 0.55, 2.2]],
    },
    {
      id: 'qatar',
      name: 'Qatar Airways 777-300ER',
      category: 'PASSENGER PLANE',
      badge: 'QR · QATAR',
      price: 420,
      minKt: 108, cruiseKt: 250, maxKt: 375,
      turnFactor: 0.54, climbRate: 0.92, gearOffset: 2.58,
      cockpitEye: [0, 0.46, -8.35], camDist: 46, camHeight: 12.8,
      trailOffsets: [[-13.0, 0.72, 3.0], [13.0, 0.72, 3.0]],
    },
    {
      id: 'emirates',
      name: 'Emirates A380 Superjumbo',
      category: 'PASSENGER PLANE',
      badge: 'EK · A380',
      price: 600,
      minKt: 112, cruiseKt: 255, maxKt: 380,
      turnFactor: 0.48, climbRate: 0.86, gearOffset: 3.21,
      cockpitEye: [0, 0.28, -8.9], camDist: 52, camHeight: 14.8,
      trailOffsets: [[-14.6, 0.85, 3.2], [14.6, 0.85, 3.2]],
    },

    // --- FIGHTERS & MILITARY ---
    {
      id: 'rafale',
      name: 'Dassault Rafale (IAF)',
      category: 'FIGHTER & MILITARY',
      badge: 'IAF · RAFALE',
      price: 480,
      minKt: 88, cruiseKt: 265, maxKt: 470,
      turnFactor: 1.32, climbRate: 1.45, gearOffset: 2.08,
      cockpitEye: [0, 0.62, -2.55], camDist: 30, camHeight: 8.6,
      trailOffsets: [[-6.8, 0.05, 3.4], [6.8, 0.05, 3.4]],
    },
    {
      id: 'su30',
      name: 'Sukhoi Su-30MKI (IAF)',
      category: 'FIGHTER & MILITARY',
      badge: 'IAF · SU-30MKI',
      price: 680,
      minKt: 92, cruiseKt: 270, maxKt: 485,
      turnFactor: 1.28, climbRate: 1.48, gearOffset: 2.26,
      cockpitEye: [0, 0.72, -3.1], camDist: 33, camHeight: 9.2,
      trailOffsets: [[-8.6, 0.05, 2.8], [8.6, 0.05, 2.8]],
    },
    {
      id: 'su57',
      name: 'Sukhoi Su-57 Felon',
      category: 'FIGHTER & MILITARY',
      badge: '5TH-GEN · SU-57',
      price: 950,
      minKt: 94, cruiseKt: 280, maxKt: 510,
      turnFactor: 1.3, climbRate: 1.5, gearOffset: 2.26,
      cockpitEye: [0, 0.68, -2.95], camDist: 32, camHeight: 9.0,
      trailOffsets: [[-8.2, 0.05, 2.8], [8.2, 0.05, 2.8]],
    },
    {
      id: 'falcon',
      name: 'F-16 Fighting Falcon',
      category: 'FIGHTER & MILITARY',
      badge: 'FIGHTER · F-16',
      price: 250,
      minKt: 92, cruiseKt: 255, maxKt: 440,
      turnFactor: 1.25, climbRate: 1.4, gearOffset: 2.28,
      cockpitEye: [0, 0.66, -2.5], camDist: 29, camHeight: 8.4,
      trailOffsets: [[-6.8, 0.05, 2.0], [6.8, 0.05, 2.0]],
    },
    {
      id: 'interceptor',
      name: 'F-22 Raptor Stealth',
      category: 'FIGHTER & MILITARY',
      badge: 'STEALTH · F-22',
      price: 780,
      minKt: 95, cruiseKt: 275, maxKt: 485,
      turnFactor: 1.22, climbRate: 1.45, gearOffset: 2.15,
      cockpitEye: [0, 0.66, -2.65], camDist: 31, camHeight: 8.8,
      trailOffsets: [[-7.4, 0.0, 2.3], [7.4, 0.0, 2.3]],
    },
    {
      id: 'b2',
      name: 'B-2 Spirit Stealth Bomber',
      category: 'FIGHTER & MILITARY',
      badge: 'STEALTH · B-2',
      price: 1150,
      minKt: 98, cruiseKt: 245, maxKt: 390,
      turnFactor: 0.68, climbRate: 1.0, gearOffset: 2.32,
      cockpitEye: [0, 0.72, -2.4], camDist: 44, camHeight: 12.2,
      trailOffsets: [[-15.2, 0.1, 3.0], [15.2, 0.1, 3.0]],
    },
    {
      id: 'sr71',
      name: 'SR-71 Blackbird',
      category: 'FIGHTER & MILITARY',
      badge: 'MACH 3 · SR-71',
      price: 1400,
      minKt: 130, cruiseKt: 380, maxKt: 640,
      turnFactor: 0.9, climbRate: 1.6, gearOffset: 2.11,
      cockpitEye: [0, 0.62, -4.2], camDist: 39, camHeight: 10.2,
      trailOffsets: [[-6.8, 0.0, 5.2], [6.8, 0.0, 5.2]],
    },

    // --- TRAINER & BIZJET ---
    {
      id: 'twinjet',
      name: 'Citation Executive Jet',
      category: 'TRAINER & BIZJET',
      badge: 'BIZJET',
      price: 0,
      minKt: 75, cruiseKt: 195, maxKt: 310,
      turnFactor: 0.72, climbRate: 1.15, gearOffset: 2.13,
      cockpitEye: [0, 0.44, -3.55], camDist: 31, camHeight: 9.0,
      trailOffsets: [[-7.6, 0.25, 1.4], [7.6, 0.25, 1.4]],
    },
    {
      id: 'skyhawk',
      name: 'Skyhawk 182 Sport',
      category: 'TRAINER & BIZJET',
      badge: 'PROP',
      price: 0,
      minKt: 42, cruiseKt: 105, maxKt: 175,
      turnFactor: 0.85, climbRate: 1.0, gearOffset: 2.08,
      cockpitEye: [0, 0.56, -0.82], camDist: 27, camHeight: 8.2,
      trailOffsets: [[-6.8, 0.65, 0.2], [6.8, 0.65, 0.2]],
    },
  ];

  const AIRLINE_THEMES = {
    indigo: {
      size: 'narrow', boeing: false, title: 'IndiGo', reg: 'VT-IGO', country: 'IN',
      baseHex: '#f8fafc', bellyHex: 0x1b3687, stripeHex: '#1b3687', accentHex: '#38bdf8',
      tailHex: '#1b3687', tailAccent: '#38bdf8', engineHex: 0xf8fafc, engineRingHex: 0x1b3687, titleColor: '#1b3687',
    },
    airindia: {
      size: 'wide', boeing: false, raccoonMask: true, goldEngineRing: true, title: 'AIR INDIA', reg: 'VT-AIA', country: 'IN',
      baseHex: '#faf8f5', bellyHex: 0xb91c1c, stripeHex: '#b91c1c', accentHex: '#eab308',
      tailHex: '#581c87', tailAccent: '#eab308', engineHex: 0xb91c1c, engineRingHex: 0xeab308, titleColor: '#b91c1c',
    },
    airindia_express: {
      size: 'narrow', boeing: true, splitScimitar: true, title: 'AI EXPRESS', reg: 'VT-IXM', country: 'IN',
      baseHex: '#f8fafc', bellyHex: 0x0e7490, stripeHex: '#ea580c', accentHex: '#06b6d4',
      tailHex: '#ea580c', tailAccent: '#06b6d4', engineHex: 0xea580c, engineRingHex: 0x06b6d4, titleColor: '#ea580c',
    },
    spicejet: {
      size: 'narrow', boeing: true, splitScimitar: true, rearRedSplit: true, title: 'SpiceJet', reg: 'VT-SGJ', country: 'IN',
      baseHex: '#f8fafc', bellyHex: 0xdc2626, stripeHex: '#dc2626', accentHex: '#cbd5e1',
      tailHex: '#dc2626', tailAccent: '#facc15', engineHex: 0xdc2626, engineRingHex: 0xf8fafc, titleColor: '#b91c1c',
    },
    qatar: {
      size: 'wide', boeing: true, rakedTips: true, diagMaroonSweep: true, title: 'QATAR', reg: 'A7-BAA', country: 'QA',
      baseHex: '#eceae4', bellyHex: 0x5c0632, stripeHex: '#94a3b8', accentHex: '#5c0632',
      tailHex: '#5c0632', tailAccent: '#eceae4', engineHex: 0xeceae4, engineRingHex: 0x5c0632, titleColor: '#5c0632',
    },
    emirates: {
      size: 'super', boeing: false, fenceTips: true, goldEngineRing: true, title: 'Emirates', reg: 'A6-EEU', country: 'AE',
      baseHex: '#fafaf9', bellyHex: 0xdc2626, stripeHex: '#b45309', accentHex: '#dc2626',
      tailHex: '#dc2626', tailAccent: '#16a34a', engineHex: 0xfafaf9, engineRingHex: 0xeab308, titleColor: '#b45309',
    },
  };

  function drawCountryFlag(ctx, country, x, y, w, h) {
    ctx.save();
    if (country === 'IN') {
      ctx.fillStyle = '#FF9933';
      ctx.fillRect(x, y, w, h / 3);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x, y + h / 3, w, h / 3);
      ctx.fillStyle = '#138808';
      ctx.fillRect(x, y + (2 * h) / 3, w, h / 3);
      ctx.strokeStyle = '#000080';
      ctx.lineWidth = Math.max(1.5, h * 0.06);
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, h * 0.14, 0, Math.PI * 2);
      ctx.stroke();
    } else if (country === 'AE') {
      ctx.fillStyle = '#EF3340';
      ctx.fillRect(x, y, w * 0.28, h);
      ctx.fillStyle = '#009739';
      ctx.fillRect(x + w * 0.28, y, w * 0.72, h / 3);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x + w * 0.28, y + h / 3, w * 0.72, h / 3);
      ctx.fillStyle = '#111111';
      ctx.fillRect(x + w * 0.28, y + (2 * h) / 3, w * 0.72, h / 3);
    } else if (country === 'QA') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#8A1538';
      ctx.beginPath();
      ctx.moveTo(x + w * 0.32, y);
      for (let i = 0; i < 6; i++) {
        const yy = y + (i * h) / 6;
        ctx.lineTo(x + w * 0.42, yy + h / 12);
        ctx.lineTo(x + w * 0.32, yy + h / 6);
      }
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x + w, y);
      ctx.closePath();
      ctx.fill();
    } else if (country === 'US') {
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#B22234' : '#FFFFFF';
        ctx.fillRect(x, y + (i * h) / 7, w, h / 7);
      }
      ctx.fillStyle = '#3C3B6E';
      ctx.fillRect(x, y, w * 0.44, (h * 4) / 7);
    } else if (country === 'RU') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x, y, w, h / 3);
      ctx.fillStyle = '#0039A6';
      ctx.fillRect(x, y + h / 3, w, h / 3);
      ctx.fillStyle = '#D52B1E';
      ctx.fillRect(x, y + (2 * h) / 3, w, h / 3);
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.28)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }

  // Dual-sided 256x512 tail fin atlas:
  // Top half (v: 0.5..1.0) = Port (-X, Leading edge on LEFT)
  // Bottom half (v: 0.0..0.5) = Starboard (+X, Leading edge on RIGHT, upright text/flags)
  function createTailFinTexture(themeKey) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext('2d');

    const paintSide = (yOff, starboard) => {
      ctx.save();
      ctx.translate(0, yOff);
      ctx.beginPath();
      ctx.rect(0, 0, 256, 256);
      ctx.clip();
      const mapX = (x) => (starboard ? 256 - x : x);

      if (AIRLINE_THEMES[themeKey]) {
        const t = AIRLINE_THEMES[themeKey];
        ctx.fillStyle = t.tailHex;
        ctx.fillRect(0, 0, 256, 256);

        if (themeKey === 'indigo') {
          // Parallel striped deep-blue + light-blue IndiGo tail pattern
          ctx.fillStyle = '#1b3687';
          ctx.fillRect(0, 0, 256, 256);
          const stripes = ['#38bdf8', '#1e40af', '#60a5fa', '#0284c7', '#ffffff'];
          for (let s = 0; s < 5; s++) {
            ctx.fillStyle = stripes[s];
            ctx.beginPath();
            ctx.moveTo(mapX(40 + s * 36), 256);
            ctx.lineTo(mapX(140 + s * 36), 0);
            ctx.lineTo(mapX(160 + s * 36), 0);
            ctx.lineTo(mapX(60 + s * 36), 256);
            ctx.closePath();
            ctx.fill();
          }
        } else if (themeKey === 'airindia') {
          // New Air India Chakra-inspired Vista tail: layered aubergine, red & warm gold frame
          ctx.fillStyle = '#581c87';
          ctx.fillRect(0, 0, 256, 256);
          ctx.fillStyle = '#b91c1c';
          ctx.beginPath();
          ctx.moveTo(mapX(0), 256);
          ctx.lineTo(mapX(132), 0);
          ctx.lineTo(mapX(256), 0);
          ctx.lineTo(mapX(256), 175);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#eab308';
          ctx.lineWidth = 18;
          ctx.beginPath();
          ctx.moveTo(mapX(16), 238);
          ctx.lineTo(mapX(128), 22);
          ctx.lineTo(mapX(242), 22);
          ctx.stroke();
        } else if (themeKey === 'airindia_express') {
          // "Patterns of India" Express Orange + Express Turquoise geometric Bandhani motif
          ctx.fillStyle = '#ea580c';
          ctx.fillRect(0, 0, 256, 256);
          ctx.fillStyle = '#06b6d4';
          ctx.beginPath();
          ctx.moveTo(mapX(0), 256);
          ctx.lineTo(mapX(256), 24);
          ctx.lineTo(mapX(256), 130);
          ctx.lineTo(mapX(80), 256);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#fef08a';
          for (let gx = 48; gx <= 208; gx += 48) {
            for (let gy = 48; gy <= 192; gy += 48) {
              ctx.beginPath();
              ctx.moveTo(mapX(gx), gy - 14);
              ctx.lineTo(mapX(gx + 14), gy);
              ctx.lineTo(mapX(gx), gy + 14);
              ctx.lineTo(mapX(gx - 14), gy);
              ctx.closePath();
              ctx.fill();
            }
          }
        } else if (themeKey === 'spicejet') {
          // Solid deep SpiceJet red tail with iconic golden/white dotted sun-flare
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(0, 0, 256, 256);
          ctx.fillStyle = '#fef08a';
          for (const [dx, dy, r] of [[126, 118, 16], [156, 94, 12], [164, 134, 11], [104, 92, 9], [186, 114, 8]]) {
            ctx.beginPath();
            ctx.arc(mapX(dx), dy, r, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (themeKey === 'emirates') {
          ctx.fillStyle = '#fafaf9';
          ctx.fillRect(0, 0, 256, 256);
          drawCountryFlag(ctx, 'AE', 24, 30, 208, 174);
        } else if (themeKey === 'qatar') {
          // Deep maroon with crisp stylized pearl-grey Oryx head + horns
          ctx.fillStyle = '#5c0632';
          ctx.fillRect(0, 0, 256, 256);
          ctx.strokeStyle = '#eceae4';
          ctx.fillStyle = '#eceae4';
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.arc(mapX(142), 146, 24, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(mapX(134), 126);
          ctx.quadraticCurveTo(mapX(118), 58, mapX(166), 28);
          ctx.moveTo(mapX(150), 126);
          ctx.quadraticCurveTo(mapX(144), 66, mapX(194), 38);
          ctx.stroke();
        } else {
          ctx.fillStyle = t.tailAccent;
          ctx.beginPath();
          ctx.moveTo(mapX(0), 256);
          ctx.lineTo(mapX(256), 28);
          ctx.lineTo(mapX(256), 96);
          ctx.lineTo(mapX(65), 256);
          ctx.closePath();
          ctx.fill();
        }
        drawCountryFlag(ctx, t.country, starboard ? 156 : 34, 196, 66, 38);
      } else if (themeKey === 'iaf') {
        ctx.fillStyle = '#73808e';
        ctx.fillRect(0, 0, 256, 256);
        drawCountryFlag(ctx, 'IN', 56, 98, 144, 86);
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('IAF', 102, 224);
      } else if (themeKey === 'usaf') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(0, 0, 256, 256);
        drawCountryFlag(ctx, 'US', 54, 46, 134, 76);
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText('AF', 104, 192);
      } else if (themeKey === 'su57') {
        ctx.fillStyle = '#4b5c6e';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#334155';
        ctx.fillRect(mapX(40) - (starboard ? 85 : 0), 24, 85, 85);
        ctx.fillRect(mapX(132) - (starboard ? 92 : 0), 108, 92, 82);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(mapX(108) - (starboard ? 66 : 0), 46, 66, 66);
        drawCountryFlag(ctx, 'RU', starboard ? 132 : 36, 184, 86, 48);
      } else if (themeKey === 'skyhawk') {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(mapX(0), 256);
        ctx.lineTo(mapX(155), 14);
        ctx.lineTo(mapX(256), 14);
        ctx.lineTo(mapX(256), 256);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('N182', 92, 226);
      } else if (themeKey === 'citation') {
        ctx.fillStyle = '#0f2b5c';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.moveTo(mapX(0), 220);
        ctx.lineTo(mapX(256), 36);
        ctx.lineTo(mapX(256), 88);
        ctx.lineTo(mapX(36), 256);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    paintSide(0, false);
    paintSide(256, true);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createWingPanelTexture(baseHex, accentHex, roundelCountry = null) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.lineWidth = 2;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    // Leading-edge bright slat line + dark spoiler panel edge
    ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.fillRect(0, 0, 512, 34);
    ctx.fillStyle = 'rgba(30, 41, 59, 0.14)';
    ctx.fillRect(42, 340, 280, 110);

    // No-step warning box
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 225, 240, 120);

    if (roundelCountry === 'IN') {
      ctx.fillStyle = '#FF9933';
      ctx.beginPath();
      ctx.arc(325, 250, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(325, 250, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#138808';
      ctx.beginPath();
      ctx.arc(325, 250, 15, 0, Math.PI * 2);
      ctx.fill();
    } else if (roundelCountry === 'US') {
      ctx.fillStyle = '#1e3a8a';
      ctx.beginPath();
      ctx.arc(325, 250, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(268, 240, 114, 20);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createAvionicsTex() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(16, 16, 98, 48);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(16, 64, 98, 46);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, 64);
    ctx.lineTo(114, 64);
    ctx.stroke();
    ctx.strokeStyle = '#facc15';
    ctx.strokeRect(48, 56, 34, 16);
    ctx.fillStyle = '#062019';
    ctx.fillRect(138, 16, 102, 94);
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(189, 63, 28, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(189, 63);
    ctx.lineTo(189, 36);
    ctx.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Dual-side 1024x512 full fuselage livery atlas mapped directly onto sculpted fuselage!
  // Top strip (y: 0..256) = Port (-X, nose at LEFT)
  // Bottom strip (y: 256..512) = Starboard (+X, nose at RIGHT, upright text/flags)
  function createDualSideLiveryTex(theme, windowCount = 24, doubleDeck = false) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d');

    const paintHalf = (yOff, starboard) => {
      ctx.save();
      ctx.translate(0, yOff);
      ctx.beginPath();
      ctx.rect(0, 0, 1024, 256);
      ctx.clip();

      const pxX = (f) => (starboard ? (1 - f) * 1024 : f * 1024);

      // Base upper hull
      ctx.fillStyle = theme.baseHex;
      ctx.fillRect(0, 0, 1024, 256);

      // Livery-specific fuselage paint patterns (from real aircraft photos)
      if (theme.rearRedSplit) {
        // SpiceJet: sweeping silver curve into vibrant solid red rear fuselage
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(pxX(0.56), 256);
        ctx.quadraticCurveTo(pxX(0.68), 110, pxX(0.84), 0);
        ctx.lineTo(pxX(1.0), 0);
        ctx.lineTo(pxX(1.0), 256);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(pxX(0.56), 256);
        ctx.quadraticCurveTo(pxX(0.68), 110, pxX(0.84), 0);
        ctx.stroke();
      } else if (theme.diagMaroonSweep) {
        // Qatar Airways: maroon belly sweeping diagonally aft + thin silver pinstripe
        ctx.fillStyle = '#5c0632';
        ctx.beginPath();
        ctx.moveTo(pxX(0.0), 178);
        ctx.lineTo(pxX(0.62), 178);
        ctx.lineTo(pxX(0.95), 72);
        ctx.lineTo(pxX(1.0), 72);
        ctx.lineTo(pxX(1.0), 256);
        ctx.lineTo(pxX(0.0), 256);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(pxX(0.0), 177);
        ctx.lineTo(pxX(0.62), 177);
        ctx.lineTo(pxX(0.95), 71);
        ctx.lineTo(pxX(1.0), 71);
        ctx.stroke();
      } else {
        // Belly paint band (IndiGo navy, Emirates red, Air India red+gold outline, etc.)
        ctx.fillStyle = `#${theme.bellyHex.toString(16).padStart(6, '0')}`;
        ctx.fillRect(0, 174, 1024, 82);

        if (theme.accentHex) {
          ctx.fillStyle = theme.accentHex;
          ctx.fillRect(0, 168, 1024, 6);
        }
        if (theme.stripeHex && !theme.raccoonMask && !doubleDeck) {
          ctx.fillStyle = theme.stripeHex;
          ctx.fillRect(0, 158, 1024, 10);
        }
        // IndiGo sweeping light-blue rear wave ribbon
        if (theme.title === 'IndiGo') {
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.moveTo(pxX(0.64), 174);
          ctx.quadraticCurveTo(pxX(0.78), 130, pxX(0.96), 88);
          ctx.lineTo(pxX(1.0), 174);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Nose radome subtle seam ring
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(pxX(0.042), 115);
      ctx.lineTo(pxX(0.042), 210);
      ctx.stroke();

      // Realistic Airbus/Boeing wraparound cockpit windscreens (plus A350 "raccoon mask" sunglasses!)
      const cockY = doubleDeck ? 116 : 94;
      if (theme.raccoonMask) {
        ctx.fillStyle = '#020617';
        ctx.beginPath();
        ctx.roundRect(Math.min(pxX(0.042), pxX(0.125)), cockY - 4, Math.abs(pxX(0.125) - pxX(0.042)), 31, 8);
        ctx.fill();
      }
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(pxX(0.045), cockY + 22);
      ctx.lineTo(pxX(0.078), cockY);
      ctx.lineTo(pxX(0.118), cockY + 2);
      ctx.lineTo(pxX(0.116), cockY + 24);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(125, 211, 252, 0.48)';
      ctx.fillRect(Math.min(pxX(0.068), pxX(0.11)), cockY + 4, Math.abs(pxX(0.11) - pxX(0.068)), 10);

      // Airline title (giant billboard titles on Air India A350 & Emirates A380)
      ctx.fillStyle = theme.titleColor || theme.stripeHex;
      ctx.font = `bold ${doubleDeck || theme.raccoonMask ? 38 : 30}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(theme.title, pxX(0.32), doubleDeck ? 70 : theme.raccoonMask ? 84 : 92);

      // Passenger windows along mid-fuselage (0.17 -> 0.80)
      const drawWindows = (rowY, winH) => {
        for (let i = 0; i < windowCount; i++) {
          const f = 0.175 + (i / (windowCount - 1)) * 0.61;
          if (Math.abs(f - 0.46) < 0.015) continue; // gap for overwing exit door
          const cx = pxX(f);
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.roundRect(cx - 5, rowY, 10, winH, 3);
          ctx.fill();
          ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
          ctx.fillRect(cx - 3.5, rowY + 2, 7, Math.floor(winH * 0.42));
        }
      };
      if (doubleDeck) {
        drawWindows(86, 17);
        drawWindows(114, 17);
      } else {
        drawWindows(106, 20);
      }

      // Cabin doors with silver outline
      for (const df of [0.145, 0.46, 0.815]) {
        const dx = pxX(df) - 9;
        const dy = df === 0.46 ? 104 : 98;
        const dh = df === 0.46 ? 34 : 46;
        ctx.strokeStyle = 'rgba(51, 65, 85, 0.75)';
        ctx.lineWidth = 2;
        ctx.strokeRect(dx, dy, 18, dh);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(dx + 6, dy + 7, 6, 9);
      }

      // National Flag & Tail Registration near rear cabin
      const flagX = starboard ? pxX(0.87) - 44 : pxX(0.84);
      drawCountryFlag(ctx, theme.country, flagX, 114, 44, 24);
      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(theme.reg || '', pxX(0.865), 106);

      ctx.restore();
    };

    paintHalf(0, false);
    paintHalf(256, true);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  function createDualSideSmallPlaneTex(baseHex, stripeHex, regText, winCount = 7) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d');
    const paintHalf = (yOff, starboard) => {
      ctx.save();
      ctx.translate(0, yOff);
      const pxX = (f) => (starboard ? (1 - f) * 1024 : f * 1024);
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, 1024, 256);
      ctx.fillStyle = stripeHex;
      ctx.fillRect(0, 148, 1024, 20);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(0, 168, 1024, 6);
      // Windshield band
      const wsX = Math.min(pxX(0.11), pxX(0.2));
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(wsX, 90, Math.abs(pxX(0.2) - pxX(0.11)), 28);
      for (let i = 0; i < winCount; i++) {
        const f = 0.25 + (i / Math.max(1, winCount - 1)) * 0.42;
        const cx = pxX(f);
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(cx - 10, 98, 20, 24, 7);
        ctx.fill();
        ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
        ctx.fillRect(cx - 7, 101, 14, 9);
      }
      // Cessna 182 signature rear Omni-Vision window
      if (winCount <= 3) {
        const ox = pxX(0.56);
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.roundRect(ox - 16, 94, 32, 22, 6);
        ctx.fill();
        ctx.fillStyle = 'rgba(186, 230, 253, 0.72)';
        ctx.fillRect(ox - 12, 97, 24, 9);
      }
      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 20px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(regText, pxX(0.76), 124);
      ctx.restore();
    };
    paintHalf(0, false);
    paintHalf(256, true);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  // Mirrors geometry across X while preserving outward triangle winding & normals
  function mirrorGeometryX(srcGeo) {
    const g = srcGeo.index ? srcGeo.toNonIndexed() : srcGeo.clone();
    const pos = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i += 3) {
      for (let k = 0; k < 3; k++) pos.setX(i + k, -pos.getX(i + k));
      const x1 = pos.getX(i + 1), y1 = pos.getY(i + 1), z1 = pos.getZ(i + 1);
      pos.setXYZ(i + 1, pos.getX(i + 2), pos.getY(i + 2), pos.getZ(i + 2));
      pos.setXYZ(i + 2, x1, y1, z1);
      if (uv) {
        const u1 = uv.getX(i + 1), v1 = uv.getY(i + 1);
        uv.setXY(i + 1, uv.getX(i + 2), uv.getY(i + 2));
        uv.setXY(i + 2, u1, v1);
      }
    }
    g.computeVertexNormals();
    return g;
  }

  // Lofted multi-station NACA-0012 wing builder (+X starboard side; mirrorGeometryX for -X port wing).
  // stations: Array<{ x, y, leZ, teZ, thick }>
  function createLoftedWing(stations) {
    const N = 14; // perimeter sample count along top + bottom around airfoil
    const ring = [];
    for (let i = 0; i <= N; i++) {
      // i = 0 (TE top) -> i = N/2 (LE) -> i = N (TE bottom)
      const frac = i / N;
      const angle = frac * Math.PI * 2;
      const u = 0.5 * (1 + Math.cos(angle)); // 1 (TE) -> 0 (LE) -> 1 (TE)
      const camber = 0.04 * u * (1 - u);
      const halfT = 5 * 0.14 * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u * u * u - 0.1015 * u * u * u * u);
      const vNorm = (frac < 0.5 ? halfT + camber : -halfT + camber);
      ring.push({ u, vNorm });
    }

    const pos = [];
    const uv = [];
    const totalSpanIdx = Math.max(1, stations.length - 1);

    const pushVert = (st, sIdx, rPt) => {
      const chord = Math.max(0.05, st.teZ - st.leZ);
      const vx = st.x;
      const vy = st.y + rPt.vNorm * chord * (st.thick / 0.14);
      const vz = st.leZ + rPt.u * chord;
      pos.push(vx, vy, vz);
      uv.push(sIdx / totalSpanIdx, rPt.u);
    };

    for (let s = 0; s < stations.length - 1; s++) {
      const s0 = stations[s];
      const s1 = stations[s + 1];
      for (let p = 0; p < N; p++) {
        const r0 = ring[p];
        const r1 = ring[p + 1];
        // Verified outward winding: (a->d) x (a->b) points +Y on top, -Y on bottom
        pushVert(s0, s, r0);
        pushVert(s1, s + 1, r0);
        pushVert(s1, s + 1, r1);

        pushVert(s0, s, r0);
        pushVert(s1, s + 1, r1);
        pushVert(s0, s, r1);
      }
    }

    // End cap on outboard wingtip (+X normal)
    const tip = stations[stations.length - 1];
    const tipC = [(tip.leZ + tip.teZ) * 0.5];
    for (let p = 0; p < N; p++) {
      pos.push(tip.x, tip.y, tipC[0]);
      uv.push(1, 0.5);
      pushVert(tip, totalSpanIdx, ring[p + 1]);
      pushVert(tip, totalSpanIdx, ring[p]);
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }

  // Lofted Vertical Tail Fin (swept, tapered NACA airfoil with dual-side upright UVs)
  // stations: Array<{ y, leZ, teZ, halfThick }> ascending in y
  function createSweptTailFinGeo(stations) {
    const N = 12;
    const ring = [];
    for (let i = 0; i <= N; i++) {
      const frac = i / N;
      const angle = frac * Math.PI * 2;
      const u = 0.5 * (1 + Math.cos(angle)); // 1 (TE) -> 0 (LE) -> 1 (TE)
      const halfT = 5 * 0.12 * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u * u * u - 0.1015 * u * u * u * u);
      const xSide = frac < 0.5 ? halfT : -halfT; // +X right face on first half, -X left face on second half
      ring.push({ u, xSide, isRight: frac < 0.5 });
    }

    let zMin = Infinity, zMax = -Infinity, yMax = 0.01;
    for (const s of stations) {
      if (s.leZ < zMin) zMin = s.leZ;
      if (s.teZ > zMax) zMax = s.teZ;
      if (s.y > yMax) yMax = s.y;
    }
    const zSpan = Math.max(0.1, zMax - zMin);

    const pos = [];
    const uv = [];
    const pushVert = (st, rPt, isRightFace) => {
      const chord = Math.max(0.05, st.teZ - st.leZ);
      const px = (rPt.xSide / 0.12) * st.halfThick;
      const py = st.y;
      const pz = st.leZ + rPt.u * chord;
      const zFrac = (pz - zMin) / zSpan;
      const vLocal = Math.max(0.02, Math.min(0.98, py / yMax));
      pos.push(px, py, pz);
      if (isRightFace) {
        // Starboard (+X) atlas in bottom half v: [0.02..0.48], TE at left (u=0) -> LE at right (u=1)
        uv.push(1 - zFrac, vLocal * 0.48 + 0.01);
      } else {
        // Port (-X) atlas in top half v: [0.51..0.98], LE at left (u=0) -> TE at right (u=1)
        uv.push(zFrac, 0.51 + vLocal * 0.48);
      }
    };

    for (let s = 0; s < stations.length - 1; s++) {
      const s0 = stations[s];
      const s1 = stations[s + 1];
      for (let p = 0; p < N; p++) {
        const r0 = ring[p];
        const r1 = ring[p + 1];
        const isRightFace = p < N / 2;
        // Outward winding: (a->b) x (a->d) points +X on right face, -X on left face
        pushVert(s0, r0, isRightFace);
        pushVert(s0, r1, isRightFace);
        pushVert(s1, r1, isRightFace);

        pushVert(s0, r0, isRightFace);
        pushVert(s1, r1, isRightFace);
        pushVert(s1, r0, isRightFace);
      }
    }

    // Top fin tip cap (+Y outward normal)
    const top = stations[stations.length - 1];
    const topMidZ = (top.leZ + top.teZ) * 0.5;
    for (let p = 0; p < N; p++) {
      pos.push(0, top.y, topMidZ);
      uv.push(0.5, 0.98);
      pushVert(top, ring[p], false);
      pushVert(top, ring[p + 1], false);
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.computeVertexNormals();
    return g;
  }

  // Sculpted fuselage with cross-section aspect ratios & optional flush dual-side livery UVs
  function createSculptedFuselage(points, radialSegs = 28, applyDualUVs = false) {
    const lathePts = points.map(([z, ry]) => new THREE.Vector2(Math.max(0.001, ry), z));
    let g = new THREE.LatheGeometry(lathePts, radialSegs);
    g.rotateX(Math.PI / 2);

    const pos = g.attributes.position;
    let zNose = points[0][0];
    let zTail = points[points.length - 1][0];
    const length = Math.max(0.1, zTail - zNose);

    const vertexMidY = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      let rxScale = 1.0;
      let yOff = 0;
      for (let k = 0; k < points.length - 1; k++) {
        const [z0, ry0, rx0, yo0] = points[k];
        const [z1, ry1, rx1, yo1] = points[k + 1];
        if (pz >= z0 - 0.0001 && pz <= z1 + 0.0001) {
          const span = z1 - z0 || 1;
          const u = (pz - z0) / span;
          const ry = ry0 + (ry1 - ry0) * u;
          const rx = rx0 + (rx1 - rx0) * u;
          rxScale = ry > 0.01 ? rx / ry : 1;
          yOff = yo0 + (yo1 - yo0) * u;
          break;
        }
      }
      pos.setXYZ(i, px * rxScale, py + yOff, pz);
      vertexMidY[i] = yOff;
    }

    if (applyDualUVs) {
      g = g.toNonIndexed();
      const nPos = g.attributes.position;
      const nUv = g.attributes.uv;
      for (let i = 0; i < nPos.count; i += 3) {
        const cx = (nPos.getX(i) + nPos.getX(i + 1) + nPos.getX(i + 2)) / 3;
        const starboard = cx >= 0;
        for (let k = 0; k < 3; k++) {
          const vx = nPos.getX(i + k);
          const vy = nPos.getY(i + k);
          const vz = nPos.getZ(i + k);
          const zFrac = Math.max(0.004, Math.min(0.996, (vz - zNose) / length));
          // Sample vertical height symmetrically around local section centerline
          let localYOff = 0;
          let localRy = 1;
          for (let m = 0; m < points.length - 1; m++) {
            const [z0, ry0, , yo0] = points[m];
            const [z1, ry1, , yo1] = points[m + 1];
            if (vz >= z0 - 0.01 && vz <= z1 + 0.01) {
              const t = (vz - z0) / (z1 - z0 || 1);
              localYOff = yo0 + (yo1 - yo0) * t;
              localRy = Math.max(0.05, ry0 + (ry1 - ry0) * t);
              break;
            }
          }
          const ang = Math.atan2(vy - localYOff, Math.max(0.02, Math.abs(vx)));
          const vLocal = Math.max(0.04, Math.min(0.96, 0.5 + 0.44 * (ang / (Math.PI / 2))));
          const uFinal = starboard ? 1 - zFrac : zFrac;
          const vFinal = starboard ? vLocal * 0.48 + 0.01 : 0.51 + vLocal * 0.48;
          nUv.setXY(i + k, uFinal, vFinal);
        }
      }
    }

    g.computeVertexNormals();
    return g;
  }

  // Contoured Jet Engine Nacelle (Lathe cowling + chrome lip + exhaust cone + spinning fan)
  function createTurbofanNacelle(mats, engMat, radius = 0.5, len = 2.4) {
    const g = new THREE.Group();
    const cowlPts = [
      new THREE.Vector2(radius * 0.78, -len * 0.5),
      new THREE.Vector2(radius * 0.96, -len * 0.44),
      new THREE.Vector2(radius * 1.0, -len * 0.2),
      new THREE.Vector2(radius * 0.94, len * 0.25),
      new THREE.Vector2(radius * 0.72, len * 0.5),
    ];
    const cowlGeo = new THREE.LatheGeometry(cowlPts, 22);
    cowlGeo.rotateX(Math.PI / 2);
    const cowl = new THREE.Mesh(cowlGeo, engMat);
    cowl.castShadow = true;

    const lipGeo = new THREE.TorusGeometry(radius * 0.88, radius * 0.09, 10, 22);
    const lip = new THREE.Mesh(lipGeo, mats.chrome);
    lip.position.z = -len * 0.47;

    const throat = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.82, 18),
      mats.darkInterior
    );
    throat.rotation.y = Math.PI;
    throat.position.z = -len * 0.34;

    const coreNozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.46, radius * 0.62, len * 0.38, 16),
      mats.darkMetal
    );
    coreNozzle.rotation.x = Math.PI / 2;
    coreNozzle.position.z = len * 0.52;

    const exhaustCone = new THREE.Mesh(
      new THREE.ConeGeometry(radius * 0.26, len * 0.38, 14),
      mats.darkMetal
    );
    exhaustCone.rotation.x = Math.PI / 2;
    exhaustCone.position.z = len * 0.76;

    const fanGroup = new THREE.Group();
    fanGroup.position.z = -len * 0.41;
    const spinner = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.25, radius * 0.48, 12), mats.darkMetal);
    spinner.rotation.x = -Math.PI / 2;
    fanGroup.add(spinner);
    for (let b = 0; b < 12; b++) {
      const fb = new THREE.Mesh(
        new THREE.BoxGeometry(radius * 0.14, radius * 1.56, 0.03),
        mats.darkMetal
      );
      fb.rotation.z = (b * Math.PI) / 6;
      fanGroup.add(fb);
    }

    g.add(cowl, lip, throat, coreNozzle, exhaustCone, fanGroup);
    return { group: g, fanGroup };
  }

  function createGearAssembly(mats, scale = 1.0, isNose = false, wheelCols = 1, tandemRows = 1) {
    const pivot = new THREE.Group();
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055 * scale, 0.045 * scale, 0.72 * scale, 10),
      mats.chrome
    );
    strut.position.y = -0.36 * scale;
    pivot.add(strut);

    const piston = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04 * scale, 0.04 * scale, 0.34 * scale, 10),
      mats.darkMetal
    );
    piston.position.y = -0.62 * scale;
    pivot.add(piston);

    const wheelGroup = new THREE.Group();
    wheelGroup.position.y = -0.78 * scale;

    if (isNose) {
      const fork = new THREE.Mesh(
        new THREE.BoxGeometry(0.14 * scale, 0.22 * scale, 0.08 * scale),
        mats.darkMetal
      );
      fork.position.y = 0.08 * scale;
      wheelGroup.add(fork);
    }

    const xs = wheelCols > 1 ? [-0.14 * scale, 0.14 * scale] : [0];
    const zs = tandemRows === 3 ? [-0.26 * scale, 0, 0.26 * scale] : tandemRows === 2 ? [-0.17 * scale, 0.17 * scale] : [0];
    for (const wz of zs) {
      for (const wx of xs) {
        const tire = new THREE.Mesh(
          new THREE.TorusGeometry(0.16 * scale, 0.07 * scale, 10, 18),
          mats.rubber
        );
        tire.rotation.y = Math.PI / 2;
        tire.position.set(wx, 0, wz);
        tire.castShadow = true;
        wheelGroup.add(tire);

        const hub = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11 * scale, 0.11 * scale, 0.11 * scale, 12),
          mats.chrome
        );
        hub.rotation.z = Math.PI / 2;
        hub.position.set(wx, 0, wz);
        wheelGroup.add(hub);
      }
    }
    if (tandemRows > 1) {
      const bogieBeam = new THREE.Mesh(
        new THREE.BoxGeometry(0.08 * scale, 0.08 * scale, (tandemRows * 0.26) * scale),
        mats.darkMetal
      );
      wheelGroup.add(bogieBeam);
    }
    pivot.add(wheelGroup);
    return { pivot, wheelGroup };
  }

  function addNavAndStrobeLights(root, leftPos, rightPos, tailPos, beaconPos) {
    const redMat = new THREE.MeshBasicMaterial({ color: 0xff2b2b });
    const greenMat = new THREE.MeshBasicMaterial({ color: 0x22ff55 });
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const strobeMat = new THREE.MeshBasicMaterial({ color: 0xe0f7ff, transparent: true, opacity: 0.9 });
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff1111, transparent: true, opacity: 0.95 });

    const leftNav = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), redMat);
    leftNav.position.set(...leftPos);
    const rightNav = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), greenMat);
    rightNav.position.set(...rightPos);
    const tailNav = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), whiteMat);
    tailNav.position.set(...tailPos);

    const leftStrobe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), strobeMat);
    leftStrobe.position.set(leftPos[0], leftPos[1] + 0.02, leftPos[2] + 0.06);
    const rightStrobe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), strobeMat);
    rightStrobe.position.set(rightPos[0], rightPos[1] + 0.02, rightPos[2] + 0.06);

    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), beaconMat);
    beacon.position.set(...beaconPos);

    root.add(leftNav, rightNav, tailNav, leftStrobe, rightStrobe, beacon);
    return { leftStrobe, rightStrobe, beacon, strobeMat, beaconMat };
  }

  function createCockpitInterior(mats, avionicsTex, offsetZ = -0.65, width = 0.72, withHelmet = false) {
    const interior = new THREE.Group();
    interior.position.set(0, 0.14, offsetZ);

    const panel = new THREE.Mesh(new THREE.BoxGeometry(width, 0.24, 0.22), mats.darkInterior);
    panel.position.set(0, 0.16, -0.45);
    interior.add(panel);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 0.85, 0.18),
      new THREE.MeshBasicMaterial({ map: avionicsTex })
    );
    screen.position.set(0, 0.17, -0.335);
    interior.add(screen);

    const hudGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 0.42, 0.22),
      new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    hudGlass.position.set(0, 0.39, -0.36);
    hudGlass.rotation.x = -0.35;
    interior.add(hudGlass);

    const seatXs = width < 0.6 ? [0] : [-width * 0.26, width * 0.26];
    for (const sx of seatXs) {
      const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.26), mats.seat);
      seatBase.position.set(sx, 0.0, 0.08);
      const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.07), mats.seat);
      seatBack.position.set(sx, 0.2, 0.2);
      seatBack.rotation.x = 0.14;
      const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.06), mats.darkInterior);
      headrest.position.set(sx, 0.42, 0.23);
      interior.add(seatBase, seatBack, headrest);

      if (withHelmet) {
        const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), mats.whitePaint);
        helmet.position.set(sx, 0.43, 0.06);
        const visor = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 0.08), mats.darkMetal);
        visor.position.set(sx, 0.43, -0.02);
        interior.add(helmet, visor);
      } else {
        const yokeCol = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 6), mats.darkMetal);
        yokeCol.rotation.x = Math.PI / 2;
        yokeCol.position.set(sx, 0.13, -0.22);
        const yokeWheel = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 12, Math.PI * 1.4), mats.darkMetal);
        yokeWheel.position.set(sx, 0.13, -0.11);
        interior.add(yokeCol, yokeWheel);
      }
    }
    return interior;
  }

  function createSharedMaterials() {
    return {
      whitePaint: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.16 }),
      crimsonPaint: new THREE.MeshStandardMaterial({ color: 0xd92626, roughness: 0.28, metalness: 0.18 }),
      navyPaint: new THREE.MeshStandardMaterial({ color: 0x0f2b5c, roughness: 0.26, metalness: 0.25 }),
      skyBluePaint: new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, metalness: 0.22 }),
      goldAccent: new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.25, metalness: 0.65 }),
      tacticalGray: new THREE.MeshStandardMaterial({ color: 0x6b7785, roughness: 0.4, metalness: 0.35 }),
      iafGray: new THREE.MeshStandardMaterial({ color: 0x768392, roughness: 0.4, metalness: 0.34 }),
      stealthSlate: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.44, metalness: 0.45 }),
      stealthDark: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.48 }),
      obsidian: new THREE.MeshStandardMaterial({ color: 0x161b24, roughness: 0.5, metalness: 0.42 }),
      orangeAccent: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35, metalness: 0.2 }),
      greenAccent: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.38, metalness: 0.2 }),
      chrome: new THREE.MeshStandardMaterial({ color: 0xdbe4ee, roughness: 0.18, metalness: 0.85 }),
      darkMetal: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.65 }),
      rubber: new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9, metalness: 0.05 }),
      darkInterior: new THREE.MeshStandardMaterial({ color: 0x17202e, roughness: 0.85 }),
      seat: new THREE.MeshStandardMaterial({ color: 0x3b4252, roughness: 0.85 }),
      canopyGlass: new THREE.MeshStandardMaterial({
        color: 0x67b8e8, roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.46,
      }),
      windscreenDark: new THREE.MeshStandardMaterial({
        color: 0x0b1526, roughness: 0.08, metalness: 0.72, transparent: true, opacity: 0.88,
      }),
      goldCanopy: new THREE.MeshStandardMaterial({
        color: 0xfbbf24, roughness: 0.1, metalness: 0.55, transparent: true, opacity: 0.58,
      }),
    };
  }

  // =========================================================================
  // PASSENGER AIRLINERS (A320neo, 737-800, A350-900, 777-300ER, A380)
  // =========================================================================
  function buildCommercialAirliner(themeKey, mats, avionicsTex) {
    const theme = AIRLINE_THEMES[themeKey] || AIRLINE_THEMES.indigo;
    const isSuper = theme.size === 'super';
    const isWide = theme.size === 'wide' || isSuper;

    const root = new THREE.Group();
    const tailMat = new THREE.MeshStandardMaterial({ map: createTailFinTexture(themeKey), roughness: 0.26, metalness: 0.16 });
    const engMat = new THREE.MeshStandardMaterial({ color: theme.engineHex, roughness: 0.24, metalness: 0.24 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: theme.bellyHex, roughness: 0.32, metalness: 0.16 });
    const wingMat = new THREE.MeshStandardMaterial({
      map: createWingPanelTexture('#eef2f6', theme.stripeHex, null),
      roughness: 0.28,
      metalness: 0.22,
    });

    const rFuse = isSuper ? 1.32 : isWide ? 0.96 : 0.78;
    const hFuse = isSuper ? 1.72 : rFuse;
    const lenHalf = isSuper ? 10.6 : isWide ? 9.8 : 8.4;

    // Slender, realistically proportioned fuselage with flush dual-side livery UV mapping
    const fuseProfile = isSuper
      ? [
          [-lenHalf, 0.03, 0.03, -0.38],
          [-lenHalf + 0.55, 0.38, 0.36, -0.28],
          [-lenHalf + 1.5, 0.92, 0.8, -0.14],
          [-lenHalf + 2.9, hFuse * 0.94, rFuse * 0.94, 0.02],
          [-lenHalf + 4.4, hFuse, rFuse, 0.08],
          [lenHalf - 4.4, hFuse, rFuse, 0.08],
          [lenHalf - 2.1, hFuse * 0.65, rFuse * 0.62, 0.24],
          [lenHalf + 0.2, 0.14, 0.12, 0.44],
        ]
      : [
          [-lenHalf, 0.03, 0.03, -0.24],
          [-lenHalf + 0.48, rFuse * 0.36, rFuse * 0.34, -0.2],
          [-lenHalf + 1.35, rFuse * 0.72, rFuse * 0.7, -0.09],
          [-lenHalf + 2.65, hFuse, rFuse, 0.0],
          [lenHalf - 4.0, hFuse, rFuse, 0.0],
          [lenHalf - 1.9, hFuse * 0.62, rFuse * 0.58, 0.18],
          [lenHalf + 0.25, 0.12, 0.1, 0.36],
        ];

    const fuseGeo = createSculptedFuselage(fuseProfile, 30, true);
    const liveryTex = createDualSideLiveryTex(theme, isSuper ? 30 : isWide ? 26 : 20, isSuper);
    const fuseMat = new THREE.MeshStandardMaterial({ map: liveryTex, roughness: 0.24, metalness: 0.14 });
    const fuselage = new THREE.Mesh(fuseGeo, fuseMat);
    fuselage.castShadow = true;
    fuselage.receiveShadow = true;
    root.add(fuselage);

    // Smooth Karman wing-root belly fairing
    const karmanPts = [
      [-3.0, 0.02, 0.02, -hFuse * 0.75],
      [-2.1, 0.34, rFuse * 0.82, -hFuse * 0.74],
      [0.6, 0.38, rFuse * 0.92, -hFuse * 0.72],
      [2.6, 0.28, rFuse * 0.72, -hFuse * 0.72],
      [3.6, 0.02, 0.02, -hFuse * 0.72],
    ];
    const karman = new THREE.Mesh(createSculptedFuselage(karmanPts, 16, false), bellyMat);
    root.add(karman);

    // Interior cockpit deck (visible in COCKPIT view; external windows painted flush onto nose)
    root.add(createCockpitInterior(mats, avionicsTex, -lenHalf + 1.75, rFuse * 0.74, false));

    // Lofted Aerodynamic Swept Wings + Yehudi Trailing-Edge Kink + Blended Winglets/Raked Tips
    const spanOut = isSuper ? 10.6 : isWide ? 9.2 : 7.6;
    const rootZ = -1.6;
    const kinkX = spanOut * 0.35;
    const outerX = spanOut * 0.96;
    const wingY = -hFuse * 0.52;

    const wingStations = theme.rakedTips
      ? [
          { x: 0.0, y: 0.0, leZ: rootZ, teZ: rootZ + 3.4, thick: 0.145 },
          { x: kinkX, y: kinkX * 0.08, leZ: rootZ + 1.15, teZ: rootZ + 3.4, thick: 0.12 },
          { x: outerX * 0.88, y: outerX * 0.08, leZ: rootZ + 3.15, teZ: rootZ + 4.45, thick: 0.095 },
          { x: spanOut + 0.55, y: spanOut * 0.1, leZ: rootZ + 4.1, teZ: rootZ + 4.7, thick: 0.065 },
        ]
      : theme.fenceTips
      ? [
          { x: 0.0, y: 0.0, leZ: rootZ, teZ: rootZ + 4.0, thick: 0.145 },
          { x: kinkX, y: kinkX * 0.085, leZ: rootZ + 1.08, teZ: rootZ + 3.9, thick: 0.12 },
          { x: spanOut, y: spanOut * 0.085, leZ: rootZ + 3.55, teZ: rootZ + 4.85, thick: 0.09 },
        ]
      : [
          { x: 0.0, y: 0.0, leZ: rootZ, teZ: rootZ + (isWide ? 3.3 : 2.65), thick: 0.145 },
          { x: kinkX, y: kinkX * 0.085, leZ: rootZ + 1.05, teZ: rootZ + (isWide ? 3.25 : 2.65), thick: 0.12 },
          { x: outerX, y: outerX * 0.085, leZ: rootZ + (isWide ? 2.85 : 2.25), teZ: rootZ + (isWide ? 3.95 : 3.2), thick: 0.095 },
          { x: outerX + 0.22, y: outerX * 0.085 + 0.32, leZ: rootZ + (isWide ? 3.1 : 2.5), teZ: rootZ + (isWide ? 3.95 : 3.2), thick: 0.08 },
          { x: outerX + 0.42, y: outerX * 0.085 + 1.15, leZ: rootZ + (isWide ? 3.4 : 2.8), teZ: rootZ + (isWide ? 3.98 : 3.22), thick: 0.065 },
        ];

    const rwGeo = createLoftedWing(wingStations);
    const lwGeo = mirrorGeometryX(rwGeo);

    const rwGroup = new THREE.Group();
    rwGroup.position.set(rFuse * 0.56, wingY, 0);
    const rwMesh = new THREE.Mesh(rwGeo, wingMat);
    rwMesh.castShadow = true;
    rwGroup.add(rwMesh);

    const lwGroup = new THREE.Group();
    lwGroup.position.set(-rFuse * 0.56, wingY, 0);
    const lwMesh = new THREE.Mesh(lwGeo, wingMat);
    lwMesh.castShadow = true;
    lwGroup.add(lwMesh);

    // Authentic Emirates A380 red wingtip fences (up + down) & 737 Split Scimitar downward strakes
    if (theme.fenceTips) {
      for (const side of [-1, 1]) {
        const fence = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.35, 1.3), mats.crimsonPaint);
        fence.position.set(side * spanOut, spanOut * 0.085 + 0.1, rootZ + 4.2);
        (side > 0 ? rwGroup : lwGroup).add(fence);
      }
    } else if (theme.splitScimitar) {
      for (const side of [-1, 1]) {
        const lowerStrake = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.55, 0.45), tailMat);
        lowerStrake.position.set(side * (outerX + 0.16), outerX * 0.085 - 0.24, rootZ + 2.88);
        lowerStrake.rotation.z = side * 0.36;
        (side > 0 ? rwGroup : lwGroup).add(lowerStrake);
      }
    }

    // Animated swept flaps & ailerons
    const teInnerZ = rootZ + (isSuper ? 3.85 : isWide ? 3.25 : 2.65);
    const rightFlapPivot = new THREE.Group();
    rightFlapPivot.position.set(kinkX * 0.65, kinkX * 0.055, teInnerZ);
    rightFlapPivot.rotation.y = -0.12;
    const rFlap = new THREE.Mesh(new THREE.BoxGeometry(kinkX * 0.85, 0.06, 0.38), wingMat);
    rFlap.position.z = 0.18;
    rightFlapPivot.add(rFlap);

    const leftFlapPivot = new THREE.Group();
    leftFlapPivot.position.set(-kinkX * 0.65, kinkX * 0.055, teInnerZ);
    leftFlapPivot.rotation.y = 0.12;
    const lFlap = new THREE.Mesh(new THREE.BoxGeometry(kinkX * 0.85, 0.06, 0.38), wingMat);
    lFlap.position.z = 0.18;
    leftFlapPivot.add(lFlap);

    const ailZ = rootZ + (isSuper ? 4.35 : 3.55);
    const rightAileronPivot = new THREE.Group();
    rightAileronPivot.position.set(outerX * 0.78, outerX * 0.068, ailZ);
    rightAileronPivot.rotation.y = -0.28;
    const rAil = new THREE.Mesh(new THREE.BoxGeometry(outerX * 0.25, 0.05, 0.28), tailMat);
    rAil.position.z = 0.12;
    rightAileronPivot.add(rAil);

    const leftAileronPivot = new THREE.Group();
    leftAileronPivot.position.set(-outerX * 0.78, outerX * 0.068, ailZ);
    leftAileronPivot.rotation.y = 0.28;
    const lAil = new THREE.Mesh(new THREE.BoxGeometry(outerX * 0.25, 0.05, 0.28), tailMat);
    lAil.position.z = 0.12;
    leftAileronPivot.add(lAil);

    // Flap-track fairings ("canoes")
    for (const fFrac of [0.24, 0.48, 0.72]) {
      for (const side of [-1, 1]) {
        const fx = spanOut * fFrac;
        const fy = fx * 0.082 - 0.1;
        const fz = rootZ + (isSuper ? 3.8 : 2.9) + fFrac * 0.9;
        const canoe = new THREE.Mesh(new THREE.ConeGeometry(0.085, 1.05, 8), mats.whitePaint);
        canoe.rotation.x = Math.PI / 2;
        canoe.position.set(side * fx, fy, fz);
        (side > 0 ? rwGroup : lwGroup).add(canoe);
      }
    }

    rwGroup.add(rightFlapPivot, rightAileronPivot);
    lwGroup.add(leftFlapPivot, leftAileronPivot);
    root.add(rwGroup, lwGroup);

    // Contoured Underwing Turbofan Engines tucked cleanly forward of leading edge
    const fans = [];
    const engineXs = isSuper ? [-6.2, -3.35, 3.35, 6.2] : isWide ? [-3.45, 3.45] : [-2.85, 2.85];
    const engRadius = isWide ? 0.56 : 0.44;
    const engLen = isWide ? 2.55 : 2.15;
    for (const sx of engineXs) {
      const spanFrac = Math.abs(sx) / spanOut;
      const engY = wingY + Math.abs(sx) * 0.085 - engRadius * 1.15;
      const engZ = rootZ + spanFrac * 2.15 - 0.55;
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.18, engRadius * 1.1, engLen * 0.72), wingMat);
      pylon.position.set(sx, engY + engRadius * 0.85, engZ + 0.55);
      const nac = createTurbofanNacelle(mats, engMat, engRadius, engLen);
      nac.group.position.set(sx, engY, engZ);
      if (theme.engineRingHex) {
        const accentBand = new THREE.Mesh(
          new THREE.CylinderGeometry(engRadius * 0.99, engRadius * 1.01, engLen * 0.16, 22, 1, true),
          new THREE.MeshStandardMaterial({ color: theme.engineRingHex, roughness: 0.24, metalness: 0.45 })
        );
        accentBand.rotation.x = Math.PI / 2;
        accentBand.position.z = -engLen * 0.3;
        nac.group.add(accentBand);
      }
      fans.push(nac.fanGroup);
      root.add(pylon, nac.group);
    }

    // Swept, Tapered Vertical Tail Fin + Optional 737 Dorsal Strake + Flag Art
    const tailZ = lenHalf - 2.35;
    const finBaseY = isSuper ? 0.88 : 0.65;
    const finH = isSuper ? 3.55 : isWide ? 3.05 : 2.55;
    const vFinGeo = createSweptTailFinGeo(
      theme.boeing
        ? [
            { y: 0.0, leZ: -1.3, teZ: 1.55, halfThick: 0.14 },
            { y: 0.52, leZ: -0.1, teZ: 1.75, halfThick: 0.12 },
            { y: finH, leZ: 1.45, teZ: 2.35, halfThick: 0.065 },
          ]
        : [
            { y: 0.0, leZ: -0.35, teZ: 1.55, halfThick: 0.14 },
            { y: finH, leZ: 1.35, teZ: 2.32, halfThick: 0.065 },
          ]
    );
    const vFin = new THREE.Mesh(vFinGeo, tailMat);
    vFin.position.set(0, finBaseY, tailZ);
    vFin.castShadow = true;
    root.add(vFin);

    const rudderPivot = new THREE.Group();
    rudderPivot.position.set(0, finBaseY + finH * 0.48, tailZ + 1.9);
    rudderPivot.rotation.x = -0.38;
    const rudderMesh = new THREE.Mesh(new THREE.BoxGeometry(0.08, finH * 0.76, 0.36), tailMat);
    rudderMesh.position.z = 0.16;
    rudderPivot.add(rudderMesh);
    root.add(rudderPivot);

    // Swept Tapered Horizontal Stabilizers + Elevators
    const hSpan = isSuper ? 3.85 : isWide ? 3.15 : 2.55;
    const hStabRGeo = createLoftedWing([
      { x: 0.0, y: 0.0, leZ: 0.0, teZ: 1.25, thick: 0.11 },
      { x: hSpan, y: hSpan * 0.12, leZ: 0.92, teZ: 1.52, thick: 0.075 },
    ]);
    const hStabLGeo = mirrorGeometryX(hStabRGeo);
    const hStabY = isSuper ? 0.65 : 0.42;
    const hStabZ = tailZ + 0.65;
    const hStabR = new THREE.Mesh(hStabRGeo, wingMat);
    hStabR.position.set(0.24, hStabY, hStabZ);
    hStabR.castShadow = true;
    const hStabL = new THREE.Mesh(hStabLGeo, wingMat);
    hStabL.position.set(-0.24, hStabY, hStabZ);
    hStabL.castShadow = true;

    const elevatorPivot = new THREE.Group();
    elevatorPivot.position.set(0, hStabY + 0.16, hStabZ + 1.38);
    const elevR = new THREE.Mesh(new THREE.BoxGeometry(hSpan * 0.85, 0.055, 0.28), tailMat);
    elevR.position.set(hSpan * 0.5, 0, 0);
    elevR.rotation.y = -0.26;
    const elevL = new THREE.Mesh(new THREE.BoxGeometry(hSpan * 0.85, 0.055, 0.28), tailMat);
    elevL.position.set(-hSpan * 0.5, 0, 0);
    elevL.rotation.y = 0.26;
    elevatorPivot.add(elevR, elevL);
    root.add(hStabR, hStabL, elevatorPivot);

    // Scale-matched Landing Gear (Twin nose + Twin/Quad/Triple-bogie mains)
    const gScale = isSuper ? 1.35 : isWide ? 1.15 : 0.98;
    const bogieRows = theme.rakedTips ? 3 : isWide ? 2 : 1;
    const noseGear = createGearAssembly(mats, gScale * 0.86, true, 2, 1);
    noseGear.pivot.position.set(0, -hFuse * 0.68 - 0.141 * gScale, -lenHalf + 2.35);
    const leftGear = createGearAssembly(mats, gScale, false, 2, bogieRows);
    leftGear.pivot.position.set(-rFuse * 1.45, -hFuse * 0.68, 0.35);
    const rightGear = createGearAssembly(mats, gScale, false, 2, bogieRows);
    rightGear.pivot.position.set(rFuse * 1.45, -hFuse * 0.68, 0.35);
    root.add(noseGear.pivot, leftGear.pivot, rightGear.pivot);

    const tipX = rFuse * 0.56 + spanOut;
    const tipY = wingY + outerX * 0.085 + (theme.rakedTips ? 0.1 : 1.15);
    const tipZ = rootZ + (isSuper ? 4.3 : 3.6);
    const lights = addNavAndStrobeLights(
      root,
      [-tipX, tipY, tipZ],
      [tipX, tipY, tipZ],
      [0, hStabY + 0.4, tailZ + 2.5],
      [0, finBaseY + finH + 0.06, tailZ + 1.9]
    );

    const scale = isSuper ? 1.38 : isWide ? 1.42 : 1.38;
    root.scale.set(scale, scale, scale);

    let gearProgress = 1;
    let flapProgress = 0;
    return {
      group: root,
      canopyMesh: null,
      update({ dt, speedKt, pitchCmd, rollCmd, yawCmd, flapsDown, gearDown, timeSec }) {
        for (const f of fans) f.rotation.z += dt * (20 + speedKt * 0.38);
        const ail = THREE.MathUtils.clamp((rollCmd * Math.PI) / 180, -0.45, 0.45) * 0.7;
        leftAileronPivot.rotation.x = -ail;
        rightAileronPivot.rotation.x = ail;
        elevatorPivot.rotation.x = -THREE.MathUtils.clamp((pitchCmd * Math.PI) / 180, -0.4, 0.4) * 0.8;
        rudderPivot.rotation.y = THREE.MathUtils.clamp(-yawCmd, -0.45, 0.45);
        flapProgress += ((flapsDown ? 1 : 0) - flapProgress) * Math.min(1, 4.5 * dt);
        leftFlapPivot.rotation.x = flapProgress * 0.52;
        rightFlapPivot.rotation.x = flapProgress * 0.52;
        gearProgress += ((gearDown ? 1 : 0) - gearProgress) * Math.min(1, 3.0 * dt);
        noseGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        leftGear.pivot.rotation.z = -(1 - gearProgress) * 1.45;
        rightGear.pivot.rotation.z = (1 - gearProgress) * 1.45;
        const gVis = gearProgress > 0.08;
        noseGear.pivot.visible = gVis;
        leftGear.pivot.visible = gVis;
        rightGear.pivot.visible = gVis;
        noseGear.wheelGroup.rotation.y = THREE.MathUtils.clamp(-yawCmd * 0.55, -0.45, 0.45);
        const phase = timeSec % 1.4;
        lights.strobeMat.opacity = (phase < 0.06 || (phase > 0.14 && phase < 0.2)) ? 1.0 : 0.08;
        lights.beaconMat.opacity = (timeSec % 1.0) < 0.22 ? 1.0 : 0.12;
      },
    };
  }

  // =========================================================================
  // DASSAULT RAFALE (IAF) — Delta Wing + Canards + Cheek Intakes + Refuel Probe
  // =========================================================================
  function buildRafale(mats, avionicsTex) {
    const root = new THREE.Group();
    const wingMat = new THREE.MeshStandardMaterial({
      map: createWingPanelTexture('#7b8896', '#f97316', 'IN'),
      roughness: 0.34, metalness: 0.34,
    });
    const tailMat = new THREE.MeshStandardMaterial({ map: createTailFinTexture('iaf'), roughness: 0.34 });

    const fuseGeo = createSculptedFuselage([
      [-5.3, 0.02, 0.02, -0.05], [-4.3, 0.22, 0.24, 0.0], [-2.8, 0.42, 0.48, 0.05],
      [0.4, 0.44, 0.68, 0.04], [3.4, 0.36, 0.62, 0.0],
    ], 22, false);
    const fuse = new THREE.Mesh(fuseGeo, mats.iafGray);
    fuse.castShadow = true;
    root.add(fuse);

    const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.85, 6), mats.chrome);
    probe.rotation.x = Math.PI / 2;
    probe.position.set(0.26, 0.22, -3.75);
    root.add(probe);

    // Sculpted cheek intakes fairing smoothly into fuselage sides
    for (const sx of [-0.54, 0.54]) {
      const intake = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 2.5, 10), mats.iafGray);
      intake.rotation.x = Math.PI / 2;
      intake.scale.set(0.9, 0.72, 1);
      intake.position.set(sx, -0.06, -0.5);
      const lip = new THREE.Mesh(new THREE.CircleGeometry(0.22, 10), mats.darkInterior);
      lip.rotation.y = Math.PI;
      lip.position.set(sx, -0.06, -1.76);
      root.add(intake, lip);
    }

    root.add(createCockpitInterior(mats, avionicsTex, -2.5, 0.48, true));
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), mats.canopyGlass);
    canopy.scale.set(0.82, 0.76, 2.45);
    canopy.position.set(0, 0.44, -2.35);
    root.add(canopy);

    // Swept Close-Coupled Canards
    const canardRGeo = createLoftedWing([
      { x: 0.4, y: 0.0, leZ: -0.35, teZ: 0.65, thick: 0.08 },
      { x: 1.55, y: 0.05, leZ: 0.35, teZ: 0.78, thick: 0.05 },
    ]);
    const canardLGeo = mirrorGeometryX(canardRGeo);
    const canardPivot = new THREE.Group();
    canardPivot.position.set(0, 0.16, -1.35);
    canardPivot.add(new THREE.Mesh(canardRGeo, mats.iafGray), new THREE.Mesh(canardLGeo, mats.iafGray));
    root.add(canardPivot);

    // Swept Cropped Delta Airfoil Wings + Wingtip MICA Missiles
    const rwGeo = createLoftedWing([
      { x: 0.48, y: 0.0, leZ: -0.75, teZ: 3.1, thick: 0.11 },
      { x: 4.15, y: -0.08, leZ: 2.15, teZ: 3.12, thick: 0.065 },
    ]);
    const lwGeo = mirrorGeometryX(rwGeo);
    const rw = new THREE.Mesh(rwGeo, wingMat);
    rw.castShadow = true;
    const lw = new THREE.Mesh(lwGeo, wingMat);
    lw.castShadow = true;
    root.add(rw, lw);

    for (const sx of [-1, 1]) {
      const msl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.15, 8), mats.whitePaint);
      msl.rotation.x = Math.PI / 2;
      msl.position.set(sx * 4.2, -0.08, 2.45);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.26, 8), mats.darkMetal);
      cone.rotation.x = -Math.PI / 2;
      cone.position.set(sx * 4.2, -0.08, 1.26);
      root.add(msl, cone);
    }

    const leftElev = new THREE.Group();
    leftElev.position.set(-2.2, -0.04, 3.12);
    leftElev.add(new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.055, 0.34), mats.stealthDark));
    const rightElev = new THREE.Group();
    rightElev.position.set(2.2, -0.04, 3.12);
    rightElev.add(new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.055, 0.34), mats.stealthDark));
    root.add(leftElev, rightElev);

    // Tall Swept Rafale Vertical Tail Fin
    const vFinGeo = createSweptTailFinGeo([
      { y: 0.0, leZ: -0.65, teZ: 1.1, halfThick: 0.08 },
      { y: 1.95, leZ: 0.72, teZ: 1.5, halfThick: 0.045 },
    ]);
    const vFin = new THREE.Mesh(vFinGeo, tailMat);
    vFin.position.set(0, 0.36, 2.35);
    vFin.castShadow = true;
    const rudderPivot = new THREE.Group();
    rudderPivot.position.set(0, 1.35, 3.65);
    rudderPivot.rotation.x = -0.25;
    const rud = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.45, 0.3), mats.stealthDark);
    rud.position.z = 0.14;
    rudderPivot.add(rud);
    root.add(vFin, rudderPivot);

    const flames = [];
    for (const sx of [-0.3, 0.3]) {
      const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.65, 14), mats.darkMetal);
      noz.rotation.x = Math.PI / 2;
      noz.position.set(sx, 0, 3.65);
      const fm = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85 });
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.85, 12), fm);
      fl.rotation.x = Math.PI / 2;
      fl.position.set(sx, 0, 4.8);
      flames.push({ fl, fm });
      root.add(noz, fl);
    }

    const noseGear = createGearAssembly(mats, 0.86, true, 2, 1);
    noseGear.pivot.position.set(0, -0.34, -2.75);
    const leftGear = createGearAssembly(mats, 0.9, false, 1, 1);
    leftGear.pivot.position.set(-1.05, -0.28, 0.85);
    const rightGear = createGearAssembly(mats, 0.9, false, 1, 1);
    rightGear.pivot.position.set(1.05, -0.28, 0.85);
    root.add(noseGear.pivot, leftGear.pivot, rightGear.pivot);

    const lights = addNavAndStrobeLights(root, [-4.22, -0.06, 2.6], [4.22, -0.06, 2.6], [0, 0.25, 3.85], [0, 2.35, 3.3]);
    root.scale.set(1.75, 1.75, 1.75);

    let gearProgress = 1;
    return {
      group: root,
      canopyMesh: canopy,
      update({ dt, speedKt, pitchCmd, rollCmd, yawCmd, gearDown, timeSec }) {
        const pwr = Math.max(0.25, Math.min(1.5, (speedKt - 60) / 240));
        for (const f of flames) {
          f.fl.scale.set(1, pwr * (0.92 + Math.sin(timeSec * 40) * 0.08), 1);
          f.fl.position.z = 4.0 + pwr * 0.85;
          f.fm.color.setHex(pwr > 0.9 ? 0x60a5fa : 0xf97316);
        }
        const pRad = THREE.MathUtils.clamp((pitchCmd * Math.PI) / 180, -0.4, 0.4);
        const rRad = THREE.MathUtils.clamp((rollCmd * Math.PI) / 180, -0.45, 0.45);
        canardPivot.rotation.x = pRad * 0.55;
        leftElev.rotation.x = -pRad * 0.7 - rRad * 0.65;
        rightElev.rotation.x = -pRad * 0.7 + rRad * 0.65;
        rudderPivot.rotation.y = THREE.MathUtils.clamp(-yawCmd, -0.45, 0.45);
        gearProgress += ((gearDown ? 1 : 0) - gearProgress) * Math.min(1, 4 * dt);
        noseGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        leftGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        rightGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        const gVis = gearProgress > 0.08;
        noseGear.pivot.visible = gVis;
        leftGear.pivot.visible = gVis;
        rightGear.pivot.visible = gVis;
        const phase = timeSec % 1.4;
        lights.strobeMat.opacity = (phase < 0.06 || (phase > 0.14 && phase < 0.2)) ? 1.0 : 0.08;
        lights.beaconMat.opacity = (timeSec % 1.0) < 0.22 ? 1.0 : 0.12;
      },
    };
  }

  // =========================================================================
  // SUKHOI SU-30MKI (IAF) & SU-57 FELON
  // =========================================================================
  function buildSukhoi(variant, mats, avionicsTex) {
    const is57 = variant === 'su57';
    const root = new THREE.Group();

    const makeDigitalCamoTex = () => {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      ctx.fillStyle = is57 ? '#4b5c6e' : '#6c8498';
      ctx.fillRect(0, 0, 256, 256);
      const blocks = is57
        ? ['#334155', '#64748b', '#94a3b8', '#3b4a59']
        : ['#52687c', '#88a1b5', '#475569'];
      for (let i = 0; i < 24; i++) {
        ctx.fillStyle = blocks[i % blocks.length];
        ctx.fillRect(((i * 53) % 210), ((i * 79) % 210), 42 + (i % 3) * 18, 30 + (i % 4) * 14);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      return tex;
    };

    const camoTex = makeDigitalCamoTex();
    const airframeMat = new THREE.MeshStandardMaterial({ map: camoTex, roughness: 0.38, metalness: 0.36 });
    const wingMat = new THREE.MeshStandardMaterial({
      map: createWingPanelTexture(is57 ? '#4b5c6e' : '#6c8498', is57 ? '#38bdf8' : '#f97316', is57 ? null : 'IN'),
      roughness: 0.34, metalness: 0.36,
    });
    const tailMat = new THREE.MeshStandardMaterial({ map: createTailFinTexture(is57 ? 'su57' : 'iaf'), roughness: 0.36 });

    const fuseGeo = createSculptedFuselage([
      [-5.6, 0.02, 0.02, -0.1], [-4.5, 0.24, 0.3, -0.02], [-2.8, 0.44, 0.62, 0.08],
      [-0.4, 0.46, 0.98, 0.04], [3.3, 0.36, 0.9, 0.0],
    ], 22, false);
    const fuse = new THREE.Mesh(fuseGeo, airframeMat);
    fuse.castShadow = true;
    root.add(fuse);

    if (!is57) {
      // Su-30MKI IRST sensor ball in front of windscreen
      const irst = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), mats.darkMetal);
      irst.position.set(0.08, 0.35, -3.95);
      root.add(irst);
    }

    root.add(createCockpitInterior(mats, avionicsTex, -2.95, 0.52, true));
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.44, 16, 12), is57 ? mats.goldCanopy : mats.canopyGlass);
    canopy.scale.set(0.84, 0.78, 2.85);
    canopy.position.set(0, 0.5, -2.75);
    root.add(canopy);

    // Swept Main Wings (Blended LERX -> swept outer panel)
    const rwGeo = createLoftedWing(
      is57
        ? [
            { x: 0.65, y: 0.04, leZ: -2.0, teZ: 2.35, thick: 0.1 },
            { x: 4.55, y: -0.04, leZ: 1.05, teZ: 2.2, thick: 0.06 },
          ]
        : [
            { x: 0.65, y: 0.04, leZ: -1.8, teZ: 2.25, thick: 0.1 },
            { x: 4.95, y: -0.06, leZ: 1.35, teZ: 2.42, thick: 0.06 },
          ]
    );
    const lwGeo = mirrorGeometryX(rwGeo);
    const rw = new THREE.Mesh(rwGeo, wingMat);
    rw.castShadow = true;
    const lw = new THREE.Mesh(lwGeo, wingMat);
    lw.castShadow = true;
    root.add(rw, lw);

    if (!is57) {
      // Wingtip Sorbtsiya ECM pods
      for (const sx of [-5.0, 5.0]) {
        const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.65, 8), mats.whitePaint);
        pod.rotation.x = Math.PI / 2;
        pod.position.set(sx, -0.06, 1.85);
        root.add(pod);
      }
    }

    // Swept Canards (Su-30MKI)
    const canards = [];
    if (!is57) {
      const cRGeo = createLoftedWing([
        { x: 0.6, y: 0.14, leZ: -1.9, teZ: -1.25, thick: 0.08 },
        { x: 1.7, y: 0.16, leZ: -1.3, teZ: -1.0, thick: 0.05 },
      ]);
      const cLGeo = mirrorGeometryX(cRGeo);
      const cpR = new THREE.Group();
      cpR.add(new THREE.Mesh(cRGeo, airframeMat));
      const cpL = new THREE.Group();
      cpL.add(new THREE.Mesh(cLGeo, airframeMat));
      canards.push(cpR, cpL);
      root.add(cpR, cpL);
    }

    // Twin Engine Nacelles, Vertical Tails & Horizontal Stabilators
    const flames = [];
    const rudders = [];
    const hStabRGeo = createLoftedWing([
      { x: 0.9, y: 0.0, leZ: 2.65, teZ: 4.05, thick: 0.08 },
      { x: 2.95, y: -0.04, leZ: 3.45, teZ: 4.15, thick: 0.05 },
    ]);
    const hStabLGeo = mirrorGeometryX(hStabRGeo);
    const hStabGroup = new THREE.Group();
    hStabGroup.add(new THREE.Mesh(hStabRGeo, wingMat), new THREE.Mesh(hStabLGeo, wingMat));
    root.add(hStabGroup);

    const vFinGeo = createSweptTailFinGeo(
      is57
        ? [
            { y: 0.0, leZ: -0.45, teZ: 0.72, halfThick: 0.06 },
            { y: 1.25, leZ: 0.35, teZ: 0.92, halfThick: 0.035 },
          ]
        : [
            { y: 0.0, leZ: -0.5, teZ: 0.85, halfThick: 0.065 },
            { y: 1.78, leZ: 0.25, teZ: 0.96, halfThick: 0.04 },
          ]
    );

    for (const sx of [-0.72, 0.72]) {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.3, 4.6, 16), mats.stealthDark);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(sx, -0.08, 1.75);
      const intakeBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.42, 1.4), mats.darkInterior);
      intakeBox.position.set(sx, -0.22, -0.3);
      root.add(pod, intakeBox);

      const fm = new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.85 });
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.24, 2.0, 12), fm);
      fl.rotation.x = Math.PI / 2;
      fl.position.set(sx, -0.08, 5.1);
      flames.push({ fl, fm });
      root.add(fl);

      const finPivot = new THREE.Group();
      finPivot.position.set(sx * 1.15, 0.22, 3.05);
      finPivot.rotation.z = is57 ? -sx * 0.48 : -sx * 0.08;
      const fin = new THREE.Mesh(vFinGeo, tailMat);
      fin.castShadow = true;
      const rPivot = new THREE.Group();
      rPivot.position.set(0, 0.78, 0.86);
      const rMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.25, 0.28), is57 ? mats.skyBluePaint : mats.orangeAccent);
      rMesh.position.z = 0.12;
      rPivot.add(rMesh);
      rudders.push(rPivot);
      finPivot.add(fin, rPivot);
      root.add(finPivot);
    }

    if (!is57) {
      const sting = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, 2.25, 10), airframeMat);
      sting.rotation.x = Math.PI / 2;
      sting.position.set(0, 0.06, 4.3);
      root.add(sting);
    }

    const noseGear = createGearAssembly(mats, 0.92, true, 1, 1);
    noseGear.pivot.position.set(0, -0.34, -3.15);
    const leftGear = createGearAssembly(mats, 0.96, false, 1, 1);
    leftGear.pivot.position.set(-1.15, -0.3, 0.75);
    const rightGear = createGearAssembly(mats, 0.96, false, 1, 1);
    rightGear.pivot.position.set(1.15, -0.3, 0.75);
    root.add(noseGear.pivot, leftGear.pivot, rightGear.pivot);

    const lights = addNavAndStrobeLights(root, [-5.0, -0.04, 1.85], [5.0, -0.04, 1.85], [0, 0.22, 4.4], [0, 2.0, 3.4]);
    root.scale.set(1.78, 1.78, 1.78);

    let gearProgress = 1;
    return {
      group: root,
      canopyMesh: canopy,
      update({ dt, speedKt, pitchCmd, rollCmd, yawCmd, gearDown, timeSec }) {
        const pwr = Math.max(0.25, Math.min(1.5, (speedKt - 60) / 250));
        for (const f of flames) {
          f.fl.scale.set(1, pwr * (0.9 + Math.sin(timeSec * 42) * 0.1), 1);
          f.fl.position.z = 4.2 + pwr * 0.9;
          f.fm.color.setHex(pwr > 0.85 ? 0x60a5fa : 0xf97316);
        }
        const pRad = THREE.MathUtils.clamp((pitchCmd * Math.PI) / 180, -0.4, 0.4);
        const rRad = THREE.MathUtils.clamp((rollCmd * Math.PI) / 180, -0.45, 0.45);
        hStabGroup.rotation.x = -pRad * 0.75;
        hStabGroup.rotation.z = -rRad * 0.15;
        for (const c of canards) c.rotation.x = pRad * 0.55;
        for (const r of rudders) r.rotation.y = THREE.MathUtils.clamp(-yawCmd, -0.45, 0.45);
        gearProgress += ((gearDown ? 1 : 0) - gearProgress) * Math.min(1, 4 * dt);
        noseGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        leftGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        rightGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        const gVis = gearProgress > 0.08;
        noseGear.pivot.visible = gVis;
        leftGear.pivot.visible = gVis;
        rightGear.pivot.visible = gVis;
        const phase = timeSec % 1.4;
        lights.strobeMat.opacity = (phase < 0.06 || (phase > 0.14 && phase < 0.2)) ? 1.0 : 0.08;
        lights.beaconMat.opacity = (timeSec % 1.0) < 0.22 ? 1.0 : 0.12;
      },
    };
  }

  // =========================================================================
  // B-2 SPIRIT STEALTH BOMBER & SR-71 BLACKBIRD
  // =========================================================================
  function buildB2Bomber(mats, avionicsTex) {
    const root = new THREE.Group();
    // Signature B-2 Flying Wing with bevelled rounded airfoil leading edge & sawtooth W trailing edge
    const rightHalf = createLoftedWing([
      { x: 0.0, y: 0.34, leZ: -4.2, teZ: 3.1, thick: 0.12 },
      { x: 1.95, y: 0.14, leZ: -3.05, teZ: 1.9, thick: 0.11 },
      { x: 4.3, y: 0.04, leZ: -1.6, teZ: 3.55, thick: 0.09 },
      { x: 7.1, y: 0.0, leZ: 0.1, teZ: 1.85, thick: 0.075 },
      { x: 10.6, y: -0.05, leZ: 2.25, teZ: 3.7, thick: 0.05 },
    ]);
    const leftHalf = mirrorGeometryX(rightHalf);
    const rw = new THREE.Mesh(rightHalf, mats.obsidian);
    rw.castShadow = true;
    const lw = new THREE.Mesh(leftHalf, mats.obsidian);
    lw.castShadow = true;
    root.add(rw, lw);

    // Blended over-wing stealth S-duct intake nacelles flanking center spine
    for (const sx of [-1.85, 1.85]) {
      const intakePts = [
        [-1.4, 0.02, 0.02, 0],
        [-0.95, 0.22, 0.56, 0.04],
        [0.45, 0.24, 0.58, 0.04],
        [1.45, 0.03, 0.36, 0.0],
      ];
      const intake = new THREE.Mesh(createSculptedFuselage(intakePts, 14, false), mats.stealthDark);
      intake.position.set(sx, 0.26, -0.5);
      intake.rotation.y = sx > 0 ? -0.38 : 0.38;
      root.add(intake);
    }

    root.add(createCockpitInterior(mats, avionicsTex, -2.3, 0.82, true));
    const glass = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 0.62), mats.goldCanopy);
    glass.position.set(0, 0.44, -2.62);
    glass.rotation.x = 0.28;
    root.add(glass);

    const leftElev = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.07, 0.45), mats.stealthDark);
    leftElev.position.set(-8.6, 0.0, 2.7);
    leftElev.rotation.y = 0.48;
    const rightElev = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.07, 0.45), mats.stealthDark);
    rightElev.position.set(8.6, 0.0, 2.7);
    rightElev.rotation.y = -0.48;
    root.add(leftElev, rightElev);

    const noseGear = createGearAssembly(mats, 1.0, true, 2, 1);
    noseGear.pivot.position.set(0, -0.4, -2.5);
    const leftGear = createGearAssembly(mats, 1.1, false, 2, 2);
    leftGear.pivot.position.set(-3.1, -0.32, 0.55);
    const rightGear = createGearAssembly(mats, 1.1, false, 2, 2);
    rightGear.pivot.position.set(3.1, -0.32, 0.55);
    root.add(noseGear.pivot, leftGear.pivot, rightGear.pivot);

    const lights = addNavAndStrobeLights(root, [-10.6, -0.02, 2.9], [10.6, -0.02, 2.9], [0, 0.15, 3.1], [0, 0.92, -1.0]);
    root.scale.set(1.62, 1.62, 1.62);
    let gearProgress = 1;
    return {
      group: root,
      canopyMesh: glass,
      update({ dt, pitchCmd, rollCmd, gearDown, timeSec }) {
        const pRad = THREE.MathUtils.clamp((pitchCmd * Math.PI) / 180, -0.35, 0.35);
        const rRad = THREE.MathUtils.clamp((rollCmd * Math.PI) / 180, -0.4, 0.4);
        leftElev.rotation.x = -pRad * 0.6 - rRad * 0.6;
        rightElev.rotation.x = -pRad * 0.6 + rRad * 0.6;
        gearProgress += ((gearDown ? 1 : 0) - gearProgress) * Math.min(1, 3.5 * dt);
        noseGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        leftGear.pivot.rotation.z = -(1 - gearProgress) * 1.45;
        rightGear.pivot.rotation.z = (1 - gearProgress) * 1.45;
        const gVis = gearProgress > 0.08;
        noseGear.pivot.visible = gVis;
        leftGear.pivot.visible = gVis;
        rightGear.pivot.visible = gVis;
        const phase = timeSec % 1.4;
        lights.strobeMat.opacity = (phase < 0.06 || (phase > 0.14 && phase < 0.2)) ? 1.0 : 0.08;
        lights.beaconMat.opacity = (timeSec % 1.0) < 0.22 ? 1.0 : 0.12;
      },
    };
  }

  function buildSR71(mats, avionicsTex) {
    const root = new THREE.Group();
    // Ultra-long flared chine needle fuselage
    const fuseGeo = createSculptedFuselage([
      [-8.0, 0.02, 0.02, -0.04], [-6.2, 0.22, 0.48, 0.02], [-3.6, 0.38, 0.92, 0.04],
      [-0.2, 0.44, 1.15, 0.02], [4.8, 0.4, 0.98, 0.0], [6.6, 0.18, 0.42, 0.02],
    ], 22, false);
    const fuse = new THREE.Mesh(fuseGeo, mats.obsidian);
    fuse.castShadow = true;
    root.add(fuse);

    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 10.2), mats.crimsonPaint);
    stripe.position.set(0, 0.42, 0.2);
    root.add(stripe);

    root.add(createCockpitInterior(mats, avionicsTex, -4.1, 0.46, true));
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 10), mats.canopyGlass);
    canopy.scale.set(0.75, 0.65, 2.9);
    canopy.position.set(0, 0.46, -3.9);
    root.add(canopy);

    // Swept double-delta wings seamlessly spanning nacelle to tip
    const rwGeo = createLoftedWing([
      { x: 0.72, y: 0.0, leZ: -2.2, teZ: 5.5, thick: 0.08 },
      { x: 2.35, y: 0.0, leZ: 0.1, teZ: 5.5, thick: 0.075 },
      { x: 4.5, y: 0.0, leZ: 3.15, teZ: 5.4, thick: 0.05 },
    ]);
    const lwGeo = mirrorGeometryX(rwGeo);
    root.add(new THREE.Mesh(rwGeo, mats.obsidian), new THREE.Mesh(lwGeo, mats.obsidian));

    const flames = [];
    const rudders = [];
    const usafFinMat = new THREE.MeshStandardMaterial({ map: createTailFinTexture('usaf'), roughness: 0.44 });
    const vFinGeo = createSweptTailFinGeo([
      { y: 0.0, leZ: -0.9, teZ: 1.05, halfThick: 0.06 },
      { y: 1.85, leZ: 0.3, teZ: 1.25, halfThick: 0.035 },
    ]);
    for (const sx of [-2.35, 2.35]) {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.48, 6.4, 18), mats.obsidian);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(sx, 0.02, 2.25);
      pod.castShadow = true;
      const lip = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.045, 8, 18), mats.chrome);
      lip.position.set(sx, 0.02, -0.95);
      const shockCone = new THREE.Mesh(new THREE.ConeGeometry(0.3, 1.45, 16), mats.chrome);
      shockCone.rotation.x = -Math.PI / 2;
      shockCone.position.set(sx, 0.02, -1.25);
      root.add(pod, lip, shockCone);

      const finPivot = new THREE.Group();
      finPivot.position.set(sx, 0.42, 3.85);
      finPivot.rotation.z = sx * 0.13; // Signature inward cant!
      const fin = new THREE.Mesh(vFinGeo, usafFinMat);
      fin.castShadow = true;
      const rPivot = new THREE.Group();
      rPivot.position.set(0, 0.85, 1.15);
      const rMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.35, 0.32), mats.crimsonPaint);
      rMesh.position.z = 0.15;
      rPivot.add(rMesh);
      rudders.push(rPivot);
      finPivot.add(fin, rPivot);
      root.add(finPivot);

      const fm = new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.85 });
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.36, 3.2, 14), fm);
      fl.rotation.x = Math.PI / 2;
      fl.position.set(sx, 0.02, 7.0);
      flames.push({ fl, fm });
      root.add(fl);
    }

    const noseGear = createGearAssembly(mats, 0.9, true, 2, 1);
    noseGear.pivot.position.set(0, -0.35, -4.4);
    const leftGear = createGearAssembly(mats, 0.96, false, 2, 2);
    leftGear.pivot.position.set(-1.35, -0.3, 1.2);
    const rightGear = createGearAssembly(mats, 0.96, false, 2, 2);
    rightGear.pivot.position.set(1.35, -0.3, 1.2);
    root.add(noseGear.pivot, leftGear.pivot, rightGear.pivot);

    const lights = addNavAndStrobeLights(root, [-4.55, 0.02, 4.9], [4.55, 0.02, 4.9], [0, 0.25, 6.4], [0, 0.65, 1.5]);
    root.scale.set(1.66, 1.66, 1.66);
    let gearProgress = 1;
    return {
      group: root,
      canopyMesh: canopy,
      update({ dt, speedKt, yawCmd, gearDown, timeSec }) {
        const pwr = Math.max(0.3, Math.min(1.6, (speedKt - 70) / 320));
        for (const f of flames) {
          f.fl.scale.set(1, pwr * (0.9 + Math.sin(timeSec * 48) * 0.1), 1);
          f.fl.position.z = 5.6 + pwr * 1.4;
          f.fm.color.setHex(pwr > 0.95 ? 0x818cf8 : 0xf97316);
        }
        for (const r of rudders) r.rotation.y = THREE.MathUtils.clamp(-yawCmd, -0.45, 0.45);
        gearProgress += ((gearDown ? 1 : 0) - gearProgress) * Math.min(1, 4 * dt);
        noseGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        leftGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        rightGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        const gVis = gearProgress > 0.08;
        noseGear.pivot.visible = gVis;
        leftGear.pivot.visible = gVis;
        rightGear.pivot.visible = gVis;
        const phase = timeSec % 1.4;
        lights.strobeMat.opacity = (phase < 0.06 || (phase > 0.14 && phase < 0.2)) ? 1.0 : 0.08;
        lights.beaconMat.opacity = (timeSec % 1.0) < 0.22 ? 1.0 : 0.12;
      },
    };
  }

  // =========================================================================
  // SKYHAWK 182 (High Wing + Struts + Spats), CITATION BIZJET (T-Tail), F-16 & F-22
  // =========================================================================
  function buildSkyhawk(mats, avionicsTex) {
    const root = new THREE.Group();
    const liveryTex = createDualSideSmallPlaneTex('#f8fafc', '#dc2626', 'N182SG', 2);
    const fuseMat = new THREE.MeshStandardMaterial({ map: liveryTex, roughness: 0.26 });
    const wingMat = new THREE.MeshStandardMaterial({ map: createWingPanelTexture('#f8fafc', '#dc2626', null), roughness: 0.26 });
    const tailMat = new THREE.MeshStandardMaterial({ map: createTailFinTexture('skyhawk'), roughness: 0.26 });

    const fuseGeo = createSculptedFuselage([
      [-3.3, 0.18, 0.18, -0.04], [-2.95, 0.38, 0.42, -0.02], [-2.15, 0.46, 0.54, 0.0],
      [-1.1, 0.54, 0.58, 0.04], [0.0, 0.56, 0.58, 0.08], [1.3, 0.44, 0.46, 0.06],
      [2.85, 0.24, 0.22, 0.06], [3.75, 0.1, 0.08, 0.08],
    ], 24, true);
    root.add(new THREE.Mesh(fuseGeo, fuseMat));

    root.add(createCockpitInterior(mats, avionicsTex, -0.82, 0.78, false));
    const cabinGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.51, 0.42, 0.58, 16, 1, false, Math.PI * 0.65, Math.PI * 0.7),
      mats.windscreenDark
    );
    cabinGlass.rotation.x = Math.PI / 2;
    cabinGlass.position.set(0, 0.02, -1.62);
    root.add(cabinGlass);

    // High Wing + Authentic Wing-to-Fuselage Diagonal Struts + Flap/Aileron
    const rwGeo = createLoftedWing([
      { x: 0.0, y: 0.0, leZ: -0.78, teZ: 0.72, thick: 0.14 },
      { x: 2.2, y: 0.06, leZ: -0.78, teZ: 0.68, thick: 0.13 },
      { x: 4.55, y: 0.14, leZ: -0.66, teZ: 0.48, thick: 0.1 },
    ]);
    const lwGeo = mirrorGeometryX(rwGeo);
    const rwGroup = new THREE.Group();
    rwGroup.position.set(0.28, 0.64, 0);
    rwGroup.add(new THREE.Mesh(rwGeo, wingMat));
    const lwGroup = new THREE.Group();
    lwGroup.position.set(-0.28, 0.64, 0);
    lwGroup.add(new THREE.Mesh(lwGeo, wingMat));

    // Wingtip red fairings + Properly attached diagonal Cessna wing struts
    for (const side of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 1.15), mats.crimsonPaint);
      cap.position.set(side * 4.58, 0.14, -0.09);
      (side > 0 ? rwGroup : lwGroup).add(cap);

      // Runs from lower cabin sill (side*0.48, -0.32) UP-OUTWARD to wing underside (side*2.25, +0.64)
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.01, 8), mats.whitePaint);
      strut.position.set(side * 1.365, 0.16, -0.05);
      strut.rotation.z = -side * 1.074;
      root.add(strut);
    }

    const rightFlapPivot = new THREE.Group();
    rightFlapPivot.position.set(1.25, 0.02, 0.7);
    rightFlapPivot.add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.05, 0.3), mats.whitePaint));
    const rightAileronPivot = new THREE.Group();
    rightAileronPivot.position.set(3.35, 0.08, 0.58);
    rightAileronPivot.rotation.y = -0.1;
    rightAileronPivot.add(new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.045, 0.24), mats.crimsonPaint));
    rwGroup.add(rightFlapPivot, rightAileronPivot);

    const leftFlapPivot = new THREE.Group();
    leftFlapPivot.position.set(-1.25, 0.02, 0.7);
    leftFlapPivot.add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.05, 0.3), mats.whitePaint));
    const leftAileronPivot = new THREE.Group();
    leftAileronPivot.position.set(-3.35, 0.08, 0.58);
    leftAileronPivot.rotation.y = 0.1;
    leftAileronPivot.add(new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.045, 0.24), mats.crimsonPaint));
    lwGroup.add(leftFlapPivot, leftAileronPivot);
    root.add(rwGroup, lwGroup);

    // Swept Tail Fin + Tapered Horizontal Stabilizer
    const vFin = new THREE.Mesh(createSweptTailFinGeo([
      { y: 0.0, leZ: -0.45, teZ: 0.65, halfThick: 0.06 },
      { y: 1.28, leZ: 0.15, teZ: 0.78, halfThick: 0.035 },
    ]), tailMat);
    vFin.position.set(0, 0.18, 2.95);
    const rudderPivot = new THREE.Group();
    rudderPivot.position.set(0, 0.78, 3.68);
    rudderPivot.add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.15, 0.32), mats.whitePaint));

    const hRGeo = createLoftedWing([
      { x: 0.0, y: 0.0, leZ: 0.0, teZ: 0.72, thick: 0.09 },
      { x: 1.65, y: 0.02, leZ: 0.18, teZ: 0.65, thick: 0.065 },
    ]);
    const hLGeo = mirrorGeometryX(hRGeo);
    const hR = new THREE.Mesh(hRGeo, mats.whitePaint);
    hR.position.set(0.15, 0.16, 3.0);
    const hL = new THREE.Mesh(hLGeo, mats.whitePaint);
    hL.position.set(-0.15, 0.16, 3.0);
    const elevatorPivot = new THREE.Group();
    elevatorPivot.position.set(0, 0.18, 3.68);
    elevatorPivot.add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.055, 0.26), mats.crimsonPaint));
    root.add(vFin, rudderPivot, hR, hL, elevatorPivot);

    // Nose Propeller + Twin Lycoming Cooling Air Inlets
    for (const sx of [-0.18, 0.18]) {
      const inlet = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.18), mats.darkInterior);
      inlet.position.set(sx, -0.02, -3.2);
      root.add(inlet);
    }
    const propGroup = new THREE.Group();
    propGroup.position.set(0, -0.02, -3.45);
    const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.48, 16), mats.chrome);
    spinner.rotation.x = -Math.PI / 2;
    spinner.position.z = -0.18;
    propGroup.add(spinner);
    for (let i = 0; i < 3; i++) {
      const bp = new THREE.Group();
      bp.rotation.z = (i * Math.PI * 2) / 3;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.13, 1.0, 0.025), mats.darkMetal);
      blade.position.y = 0.52;
      bp.add(blade);
      propGroup.add(bp);
    }
    const blurMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
    propGroup.add(new THREE.Mesh(new THREE.RingGeometry(0.24, 1.04, 28), blurMat));
    root.add(propGroup);

    const noseGear = createGearAssembly(mats, 0.92, true, 1, 1);
    noseGear.pivot.position.set(0, -0.22, -2.25);
    const leftGear = createGearAssembly(mats, 0.98, false, 1, 1);
    leftGear.pivot.position.set(-0.92, -0.2, 0.2);
    const rightGear = createGearAssembly(mats, 0.98, false, 1, 1);
    rightGear.pivot.position.set(0.92, -0.2, 0.2);
    // Streamlined wheel pants / spats
    for (const gr of [noseGear, leftGear, rightGear]) {
      const pant = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mats.crimsonPaint);
      pant.scale.set(0.65, 0.72, 1.55);
      gr.wheelGroup.add(pant);
    }
    root.add(noseGear.pivot, leftGear.pivot, rightGear.pivot);

    const lights = addNavAndStrobeLights(root, [-4.9, 0.78, -0.1], [4.9, 0.78, -0.1], [0, 0.2, 3.8], [0, 1.48, 3.4]);
    root.scale.set(1.75, 1.75, 1.75);
    let gearProgress = 1;
    let flapProgress = 0;
    return {
      group: root,
      canopyMesh: cabinGlass,
      update({ dt, speedKt, pitchCmd, rollCmd, yawCmd, flapsDown, gearDown, timeSec }) {
        propGroup.rotation.z += dt * (18 + speedKt * 0.34);
        blurMat.opacity = Math.max(0.06, Math.min(0.32, (speedKt - 20) / 280));
        const aileronAngle = THREE.MathUtils.clamp((rollCmd * Math.PI) / 180, -0.45, 0.45) * 0.7;
        leftAileronPivot.rotation.x = -aileronAngle;
        rightAileronPivot.rotation.x = aileronAngle;
        elevatorPivot.rotation.x = -THREE.MathUtils.clamp((pitchCmd * Math.PI) / 180, -0.4, 0.4) * 0.85;
        rudderPivot.rotation.y = THREE.MathUtils.clamp(-yawCmd, -0.45, 0.45);
        flapProgress += ((flapsDown ? 1 : 0) - flapProgress) * Math.min(1, 5 * dt);
        leftFlapPivot.rotation.x = flapProgress * 0.58;
        rightFlapPivot.rotation.x = flapProgress * 0.58;
        gearProgress += ((gearDown ? 1 : 0) - gearProgress) * Math.min(1, 3.5 * dt);
        noseGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        leftGear.pivot.rotation.z = -(1 - gearProgress) * 1.3;
        rightGear.pivot.rotation.z = (1 - gearProgress) * 1.3;
        const gVis = gearProgress > 0.08;
        noseGear.pivot.visible = gVis;
        leftGear.pivot.visible = gVis;
        rightGear.pivot.visible = gVis;
        const phase = timeSec % 1.4;
        lights.strobeMat.opacity = (phase < 0.06 || (phase > 0.14 && phase < 0.2)) ? 1.0 : 0.08;
        lights.beaconMat.opacity = (timeSec % 1.0) < 0.22 ? 1.0 : 0.12;
      },
    };
  }

  function buildTwinJet(mats, avionicsTex) {
    const root = new THREE.Group();
    const cabinMat = new THREE.MeshStandardMaterial({
      map: createDualSideSmallPlaneTex('#f8fafc', '#0f2b5c', 'N550CT', 7),
      roughness: 0.24,
    });
    const wingMat = new THREE.MeshStandardMaterial({ map: createWingPanelTexture('#eef2f6', '#0f2b5c', null), roughness: 0.26 });
    const tailMat = new THREE.MeshStandardMaterial({ map: createTailFinTexture('citation'), roughness: 0.26 });

    const fuseGeo = createSculptedFuselage([
      [-5.2, 0.03, 0.03, -0.14], [-4.3, 0.3, 0.3, -0.06], [-3.1, 0.56, 0.54, 0.0],
      [-1.7, 0.62, 0.6, 0.02], [2.1, 0.6, 0.58, 0.02], [3.8, 0.36, 0.34, 0.06], [4.9, 0.1, 0.08, 0.14],
    ], 26, true);
    const fuse = new THREE.Mesh(fuseGeo, cabinMat);
    fuse.castShadow = true;
    root.add(fuse);

    // Interior cockpit deck (flush windscreen painted directly onto nose livery)
    root.add(createCockpitInterior(mats, avionicsTex, -3.55, 0.72, false));

    const rwGeo = createLoftedWing([
      { x: 0.0, y: 0.0, leZ: -0.95, teZ: 1.3, thick: 0.13 },
      { x: 4.85, y: 0.34, leZ: 1.05, teZ: 1.9, thick: 0.085 },
      { x: 5.08, y: 0.92, leZ: 1.38, teZ: 1.92, thick: 0.06 },
    ]);
    const lwGeo = mirrorGeometryX(rwGeo);
    const rw = new THREE.Mesh(rwGeo, wingMat);
    rw.position.set(0.38, -0.26, 0);
    rw.castShadow = true;
    const lw = new THREE.Mesh(lwGeo, wingMat);
    lw.position.set(-0.38, -0.26, 0);
    lw.castShadow = true;
    root.add(rw, lw);

    // Rear fuselage-mounted turbofan nacelles + horizontal pylons
    const fans = [];
    for (const sx of [-1.02, 1.02]) {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.1, 1.35), wingMat);
      pylon.position.set(sx * 0.72, 0.25, 2.35);
      const nac = createTurbofanNacelle(mats, mats.whitePaint, 0.34, 1.85);
      nac.group.position.set(sx, 0.28, 2.25);
      fans.push(nac.fanGroup);
      root.add(pylon, nac.group);
    }

    // Sleek Swept T-Tail Fin + Swept High Horizontal Stabilizer
    const vFin = new THREE.Mesh(createSweptTailFinGeo([
      { y: 0.0, leZ: -0.45, teZ: 1.05, halfThick: 0.09 },
      { y: 1.92, leZ: 0.72, teZ: 1.68, halfThick: 0.05 },
    ]), tailMat);
    vFin.position.set(0, 0.35, 3.25);
    vFin.castShadow = true;

    const rudderPivot = new THREE.Group();
    rudderPivot.position.set(0, 1.35, 4.75);
    rudderPivot.rotation.x = -0.34;
    const rud = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.65, 0.34), mats.whitePaint);
    rud.position.z = 0.15;
    rudderPivot.add(rud);

    const hStabRGeo = createLoftedWing([
      { x: 0.0, y: 0.0, leZ: 0.0, teZ: 0.85, thick: 0.09 },
      { x: 2.15, y: 0.06, leZ: 0.65, teZ: 1.1, thick: 0.06 },
    ]);
    const hStabLGeo = mirrorGeometryX(hStabRGeo);
    const hStabR = new THREE.Mesh(hStabRGeo, wingMat);
    hStabR.position.set(0.05, 2.24, 3.92);
    const hStabL = new THREE.Mesh(hStabLGeo, wingMat);
    hStabL.position.set(-0.05, 2.24, 3.92);
    const elevatorPivot = new THREE.Group();
    elevatorPivot.position.set(0, 2.28, 4.82);
    elevatorPivot.add(new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.055, 0.26), mats.goldAccent));
    root.add(vFin, rudderPivot, hStabR, hStabL, elevatorPivot);

    const noseGear = createGearAssembly(mats, 0.86, true, 1, 1);
    noseGear.pivot.position.set(0, -0.4, -3.55);
    const leftGear = createGearAssembly(mats, 0.94, false, 1, 1);
    leftGear.pivot.position.set(-1.12, -0.32, 0.3);
    const rightGear = createGearAssembly(mats, 0.94, false, 1, 1);
    rightGear.pivot.position.set(1.12, -0.32, 0.3);
    root.add(noseGear.pivot, leftGear.pivot, rightGear.pivot);

    const lights = addNavAndStrobeLights(root, [-5.45, 0.68, 1.45], [5.45, 0.68, 1.45], [0, 2.25, 5.0], [0, 2.34, 4.4]);
    root.scale.set(1.68, 1.68, 1.68);
    let gearProgress = 1;
    return {
      group: root,
      canopyMesh: null,
      update({ dt, speedKt, pitchCmd, yawCmd, gearDown, timeSec }) {
        for (const f of fans) f.rotation.z += dt * (25 + speedKt * 0.4);
        elevatorPivot.rotation.x = -THREE.MathUtils.clamp((pitchCmd * Math.PI) / 180, -0.4, 0.4) * 0.85;
        rudderPivot.rotation.y = THREE.MathUtils.clamp(-yawCmd, -0.45, 0.45);
        gearProgress += ((gearDown ? 1 : 0) - gearProgress) * Math.min(1, 3.5 * dt);
        noseGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        leftGear.pivot.rotation.z = -(1 - gearProgress) * 1.45;
        rightGear.pivot.rotation.z = (1 - gearProgress) * 1.45;
        const gVis = gearProgress > 0.08;
        noseGear.pivot.visible = gVis;
        leftGear.pivot.visible = gVis;
        rightGear.pivot.visible = gVis;
        const phase = timeSec % 1.4;
        lights.strobeMat.opacity = (phase < 0.06 || (phase > 0.14 && phase < 0.2)) ? 1.0 : 0.08;
        lights.beaconMat.opacity = (timeSec % 1.0) < 0.22 ? 1.0 : 0.12;
      },
    };
  }

  function buildFalcon(mats, avionicsTex) {
    const root = new THREE.Group();
    const wingMat = new THREE.MeshStandardMaterial({ map: createWingPanelTexture('#6b7785', '#eab308', 'US'), roughness: 0.36 });
    const tailMat = new THREE.MeshStandardMaterial({ map: createTailFinTexture('usaf'), roughness: 0.36 });

    const fuseGeo = createSculptedFuselage([
      [-5.1, 0.02, 0.02, -0.06], [-4.3, 0.2, 0.22, -0.02], [-2.9, 0.42, 0.48, 0.04],
      [-0.6, 0.48, 0.62, 0.04], [2.6, 0.44, 0.56, 0.02], [4.0, 0.34, 0.42, 0.0],
    ], 22, false);
    const fuse = new THREE.Mesh(fuseGeo, mats.tacticalGray);
    fuse.castShadow = true;
    root.add(fuse);

    // Underslung F-16 smiling chin intake
    const chinIntake = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 2.4, 14), mats.stealthDark);
    chinIntake.rotation.x = Math.PI / 2;
    chinIntake.scale.set(1.1, 0.7, 1);
    chinIntake.position.set(0, -0.44, -1.55);
    const intakeMouth = new THREE.Mesh(new THREE.CircleGeometry(0.28, 12), mats.darkInterior);
    intakeMouth.rotation.y = Math.PI;
    intakeMouth.scale.set(1.15, 0.65, 1);
    intakeMouth.position.set(0, -0.44, -2.76);
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 4.4), mats.crimsonPaint);
    spine.position.set(0, 0.42, 0.75);
    root.add(chinIntake, intakeMouth, spine);

    root.add(createCockpitInterior(mats, avionicsTex, -2.4, 0.48, true));
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), mats.goldCanopy);
    canopy.scale.set(0.84, 0.78, 2.55);
    canopy.position.set(0, 0.46, -2.35);
    root.add(canopy);

    // Blended LERX Strake + Cropped Delta F-16 Wing + Wingtip AIM-9 Sidewinders
    const rwGeo = createLoftedWing([
      { x: 0.45, y: 0.02, leZ: -1.8, teZ: 1.95, thick: 0.1 },
      { x: 4.15, y: -0.02, leZ: 0.85, teZ: 1.9, thick: 0.06 },
    ]);
    const lwGeo = mirrorGeometryX(rwGeo);
    const rw = new THREE.Mesh(rwGeo, wingMat);
    rw.castShadow = true;
    const lw = new THREE.Mesh(lwGeo, wingMat);
    lw.castShadow = true;
    root.add(rw, lw);

    for (const sx of [-1, 1]) {
      const msl = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.35, 8), mats.whitePaint);
      msl.rotation.x = Math.PI / 2;
      msl.position.set(sx * 4.2, -0.02, 1.35);
      const tipNose = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.26, 8), mats.darkMetal);
      tipNose.rotation.x = -Math.PI / 2;
      tipNose.position.set(sx * 4.2, -0.02, 0.05);
      root.add(msl, tipNose);
    }

    // Swept F-16 Vertical Fin + Swept Horizontal Stabilators
    const vFin = new THREE.Mesh(createSweptTailFinGeo([
      { y: 0.0, leZ: -0.75, teZ: 1.15, halfThick: 0.07 },
      { y: 1.88, leZ: 0.55, teZ: 1.48, halfThick: 0.04 },
    ]), tailMat);
    vFin.position.set(0, 0.35, 2.7);
    vFin.castShadow = true;
    const rudderPivot = new THREE.Group();
    rudderPivot.position.set(0, 1.3, 4.0);
    rudderPivot.rotation.x = -0.28;
    const rud = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.5, 0.32), mats.goldAccent);
    rud.position.z = 0.14;
    rudderPivot.add(rud);

    const hStabRGeo = createLoftedWing([
      { x: 0.42, y: 0.0, leZ: 0.0, teZ: 1.05, thick: 0.08 },
      { x: 2.25, y: -0.05, leZ: 0.65, teZ: 1.25, thick: 0.05 },
    ]);
    const hStabLGeo = mirrorGeometryX(hStabRGeo);
    const stabPivot = new THREE.Group();
    stabPivot.position.set(0, 0.0, 2.95);
    stabPivot.add(new THREE.Mesh(hStabRGeo, wingMat), new THREE.Mesh(hStabLGeo, wingMat));

    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.26, 0.65, 16), mats.darkMetal);
    nozzle.rotation.x = Math.PI / 2;
    nozzle.position.set(0, 0, 4.2);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85 });
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.26, 2.2, 14), flameMat);
    flame.rotation.x = Math.PI / 2;
    flame.position.set(0, 0, 5.4);
    root.add(vFin, rudderPivot, stabPivot, nozzle, flame);

    const noseGear = createGearAssembly(mats, 0.85, true, 1, 1);
    noseGear.pivot.position.set(0, -0.45, -2.55);
    const leftGear = createGearAssembly(mats, 0.92, false, 1, 1);
    leftGear.pivot.position.set(-0.95, -0.35, 0.65);
    const rightGear = createGearAssembly(mats, 0.92, false, 1, 1);
    rightGear.pivot.position.set(0.95, -0.35, 0.65);
    root.add(noseGear.pivot, leftGear.pivot, rightGear.pivot);

    const lights = addNavAndStrobeLights(root, [-4.22, -0.02, 1.35], [4.22, -0.02, 1.35], [0, 0.25, 4.2], [0, 2.26, 3.6]);
    root.scale.set(1.78, 1.78, 1.78);
    let gearProgress = 1;
    return {
      group: root,
      canopyMesh: canopy,
      update({ dt, speedKt, pitchCmd, yawCmd, gearDown, timeSec }) {
        const power = Math.max(0.25, Math.min(1.5, (speedKt - 50) / 240));
        flame.scale.set(1, power * (0.9 + Math.sin(timeSec * 42) * 0.1), 1);
        flame.position.z = 4.55 + power * 0.95;
        flameMat.color.setHex(power > 0.9 ? 0x60a5fa : 0xf97316);
        stabPivot.rotation.x = -THREE.MathUtils.clamp((pitchCmd * Math.PI) / 180, -0.4, 0.4) * 0.75;
        rudderPivot.rotation.y = THREE.MathUtils.clamp(-yawCmd, -0.45, 0.45);
        gearProgress += ((gearDown ? 1 : 0) - gearProgress) * Math.min(1, 4 * dt);
        noseGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        leftGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        rightGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        const gVis = gearProgress > 0.08;
        noseGear.pivot.visible = gVis;
        leftGear.pivot.visible = gVis;
        rightGear.pivot.visible = gVis;
        const phase = timeSec % 1.4;
        lights.strobeMat.opacity = (phase < 0.06 || (phase > 0.14 && phase < 0.2)) ? 1.0 : 0.08;
        lights.beaconMat.opacity = (timeSec % 1.0) < 0.22 ? 1.0 : 0.12;
      },
    };
  }

  function buildInterceptor(mats, avionicsTex) {
    const root = new THREE.Group();
    const tailMat = new THREE.MeshStandardMaterial({ map: createTailFinTexture('usaf'), roughness: 0.38 });
    const wingMat = new THREE.MeshStandardMaterial({ map: createWingPanelTexture('#475569', '#38bdf8', null), roughness: 0.38 });

    const fuseGeo = createSculptedFuselage([
      [-5.1, 0.03, 0.03, -0.06], [-3.9, 0.24, 0.38, 0.0], [-2.2, 0.44, 0.68, 0.05],
      [0.4, 0.48, 0.92, 0.04], [3.0, 0.4, 0.84, 0.02], [4.0, 0.3, 0.68, 0.0],
    ], 18, false);
    const fuse = new THREE.Mesh(fuseGeo, mats.stealthSlate);
    fuse.castShadow = true;
    root.add(fuse);

    // Side Caret Intakes
    for (const sx of [-0.72, 0.72]) {
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.36, 1.9), mats.stealthDark);
      intake.position.set(sx, 0.0, -0.8);
      intake.rotation.z = sx > 0 ? -0.25 : 0.25;
      root.add(intake);
    }

    root.add(createCockpitInterior(mats, avionicsTex, -2.55, 0.52, true));
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.44, 16, 12), mats.goldCanopy);
    canopy.scale.set(0.86, 0.76, 2.45);
    canopy.position.set(0, 0.46, -2.35);
    root.add(canopy);

    // Signature F-22 Diamond Trapezoidal Wings + Parallel Swept Horizontal Stabilators
    const rwGeo = createLoftedWing([
      { x: 0.72, y: 0.04, leZ: -0.95, teZ: 2.35, thick: 0.095 },
      { x: 4.55, y: -0.04, leZ: 1.45, teZ: 2.15, thick: 0.055 },
    ]);
    const lwGeo = mirrorGeometryX(rwGeo);
    const rw = new THREE.Mesh(rwGeo, wingMat);
    rw.castShadow = true;
    const lw = new THREE.Mesh(lwGeo, wingMat);
    lw.castShadow = true;
    root.add(rw, lw);

    const hStabRGeo = createLoftedWing([
      { x: 0.65, y: 0.0, leZ: 2.45, teZ: 3.75, thick: 0.08 },
      { x: 2.65, y: -0.02, leZ: 3.35, teZ: 3.92, thick: 0.05 },
    ]);
    const hStabLGeo = mirrorGeometryX(hStabRGeo);
    const hStabGroup = new THREE.Group();
    hStabGroup.add(new THREE.Mesh(hStabRGeo, wingMat), new THREE.Mesh(hStabLGeo, wingMat));
    root.add(hStabGroup);

    const vFinGeo = createSweptTailFinGeo([
      { y: 0.0, leZ: -0.55, teZ: 0.72, halfThick: 0.065 },
      { y: 1.52, leZ: 0.35, teZ: 1.0, halfThick: 0.038 },
    ]);
    const rudders = [];
    for (const sx of [-1, 1]) {
      const finPivot = new THREE.Group();
      finPivot.position.set(sx * 0.74, 0.25, 2.95);
      finPivot.rotation.z = -sx * 0.44;
      const fin = new THREE.Mesh(vFinGeo, tailMat);
      fin.castShadow = true;
      const rPivot = new THREE.Group();
      rPivot.position.set(0, 0.76, 0.85);
      rPivot.add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.25, 0.28), mats.orangeAccent));
      rudders.push(rPivot);
      finPivot.add(fin, rPivot);
      root.add(finPivot);
    }

    // Rectangular Thrust-Vectoring 2D Stealth Nozzles + Plumes
    const flames = [];
    for (const sx of [-0.4, 0.4]) {
      const noz = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.28, 0.75), mats.darkMetal);
      noz.position.set(sx, 0.02, 4.15);
      const fm = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 });
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.85, 12), fm);
      fl.rotation.x = Math.PI / 2;
      fl.position.set(sx, 0.02, 5.2);
      flames.push({ fl, fm });
      root.add(noz, fl);
    }

    const noseGear = createGearAssembly(mats, 0.85, true, 1, 1);
    noseGear.pivot.position.set(0, -0.35, -2.65);
    const leftGear = createGearAssembly(mats, 0.9, false, 1, 1);
    leftGear.pivot.position.set(-1.1, -0.3, 0.8);
    const rightGear = createGearAssembly(mats, 0.9, false, 1, 1);
    rightGear.pivot.position.set(1.1, -0.3, 0.8);
    root.add(noseGear.pivot, leftGear.pivot, rightGear.pivot);

    const lights = addNavAndStrobeLights(root, [-4.58, -0.02, 1.8], [4.58, -0.02, 1.8], [0, 0.25, 4.15], [0, 0.65, 1.5]);
    root.scale.set(1.78, 1.78, 1.78);
    let gearProgress = 1;
    return {
      group: root,
      canopyMesh: canopy,
      update({ dt, speedKt, pitchCmd, yawCmd, gearDown, timeSec }) {
        const power = Math.max(0.2, Math.min(1.4, (speedKt - 60) / 260));
        for (const f of flames) {
          f.fl.scale.set(1, power * (0.92 + Math.sin(timeSec * 38) * 0.08), 1);
          f.fl.position.z = 4.45 + 0.85 * power;
          f.fm.color.setHex(power > 0.85 ? 0x60a5fa : 0xf97316);
        }
        hStabGroup.rotation.x = -THREE.MathUtils.clamp((pitchCmd * Math.PI) / 180, -0.4, 0.4) * 0.65;
        for (const r of rudders) r.rotation.y = THREE.MathUtils.clamp(-yawCmd, -0.45, 0.45);
        gearProgress += ((gearDown ? 1 : 0) - gearProgress) * Math.min(1, 4 * dt);
        noseGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        leftGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        rightGear.pivot.rotation.x = (1 - gearProgress) * 1.45;
        const gVis = gearProgress > 0.08;
        noseGear.pivot.visible = gVis;
        leftGear.pivot.visible = gVis;
        rightGear.pivot.visible = gVis;
        const phase = timeSec % 1.4;
        lights.strobeMat.opacity = (phase < 0.06 || (phase > 0.14 && phase < 0.2)) ? 1.0 : 0.08;
        lights.beaconMat.opacity = (timeSec % 1.0) < 0.22 ? 1.0 : 0.12;
      },
    };
  }

  function createAircraftRig(id) {
    const mats = createSharedMaterials();
    const avionicsTex = createAvionicsTex();
    const meta = CATALOG.find((c) => c.id === id) || CATALOG[0];
    let rig;
    if (AIRLINE_THEMES[meta.id]) rig = buildCommercialAirliner(meta.id, mats, avionicsTex);
    else if (meta.id === 'rafale') rig = buildRafale(mats, avionicsTex);
    else if (meta.id === 'su30' || meta.id === 'su57') rig = buildSukhoi(meta.id, mats, avionicsTex);
    else if (meta.id === 'b2') rig = buildB2Bomber(mats, avionicsTex);
    else if (meta.id === 'sr71') rig = buildSR71(mats, avionicsTex);
    else if (meta.id === 'twinjet') rig = buildTwinJet(mats, avionicsTex);
    else if (meta.id === 'falcon') rig = buildFalcon(mats, avionicsTex);
    else if (meta.id === 'interceptor') rig = buildInterceptor(mats, avionicsTex);
    else rig = buildSkyhawk(mats, avionicsTex);

    return { meta, group: rig.group, canopyMesh: rig.canopyMesh || null, update: rig.update };
  }

  return { CATALOG, AIRLINE_THEMES, createAircraftRig };
})();
