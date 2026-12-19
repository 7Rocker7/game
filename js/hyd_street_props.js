/**
 * GTA 5 / Google Street View 1:1 Hyderabad Hyper-Detail Engine
 * Renders:
 *  - High-resolution 2048x2048 Satellite Ground Map (Deccan Plateau + OSM greens, lakes, colonies & arterial web)
 *  - Dense GPU-instanced Street-Following Flora (Neem/Peepal, Gulmohar, Palms, Bougainvillea divider shrubs)
 *  - Residential House Street Details (Blue Sintex rooftop water tanks, commercial chajja awnings, shop shutters)
 *  - Authentic Indian Road Infrastructure (NHAI green overhead gantries, warning/speed signs, working 3-color traffic signals, black-yellow curbs, speed breakers)
 *  - Iconic Indian Streetscapes (Tollywood movie posters, Hyderabadi Biryani/Chai boards, colony hoardings, Chai stalls, IndianOil Petrol Bunks, Parked Autos & Cars)
 */
(function () {
  const MAX_CANOPIES = 3600;
  const MAX_GULMOHAR = 900;
  const MAX_PALMS = 1100;
  const MAX_SHRUBS = 2200;
  const MAX_TANKS = 2200;
  const MAX_AWNINGS = 1800;
  const MAX_POLES = 1800;
  const MAX_CURBS = 1800;

  function hash2(x, z) {
    const h = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
    return h - Math.floor(h);
  }

  function isAirportClearZone(lx, lz) {
    // RGIA VOHS dual parallel runway & terminal apron exclusion (09L/27R & 09R/27L + Terminals)
    if (lx > -7950 && lx < -3250 && lz > 6420 && lz < 7560) return true;
    // Nadergul Airfield VNDG 10/28 runway strip exclusion
    if (lx > 7540 && lx < 8640 && lz > -1380 && lz < -1020) return true;
    return false;
  }

  function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    return tex;
  }

  // 1:1 High-Res Satellite Terrain Texture covering [-13500..+11500] x [-18000..+10000]
  function buildSatelliteTerrain(scene, hydData, ox, oz) {
    const MIN_X = -14500;
    const MAX_X = 12000;
    const MIN_Z = -19000;
    const MAX_Z = 11000;
    const SPAN_X = MAX_X - MIN_X; // 25,000 m
    const SPAN_Z = MAX_Z - MIN_Z; // 28,000 m

    const tex = makeCanvasTex(2048, 2048, (ctx, W, H) => {
      const toPX = (lx) => ((lx - MIN_X) / SPAN_X) * W;
      const toPZ = (lz) => ((lz - MIN_Z) / SPAN_Z) * H;

      // Deccan red-ochre / warm olive satellite soil & rocky plateau base
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#727556');
      grad.addColorStop(0.45, '#867e61');
      grad.addColorStop(0.85, '#968768');
      grad.addColorStop(1, '#8c765a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Subtle agricultural / urban satellite parcel patchwork
      for (let i = 0; i < 420; i++) {
        const px = ((i * 397) % W);
        const py = ((i * 613) % H);
        const pw = 18 + (i % 7) * 14;
        const ph = 14 + (i % 5) * 12;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(92, 114, 62, 0.24)'
          : i % 3 === 1 ? 'rgba(156, 136, 98, 0.22)'
          : 'rgba(116, 108, 88, 0.24)';
        ctx.fillRect(px, py, pw, ph);
      }

      // Urban dense built-up ground pad around central Hyderabad / Old City / Colonies
      ctx.fillStyle = 'rgba(148, 141, 128, 0.42)';
      ctx.beginPath();
      ctx.ellipse(toPX(-1000), toPZ(-4500), W * 0.34, H * 0.40, 0, 0, Math.PI * 2);
      ctx.fill();

      // Residential Colonies & Parks from 1:1 OSM polygons
      if (hydData.greens) {
        for (const g of hydData.greens) {
          if (!g.p || g.p.length < 3) continue;
          ctx.beginPath();
          g.p.forEach(([x, z], idx) => {
            if (idx === 0) ctx.moveTo(toPX(x), toPZ(z));
            else ctx.lineTo(toPX(x), toPZ(z));
          });
          ctx.closePath();
          ctx.fillStyle = g.k === 'colony' ? 'rgba(176, 166, 148, 0.65)' : 'rgba(62, 108, 49, 0.72)';
          ctx.fill();
        }
      }

      // Satellite arterial road hints so ORR & radial roads look crisp from 10,000ft
      if (hydData.roads) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const r of hydData.roads) {
          if (!r.p || r.p.length < 2) continue;
          const isHwy = /motorway|trunk|primary/.test(r.hw || '');
          ctx.strokeStyle = isHwy ? 'rgba(66, 72, 82, 0.78)' : 'rgba(110, 112, 118, 0.42)';
          ctx.lineWidth = isHwy ? 2.4 : 1.0;
          ctx.beginPath();
          r.p.forEach(([x, z], idx) => {
            if (idx === 0) ctx.moveTo(toPX(x), toPZ(z));
            else ctx.lineTo(toPX(x), toPZ(z));
          });
          ctx.stroke();
        }
      }

      // Deccan Lakes perimeter bed
      if (hydData.lakes) {
        for (const lk of hydData.lakes) {
          if (!lk.p || lk.p.length < 3) continue;
          ctx.beginPath();
          lk.p.forEach(([x, z], idx) => {
            if (idx === 0) ctx.moveTo(toPX(x), toPZ(z));
            else ctx.lineTo(toPX(x), toPZ(z));
          });
          ctx.closePath();
          ctx.fillStyle = '#245d82';
          ctx.strokeStyle = '#6f7354';
          ctx.lineWidth = 3;
          ctx.fill();
          ctx.stroke();
        }
      }

      // Clean RGIA Shamshabad Airport turf carpet & Nadergul turf carpet
      ctx.fillStyle = '#536e42';
      ctx.fillRect(toPX(-7950), toPZ(6420), toPX(-3250) - toPX(-7950), toPZ(7560) - toPZ(6420));
      ctx.fillStyle = '#5f7648';
      ctx.fillRect(toPX(7540), toPZ(-1380), toPX(8640) - toPX(7540), toPZ(-1020) - toPZ(-1380));
    });

    const groundGeo = new THREE.PlaneGeometry(SPAN_X, SPAN_Z);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.94,
      metalness: 0.02,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.set((MIN_X + MAX_X) * 0.5 + ox, 0.04, (MIN_Z + MAX_Z) * 0.5 + oz);
    ground.receiveShadow = true;
    scene.add(ground);
  }

  function createBillboardTextures() {
    const specs = [
      {
        bg1: '#7f1d1d', bg2: '#d97706', tag: 'TOLLYWOOD BLOCKBUSTER • 100 DAYS',
        title: 'DECCAN SKIES', sub: 'NOW IN DOLBY ATMOS • HYDERABAD CINEMAS',
        accent: '#fef08a',
      },
      {
        bg1: '#78350f', bg2: '#b45309', tag: 'AUTHENTIC CHARMINAR TASTE',
        title: 'HYDERABADI DUM BIRYANI', sub: 'ZAFRAN CHAI • OSMANIA BISCUITS • OPEN 24x7',
        accent: '#fde68a',
      },
      {
        bg1: '#14532d', bg2: '#15803d', tag: 'HMDA & RERA APPROVED GATED LAYOUT',
        title: 'SURYA TOWNSHIP', sub: 'LUXURY PLOTS & VILLAS • BALAPUR — NADERGUL RD',
        accent: '#bbf7d0',
      },
      {
        bg1: '#1e3a8a', bg2: '#1d4ed8', tag: 'PRIME RESIDENTIAL ENCLAVE',
        title: 'LIBRA AVE & NAKSHATRA', sub: 'AVENUE TREES • 40 FT BLACKTOP ROADS • PARKS',
        accent: '#bfdbfe',
      },
      {
        bg1: '#064e3b', bg2: '#047857', tag: 'ADMISSIONS OPEN 2026-27',
        title: 'DPS NADERGUL', sub: 'DELHI PUBLIC SCHOOL • EXCELLENCE & AEROSPACE',
        accent: '#fde047',
      },
      {
        bg1: '#312e81', bg2: '#4338ca', tag: 'AEROSPACE & DEFENCE CORRIDOR',
        title: 'DRDO & RCI VIGNYANAKANCHA', sub: 'KANCHANBAGH • PROUDLY SERVING THE NATION',
        accent: '#e0e7ff',
      },
    ];
    return specs.map((sp) => {
      const tex = makeCanvasTex(512, 256, (ctx, W, H) => {
        const g = ctx.createLinearGradient(0, 0, W, H);
        g.addColorStop(0, sp.bg1);
        g.addColorStop(1, sp.bg2);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);

        ctx.strokeStyle = sp.accent;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, W - 20, H - 20);

        ctx.fillStyle = sp.accent;
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(sp.tag, W / 2, 54);

        ctx.fillStyle = '#ffffff';
        ctx.font = '900 42px sans-serif';
        ctx.fillText(sp.title, W / 2, 134);

        ctx.fillStyle = 'rgba(0,0,0,0.42)';
        ctx.fillRect(28, 168, W - 56, 52);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(sp.sub, W / 2, 200);
      });
      return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.08 });
    });
  }

  function createGantrySignTexture(line1, line2, arrow = '↑') {
    return makeCanvasTex(512, 160, (ctx, W, H) => {
      ctx.fillStyle = '#0f6a3b'; // Authentic Indian NHAI highway green
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, W - 20, H - 20);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 34px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${arrow}  ${line1}`, W / 2, 68);
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(line2, W / 2, 118);
    });
  }

  function createWarningSignTex(kind) {
    return makeCanvasTex(128, 128, (ctx, W, H) => {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, W, H);
      if (kind === 'speed60' || kind === 'speed40') {
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(64, 64, 52, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#111827';
        ctx.font = '900 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(kind === 'speed60' ? '60' : '40', 64, 80);
      } else {
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.moveTo(64, 14);
        ctx.lineTo(116, 112);
        ctx.lineTo(12, 112);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#111827';
        ctx.font = '900 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(kind === 'school' ? 'SCHOOL' : 'SLOW', 64, 96);
      }
    });
  }

  function addIndianPetrolBunk(scene, wx, wz, yaw, brand = 'IndianOil') {
    const g = new THREE.Group();
    g.position.set(wx, 0, wz);
    g.rotation.y = yaw;
    const accentColor = brand === 'HP' ? 0x1d4ed8 : 0xf97316;
    const secondaryColor = brand === 'HP' ? 0xdc2626 : 0x1e3a8a;

    // Paved forecourt slab
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(28, 0.28, 22),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 })
    );
    pad.position.y = 0.14;

    // Canopy columns
    const colGeo = new THREE.BoxGeometry(0.75, 5.8, 0.75);
    const colMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 });
    [[-8, -5], [8, -5], [-8, 5], [8, 5]].forEach(([px, pz]) => {
      const c = new THREE.Mesh(colGeo, colMat);
      c.position.set(px, 2.9, pz);
      g.add(c);
    });

    // Illuminated canopy roof + IndianOil orange/blue or HP blue/red fascia
    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(22, 1.15, 14),
      new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 0.18, roughness: 0.35 })
    );
    canopy.position.y = 6.2;
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(22.2, 0.36, 14.2),
      new THREE.MeshStandardMaterial({ color: secondaryColor })
    );
    stripe.position.y = 5.85;

    // Fuel dispenser islands & pumps
    const islandGeo = new THREE.BoxGeometry(2.2, 0.35, 6.2);
    const islandMat = new THREE.MeshStandardMaterial({ color: 0xfacc15 });
    [-4.5, 4.5].forEach((ix) => {
      const isl = new THREE.Mesh(islandGeo, islandMat);
      isl.position.set(ix, 0.3, 0);
      g.add(isl);
      [-1.5, 1.5].forEach((iz) => {
        const pump = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 1.85, 0.7),
          new THREE.MeshStandardMaterial({ color: secondaryColor, roughness: 0.35 })
        );
        pump.position.set(ix, 1.25, iz);
        g.add(pump);
      });
    });

    // Office booth + price totem
    const office = new THREE.Mesh(
      new THREE.BoxGeometry(8, 3.8, 5),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.6 })
    );
    office.position.set(0, 1.9, -8.5);
    const totem = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 8.5, 0.6),
      new THREE.MeshStandardMaterial({ color: secondaryColor, emissive: accentColor, emissiveIntensity: 0.25 })
    );
    totem.position.set(12.2, 4.25, 8.5);

    g.add(pad, canopy, stripe, office, totem);
    scene.add(g);
  }

  function addChaiStall(scene, wx, wz, yaw) {
    const g = new THREE.Group();
    g.position.set(wx, 0, wz);
    g.rotation.y = yaw;
    const base = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.5, 2.8), new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.75 }));
    base.position.y = 1.25;
    const tarp = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.14, 3.8), new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.6 }));
    tarp.position.set(0, 2.7, 0.4);
    tarp.rotation.x = 0.15;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.95, 0.8), new THREE.MeshStandardMaterial({ color: 0xd97706 }));
    counter.position.set(0, 0.48, 1.5);
    const kettle = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.4, 8), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7 }));
    kettle.position.set(-0.6, 1.15, 1.5);
    const light = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    light.position.set(0, 2.35, 1.45);
    g.add(base, tarp, counter, kettle, light);
    scene.add(g);
  }

  function buildStreetscape(scene, hydData, ox, oz) {
    if (!hydData) return { update: () => {} };

    // 1. Satellite Ground Canvas Map (Deccan terrain + greens + lakes + road grid)
    buildSatelliteTerrain(scene, hydData, ox, oz);

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    // 2. Dense Street-Following Indian Flora (InstancedMesh = zero FPS drop)
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c422c, roughness: 0.92 });
    const neemMat = new THREE.MeshStandardMaterial({ roughness: 0.86, flatShading: true });
    const gulMat = new THREE.MeshStandardMaterial({ color: 0xea580c, emissive: 0x7c2d12, emissiveIntensity: 0.12, roughness: 0.8 });
    const palmFrondMat = new THREE.MeshStandardMaterial({ color: 0x3b7a2c, roughness: 0.75 });
    const shrubMat = new THREE.MeshStandardMaterial({ roughness: 0.88 });

    const trunkGeo = new THREE.CylinderGeometry(0.32, 0.56, 3.8, 5);
    const canopyGeo = new THREE.IcosahedronGeometry(3.4, 1);
    const gulGeo = new THREE.DodecahedronGeometry(3.7, 1);
    const palmTrunkGeo = new THREE.CylinderGeometry(0.2, 0.36, 9.2, 5);
    const palmCrownGeo = new THREE.ConeGeometry(3.4, 2.2, 6);
    const shrubGeo = new THREE.DodecahedronGeometry(1.15, 0);

    const trunksIM = new THREE.InstancedMesh(trunkGeo, trunkMat, MAX_CANOPIES + MAX_GULMOHAR);
    const neemsIM = new THREE.InstancedMesh(canopyGeo, neemMat, MAX_CANOPIES);
    const gulsIM = new THREE.InstancedMesh(gulGeo, gulMat, MAX_GULMOHAR);
    const palmTrunksIM = new THREE.InstancedMesh(palmTrunkGeo, trunkMat, MAX_PALMS);
    const palmCrownsIM = new THREE.InstancedMesh(palmCrownGeo, palmFrondMat, MAX_PALMS);
    const shrubsIM = new THREE.InstancedMesh(shrubGeo, shrubMat, MAX_SHRUBS);

    let tIdx = 0, nIdx = 0, gIdx = 0, pIdx = 0, sIdx = 0;

    function placeTreeAt(lx, lz, seed) {
      if (isAirportClearZone(lx, lz)) return;
      const wx = lx + ox;
      const wz = lz + oz;
      const scale = 0.82 + seed * 0.65;
      if (seed > 0.86 && pIdx < MAX_PALMS) {
        dummy.position.set(wx, 4.6 * scale, wz);
        dummy.rotation.set((seed - 0.9) * 0.25, seed * 6.28, (seed - 0.9) * 0.2);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        palmTrunksIM.setMatrixAt(pIdx, dummy.matrix);
        dummy.position.set(wx, 9.0 * scale, wz);
        dummy.scale.set(scale * 1.05, scale, scale * 1.05);
        dummy.updateMatrix();
        palmCrownsIM.setMatrixAt(pIdx, dummy.matrix);
        pIdx++;
      } else if (seed > 0.72 && gIdx < MAX_GULMOHAR && tIdx < MAX_CANOPIES + MAX_GULMOHAR) {
        dummy.position.set(wx, 1.9 * scale, wz);
        dummy.rotation.set(0, seed * 6.28, 0);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        trunksIM.setMatrixAt(tIdx++, dummy.matrix);
        dummy.position.set(wx, 4.9 * scale, wz);
        dummy.scale.set(scale * 1.18, scale * 0.76, scale * 1.18);
        dummy.updateMatrix();
        gulsIM.setMatrixAt(gIdx++, dummy.matrix);
      } else if (nIdx < MAX_CANOPIES && tIdx < MAX_CANOPIES + MAX_GULMOHAR) {
        dummy.position.set(wx, 1.9 * scale, wz);
        dummy.rotation.set(0, seed * 6.28, 0);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        trunksIM.setMatrixAt(tIdx++, dummy.matrix);
        dummy.position.set(wx, 4.7 * scale, wz);
        dummy.scale.set(scale * 1.1, scale * 0.88, scale * 1.1);
        dummy.updateMatrix();
        neemsIM.setMatrixAt(nIdx, dummy.matrix);
        const greens = [0x2d6a2e, 0x3b7a32, 0x458b3c, 0x52802e, 0x26592b];
        color.setHex(greens[Math.floor(seed * 97) % greens.length]);
        neemsIM.setColorAt(nIdx, color);
        nIdx++;
      }
    }

    // 3. Road Infrastructure: Streetlights, Median Curbs, Boulevard Bougainvillea Shrubs, Traffic Signals
    const poleGeo = new THREE.CylinderGeometry(0.14, 0.2, 8.2, 6);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.45, roughness: 0.45 });
    const polesIM = new THREE.InstancedMesh(poleGeo, poleMat, MAX_POLES);
    let poleIdx = 0;

    const curbGeo = new THREE.BoxGeometry(0.55, 0.34, 4.2);
    const curbMat = new THREE.MeshStandardMaterial({ roughness: 0.85 });
    const curbsIM = new THREE.InstancedMesh(curbGeo, curbMat, MAX_CURBS);
    let curbIdx = 0;

    const signalAnchors = [];
    const billboardSpots = [];

    if (hydData.roads) {
      let streetCounter = 0;
      for (const rd of hydData.roads) {
        if (!rd.p || rd.p.length < 2) continue;
        streetCounter++;
        const hw = rd.hw || 'residential';
        const isArterial = /motorway|trunk|primary|secondary/.test(hw);
        const isTertiary = hw === 'tertiary';
        const rw = rd.w || 6;

        for (let i = 0; i < rd.p.length - 1; i++) {
          const [x1, z1] = rd.p[i];
          const [x2, z2] = rd.p[i + 1];
          const dx = x2 - x1;
          const dz = z2 - z1;
          const len = Math.hypot(dx, dz);
          if (len < 12) continue;

          const ux = dx / len;
          const uz = dz / len;
          const nx = -uz; // Left normal
          const nz = ux;
          const yaw = Math.atan2(dx, dz);

          if (isAirportClearZone((x1 + x2) * 0.5, (z1 + z2) * 0.5)) continue;

          // Street trees along BOTH sidewalks every ~32m (arterials) or ~48m (residential)
          const step = isArterial ? 32 : isTertiary ? 38 : 54;
          for (let d = 10; d < len - 6; d += step) {
            const px = x1 + ux * d;
            const pz = z1 + uz * d;
            const offset = rw * 0.5 + 3.6;
            const s1 = hash2(px, pz);
            if (s1 > 0.25) placeTreeAt(px + nx * offset, pz + nz * offset, s1);
            const s2 = hash2(pz, px);
            if (s2 > 0.32) placeTreeAt(px - nx * offset, pz - nz * offset, s2);

            // Median Bougainvillea Magenta/Green Shrubs + Black-Yellow Curbs on major avenues
            if (isArterial && d % 16 < step) {
              if (sIdx < MAX_SHRUBS) {
                dummy.position.set(px + ox, 0.85, pz + oz);
                dummy.rotation.set(0, s1 * 6.28, 0);
                dummy.scale.set(1.05, 0.85, 1.05);
                dummy.updateMatrix();
                shrubsIM.setMatrixAt(sIdx, dummy.matrix);
                color.setHex(s1 > 0.62 ? 0xd946ef : s1 > 0.45 ? 0xf43f5e : 0x3f7d32);
                shrubsIM.setColorAt(sIdx, color);
                sIdx++;
              }
              if (curbIdx < MAX_CURBS) {
                dummy.position.set(px + ox, 0.2, pz + oz);
                dummy.rotation.set(0, yaw, 0);
                dummy.scale.set(1, 1, 1);
                dummy.updateMatrix();
                curbsIM.setMatrixAt(curbIdx, dummy.matrix);
                color.setHex(curbIdx % 2 === 0 ? 0xfacc15 : 0x1e293b);
                curbsIM.setColorAt(curbIdx, color);
                curbIdx++;
              }
            }

            // Indian Sodium / LED Streetlight Poles along arterial & collector avenues
            if ((isArterial || (isTertiary && streetCounter % 2 === 0)) && poleIdx < MAX_POLES && s1 > 0.35) {
              const side = (poleIdx % 2 === 0) ? 1 : -1;
              const loff = rw * 0.5 + 1.4;
              dummy.position.set(px + nx * loff * side + ox, 4.1, pz + nz * loff * side + oz);
              dummy.rotation.set(0, yaw, 0);
              dummy.scale.set(1, 1, 1);
              dummy.updateMatrix();
              polesIM.setMatrixAt(poleIdx++, dummy.matrix);
            }
          }

          // Collect Signal Junctions & Highway Billboard Spots on arterials
          if (isArterial && i === 0 && streetCounter % 9 === 0 && signalAnchors.length < 36) {
            signalAnchors.push({ x: x1 + nx * (rw * 0.5 + 1.6) + ox, z: z1 + nz * (rw * 0.5 + 1.6) + oz, yaw, phase: streetCounter % 3 });
          }
          if (isArterial && len > 65 && streetCounter % 11 === 0 && billboardSpots.length < 28) {
            billboardSpots.push({
              x: (x1 + x2) * 0.5 + nx * (rw * 0.5 + 7.5) + ox,
              z: (z1 + z2) * 0.5 + nz * (rw * 0.5 + 7.5) + oz,
              yaw: yaw + Math.PI * 0.5,
            });
          }
        }
      }
    }

    // Thick lush canopy inside Parks & Colony Gardens
    if (hydData.greens) {
      for (const g of hydData.greens) {
        if (!g.p || g.p.length < 3) continue;
        let cx = 0, cz = 0;
        for (const [x, z] of g.p) { cx += x; cz += z; }
        cx /= g.p.length; cz /= g.p.length;
        const count = g.k === 'park' ? 14 : 6;
        for (let k = 0; k < count; k++) {
          const p = g.p[k % g.p.length];
          const tx = cx + (p[0] - cx) * (0.25 + 0.65 * hash2(cx + k, cz));
          const tz = cz + (p[1] - cz) * (0.25 + 0.65 * hash2(cz, cx + k));
          placeTreeAt(tx, tz, hash2(tx, tz));
        }
      }
    }

    // 4. Rooftop Blue Sintex Water Tanks + Ground-Floor Commercial Chajja Awnings
    const tankGeo = new THREE.CylinderGeometry(0.95, 0.98, 1.85, 8);
    const tankMat = new THREE.MeshStandardMaterial({ color: 0x1d6fe8, roughness: 0.45 });
    const tanksIM = new THREE.InstancedMesh(tankGeo, tankMat, MAX_TANKS);
    let tankIdx = 0;

    const awningGeo = new THREE.BoxGeometry(5.6, 0.22, 1.7);
    const awningMat = new THREE.MeshStandardMaterial({ roughness: 0.72 });
    const awningsIM = new THREE.InstancedMesh(awningGeo, awningMat, MAX_AWNINGS);
    let awnIdx = 0;

    if (hydData.buildings) {
      const awningColors = [0x0284c7, 0xd97706, 0x15803d, 0xb91c1c, 0xfacc15];
      for (let i = 0; i < hydData.buildings.length; i++) {
        const b = hydData.buildings[i];
        if (!b.h || b.h > 42 || isAirportClearZone(b.cx, b.cz)) continue;
        if (tankIdx < MAX_TANKS && i % 2 === 0) {
          dummy.position.set(b.cx + ox + ((i % 5) - 2) * 0.9, b.h + 0.9, b.cz + oz + (((i * 3) % 5) - 2) * 0.9);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          tanksIM.setMatrixAt(tankIdx++, dummy.matrix);
        }
        if (awnIdx < MAX_AWNINGS && b.p && b.p.length >= 2 && i % 3 === 0 && b.h <= 24) {
          const [px, pz] = b.p[0];
          const [qx, qz] = b.p[1];
          const edgeLen = Math.hypot(qx - px, qz - pz);
          if (edgeLen > 5) {
            const mx = (px + qx) * 0.5 + ox;
            const mz = (pz + qz) * 0.5 + oz;
            dummy.position.set(mx, 3.2, mz);
            dummy.rotation.set(0.28, Math.atan2(qx - px, qz - pz), 0);
            dummy.scale.set(Math.min(1.6, edgeLen / 6), 1, 1);
            dummy.updateMatrix();
            awningsIM.setMatrixAt(awnIdx, dummy.matrix);
            color.setHex(awningColors[awnIdx % awningColors.length]);
            awningsIM.setColorAt(awnIdx, color);
            awnIdx++;
          }
        }
      }
    }

    // Finalize InstancedMesh counts cleanly (0-safe!)
    [
      [trunksIM, tIdx],
      [neemsIM, nIdx],
      [gulsIM, gIdx],
      [palmTrunksIM, pIdx],
      [palmCrownsIM, pIdx],
      [shrubsIM, sIdx],
      [polesIM, poleIdx],
      [curbsIM, curbIdx],
      [tanksIM, tankIdx],
      [awningsIM, awnIdx],
    ].forEach(([im, count]) => {
      im.count = count;
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.receiveShadow = true;
      if (count > 0) scene.add(im);
    });

    // 5. Working 3-Color Indian Traffic Signals (merged poles + animated bulbs per phase)
    const signalBulbSets = [[], [], []];
    const sigPostGeo = new THREE.CylinderGeometry(0.18, 0.24, 5.8, 6);
    const sigHeadGeo = new THREE.BoxGeometry(0.8, 2.3, 0.65);
    const sigBodyMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
    const bulbGeo = new THREE.SphereGeometry(0.24, 6, 6);

    for (const s of signalAnchors) {
      const grp = new THREE.Group();
      grp.position.set(s.x, 0, s.z);
      grp.rotation.y = s.yaw;
      const post = new THREE.Mesh(sigPostGeo, poleMat);
      post.position.y = 2.9;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, 0.18), poleMat);
      arm.position.set(-1.5, 5.65, 0);
      const head = new THREE.Mesh(sigHeadGeo, sigBodyMat);
      head.position.set(-2.6, 5.2, 0);
      grp.add(post, arm, head);

      const redB = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      redB.position.set(-2.6, 5.9, 0.34);
      const ambB = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
      ambB.position.set(-2.6, 5.2, 0.34);
      const grnB = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: 0x22c55e }));
      grnB.position.set(-2.6, 4.5, 0.34);
      grp.add(redB, ambB, grnB);
      signalBulbSets[s.phase % 3].push({ redB, ambB, grnB });
      scene.add(grp);
    }

    // 6. Authentic Indian Posters, Billboards & Neighborhood Colony Gate Hoardings
    const bbMats = createBillboardTextures();
    const bbFrameGeo = new THREE.BoxGeometry(16.6, 8.6, 0.45);
    const bbFaceGeo = new THREE.PlaneGeometry(16.0, 8.0);
    const bbPillarGeo = new THREE.CylinderGeometry(0.32, 0.4, 11.2, 6);
    const steelDark = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.45 });

    billboardSpots.forEach((bs, idx) => {
      const grp = new THREE.Group();
      grp.position.set(bs.x, 0, bs.z);
      grp.rotation.y = bs.yaw;
      [-5.2, 5.2].forEach((px) => {
        const pil = new THREE.Mesh(bbPillarGeo, steelDark);
        pil.position.set(px, 5.6, 0);
        grp.add(pil);
      });
      const frm = new THREE.Mesh(bbFrameGeo, steelDark);
      frm.position.y = 10.6;
      const mat = bbMats[idx % bbMats.length];
      const f1 = new THREE.Mesh(bbFaceGeo, mat);
      f1.position.set(0, 10.6, 0.25);
      const f2 = new THREE.Mesh(bbFaceGeo, mat);
      f2.position.set(0, 10.6, -0.25);
      f2.rotation.y = Math.PI;
      grp.add(frm, f1, f2);
      scene.add(grp);
    });

    // 7. Key NHAI Overhead Green Highway Gantries & School/Speed Road Signs (exact 1:1 OSM coords)
    const GANTRIES = [
      { lx: -4550, lz: 6040, yaw: 0.08, l1: 'RGIA AIRPORT ✈ / DEPARTURES', l2: 'SHAMSHABAD / ORR', arrow: '↙' },
      { lx: 1180, lz: 2800, yaw: 0.1, l1: 'RCI / SURYA TOWNSHIP', l2: 'BALAPUR — NAKSHATRA', arrow: '↑' },
      { lx: 6020, lz: 2450, yaw: -0.2, l1: 'DPS NADERGUL / LIBRA AVE', l2: 'LIBRA ENCLAVE 1 KM', arrow: '↗' },
      { lx: 2550, lz: -4500, yaw: 0.05, l1: 'DRDO KANCHANBAGH', l2: 'MIDHANI / OLD CITY', arrow: '↑' },
      { lx: -1150, lz: -6680, yaw: 0.0, l1: 'CHARMINAR HERITAGE', l2: 'LAAD BAZAAR / OLD CITY', arrow: '↑' },
    ];
    GANTRIES.forEach((gSpec) => {
      const grp = new THREE.Group();
      grp.position.set(gSpec.lx + ox, 0, gSpec.lz + oz);
      grp.rotation.y = gSpec.yaw;
      [-9.5, 9.5].forEach((px) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 7.6, 6), steelDark);
        leg.position.set(px, 3.8, 0);
        grp.add(leg);
      });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(19.6, 0.42, 0.42), steelDark);
      beam.position.y = 7.4;
      const signTex = createGantrySignTexture(gSpec.l1, gSpec.l2, gSpec.arrow);
      const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.35, emissive: 0x064e3b, emissiveIntensity: 0.15 });
      const board = new THREE.Mesh(new THREE.BoxGeometry(14.0, 4.1, 0.26), signMat);
      board.position.y = 7.6;
      grp.add(beam, board);
      scene.add(grp);
    });

    // Roadside speed & school warning signposts at critical junctions
    const signKinds = ['school', 'speed60', 'speed40', 'slow'];
    const signMats = Object.fromEntries(signKinds.map((k) => [k, new THREE.MeshStandardMaterial({ map: createWarningSignTex(k), side: THREE.DoubleSide })]));
    const SIGN_LOCS = [
      { lx: 6260, lz: 2940, yaw: 0.1, k: 'school' },   // DPS Nadergul
      { lx: 6440, lz: 3000, yaw: -0.2, k: 'slow' },    // DPS Speed Breaker
      { lx: 6490, lz: 1580, yaw: 0.4, k: 'speed40' },  // Libra Avenue
      { lx: 2820, lz: -1330, yaw: 0.2, k: 'speed40' }, // Surya Township
      { lx: 1210, lz: -1860, yaw: 0.3, k: 'speed40' }, // Nakshatra Villas
      { lx: 950, lz: 3440, yaw: 0.0, k: 'speed40' },   // RCI Main Gate
      { lx: 2630, lz: -4920, yaw: 0.15, k: 'speed60' },// DRDO Kanchanbagh
      { lx: -4920, lz: 6020, yaw: 0.0, k: 'speed60' }, // RGIA Approach
    ];
    SIGN_LOCS.forEach((sl) => {
      const sg = new THREE.Group();
      sg.position.set(sl.lx + ox, 0, sl.lz + oz);
      sg.rotation.y = sl.yaw;
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 3.2, 5), steelDark);
      sp.position.y = 1.6;
      const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.45), signMats[sl.k]);
      plate.position.set(0, 3.2, 0.1);
      sg.add(sp, plate);
      scene.add(sg);
    });

    // 8. Roadside Petrol Bunks (IndianOil / HP) & Irani Chai Stalls in key neighborhoods
    addIndianPetrolBunk(scene, 520 + ox, 2370 + oz, 0.1, 'IndianOil');    // Essar / RCI Rd real fuel POI
    addIndianPetrolBunk(scene, 5860 + ox, 2240 + oz, -0.35, 'HP');         // Nadergul Main Rd / DPS Approach
    addIndianPetrolBunk(scene, 2460 + ox, -4320 + oz, 0.1, 'IndianOil');   // DRDO Kanchanbagh
    addIndianPetrolBunk(scene, -4100 + ox, 6080 + oz, 0.0, 'HP');          // RGIA Approach Hwy

    [
      [2840, -1340], [6510, 1600], [1230, -1870], [6280, 2940], [2610, -4990], [930, 3490], [-1080, -7310],
    ].forEach(([cx, cz], idx) => {
      addChaiStall(scene, cx + ox, cz + oz, idx * 0.8);
    });

    // 9. Animated update for working 3-phase traffic signals
    return {
      update(timeSec) {
        const cycle = Math.floor(timeSec / 6);
        for (let p = 0; p < 3; p++) {
          const active = (cycle + p) % 3;
          const isGreen = active === 0;
          const isAmber = active === 1;
          const isRed = active === 2;
          for (const b of signalBulbSets[p]) {
            b.grnB.visible = isGreen;
            b.ambB.visible = isAmber;
            b.redB.visible = isRed;
          }
        }
      },
    };
  }

  window.PTFSHydProps = { buildStreetscape };
})();
