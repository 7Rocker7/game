/**
 * High-Detail India Scenery & Foliage Engine:
 * - Multi-species GPU-instanced tropical & Mughal flora (Coconut Palms, Banyan/Neem,
 *   Flowering Gulmohar, Cypresses, Garden Shrubs, & Deccan Granite Boulders)
 * - Mumbai / Maharashtra Upgrades: Marine Drive Queen's Necklace, Chowpatty Beach,
 *   Oval Maidan, Malabar Hill, Western Ghats Hills, Sculpted Gateway of India,
 *   Taj Mahal Palace Hotel, Taj Mahal Charbagh + Mosques, India Gate Chhatri, VABB T2 Canopy
 * - Complete Hyderabad Corridor: Deccan Plateau, Outer Ring Road, RGIA (VOHS),
 *   RCI Township (Vignyanakancha), DRDO Township (Kanchanbagh), DPS Nadergul,
 *   Nadergul Airfield (VNDG), Charminar, Golconda Fort, Hussain Sagar + Buddha Statue,
 *   and Durgam Cheruvu Cable-Stayed Bridge.
 */
window.PTFSIndiaScenery = (() => {
  function seededNoise(seed) {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  function createDeccanGroundTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#5c724b';
    ctx.fillRect(0, 0, 512, 512);

    // Warm Deccan patchwork fields, red-ochre earth & urban plots
    const patches = [
      '#647b50', '#4f6941', '#777155', '#587148', '#6e6a4f', '#48623d',
    ];
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        const idx = Math.floor(seededNoise(x * 7 + y * 13) * patches.length);
        ctx.fillStyle = patches[idx];
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
    }

    // Subtle local road web
    ctx.strokeStyle = 'rgba(55, 65, 81, 0.55)';
    ctx.lineWidth = 4;
    for (let i = 0; i < 512; i += 128) {
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i); ctx.lineTo(512, i);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(28, 24);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createCoastalIndiaTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#5a635a';
    ctx.fillRect(0, 0, 512, 512);
    // Warm sunlit city blocks + green medians
    for (let y = 0; y < 512; y += 64) {
      for (let x = 0; x < 512; x += 64) {
        ctx.fillStyle = (x + y) % 128 === 0 ? 'rgba(72, 102, 72, 0.25)' : 'rgba(205, 195, 175, 0.14)';
        ctx.fillRect(x + 8, y + 8, 48, 48);
      }
    }
    ctx.fillStyle = 'rgba(28, 33, 40, 0.45)';
    for (let i = 0; i < 512; i += 128) {
      ctx.fillRect(0, i, 512, 12);
      ctx.fillRect(i, 0, 12, 512);
    }
    ctx.fillStyle = '#e5e7eb';
    for (let i = 0; i < 512; i += 24) {
      ctx.fillRect(i, 5, 10, 2);
      ctx.fillRect(5, i, 2, 10);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(22, 22);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createFloraBuilder(scene) {
    const buckets = {
      palm: [],
      banyan: [],
      gulmohar: [],
      cypress: [],
      shrub: [],
      boulder: [],
    };

    function add(kind, x, y, z, scale = 1, rotY = 0) {
      if (!buckets[kind]) return;
      buckets[kind].push({ x, y, z, s: scale, r: rotY });
    }

    function addCluster(kind, cx, y, cz, rx, rz, count, scaleMin = 0.85, scaleMax = 1.4, seedOffset = 1) {
      for (let i = 0; i < count; i++) {
        const u = seededNoise(i * 19.3 + seedOffset * 7.1) * 2 - 1;
        const v = seededNoise(i * 31.7 + seedOffset * 13.7) * 2 - 1;
        const sc = scaleMin + seededNoise(i * 43.1 + seedOffset) * (scaleMax - scaleMin);
        const rot = seededNoise(i * 59.9 + seedOffset) * Math.PI * 2;
        add(kind, cx + u * rx, y, cz + v * rz, sc, rot);
      }
    }

    function addAvenue(kind, x1, z1, x2, z2, y, count, lateralOffset = 0, scale = 1.0) {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz) || 1;
      const nx = -dz / len;
      const nz = dx / len;
      for (let i = 0; i < count; i++) {
        const t = count === 1 ? 0.5 : i / (count - 1);
        const px = x1 + dx * t + nx * lateralOffset;
        const pz = z1 + dz * t + nz * lateralOffset;
        const jitter = 0.88 + seededNoise(i * 29 + x1) * 0.28;
        add(kind, px, y, pz, scale * jitter, seededNoise(i * 17) * Math.PI * 2);
      }
    }

    function commit() {
      const dummy = new THREE.Object3D();

      function emitBatch(items, trunkGeo, trunkMat, crownParts) {
        if (!items.length) return;
        if (trunkGeo && trunkMat) {
          const trunkMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, items.length);
          trunkMesh.castShadow = true;
          trunkMesh.receiveShadow = true;
          items.forEach((it, idx) => {
            dummy.position.set(it.x, it.y, it.z);
            dummy.rotation.set(0, it.r, 0);
            dummy.scale.setScalar(it.s);
            dummy.updateMatrix();
            trunkMesh.setMatrixAt(idx, dummy.matrix);
          });
          scene.add(trunkMesh);
        }
        for (const cp of crownParts) {
          const cMesh = new THREE.InstancedMesh(cp.geo, cp.mat, items.length);
          cMesh.castShadow = true;
          cMesh.receiveShadow = true;
          items.forEach((it, idx) => {
            dummy.position.set(
              it.x + (cp.ox || 0) * it.s,
              it.y + (cp.oy || 0) * it.s,
              it.z + (cp.oz || 0) * it.s
            );
            dummy.rotation.set(cp.rx || 0, it.r + (cp.ry || 0), cp.rz || 0);
            dummy.scale.set((cp.sx || 1) * it.s, (cp.sy || 1) * it.s, (cp.sz || 1) * it.s);
            dummy.updateMatrix();
            cMesh.setMatrixAt(idx, dummy.matrix);
          });
          scene.add(cMesh);
        }
      }

      const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.94 });
      const palmBarkMat = new THREE.MeshStandardMaterial({ color: 0x8d6e53, roughness: 0.9 });
      const lushGreenMat = new THREE.MeshStandardMaterial({ color: 0x2e6f34, roughness: 0.86 });
      const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x3a843f, roughness: 0.84 });
      const palmGreenMat = new THREE.MeshStandardMaterial({ color: 0x458b3c, roughness: 0.78 });
      const gulmoharRedMat = new THREE.MeshStandardMaterial({ color: 0xea4c1d, roughness: 0.76 });
      const cypressMat = new THREE.MeshStandardMaterial({ color: 0x1e4d2b, roughness: 0.88 });
      const shrubMat = new THREE.MeshStandardMaterial({ color: 0x4b9445, roughness: 0.86 });
      const graniteMat = new THREE.MeshStandardMaterial({ color: 0x7c746c, roughness: 0.95 });

      // 1. Coconut / Royal Palms (slender tall trunk + 2 crossed flat star fronds + crown cluster)
      const palmTrunk = new THREE.CylinderGeometry(0.45, 0.82, 11.5, 6);
      palmTrunk.translate(0, 5.75, 0);
      emitBatch(buckets.palm, palmTrunk, palmBarkMat, [
        { geo: new THREE.ConeGeometry(4.2, 2.2, 7), mat: palmGreenMat, oy: 11.6, sx: 1.0, sy: 0.75, sz: 1.0 },
        { geo: new THREE.BoxGeometry(8.4, 0.35, 1.45), mat: emeraldMat, oy: 11.1, ry: 0.4 },
        { geo: new THREE.BoxGeometry(1.45, 0.35, 8.4), mat: palmGreenMat, oy: 11.1, ry: 0.4 },
      ]);

      // 2. Banyan / Neem Tropical Trees (wide sturdy trunk + 3 overlapping rich green canopy puffs)
      const banyanTrunk = new THREE.CylinderGeometry(0.75, 1.35, 5.6, 6);
      banyanTrunk.translate(0, 2.8, 0);
      emitBatch(buckets.banyan, banyanTrunk, barkMat, [
        { geo: new THREE.DodecahedronGeometry(4.4, 1), mat: lushGreenMat, oy: 7.4, sy: 0.72 },
        { geo: new THREE.DodecahedronGeometry(3.2, 1), mat: emeraldMat, ox: 2.1, oy: 6.8, oz: 1.2, sy: 0.7 },
        { geo: new THREE.DodecahedronGeometry(3.0, 1), mat: palmGreenMat, ox: -1.9, oy: 6.9, oz: -1.3, sy: 0.72 },
      ]);

      // 3. Flowering Gulmohar (Flame-of-the-Forest vermilion red/orange canopy + dark green base leaf)
      emitBatch(buckets.gulmohar, banyanTrunk, barkMat, [
        { geo: new THREE.DodecahedronGeometry(4.2, 1), mat: gulmoharRedMat, oy: 7.6, sy: 0.65 },
        { geo: new THREE.DodecahedronGeometry(3.1, 0), mat: lushGreenMat, ox: -1.6, oy: 6.4, oz: 1.2, sy: 0.62 },
      ]);

      // 4. Mughal Cypress Trees (Taj Mahal gardens)
      const cyTrunk = new THREE.CylinderGeometry(0.32, 0.5, 2.4, 5);
      cyTrunk.translate(0, 1.2, 0);
      emitBatch(buckets.cypress, cyTrunk, barkMat, [
        { geo: new THREE.ConeGeometry(1.85, 9.6, 7), mat: cypressMat, oy: 6.8 },
      ]);

      // 5. Lush Green Garden Shrubs & Flowering Hedges
      emitBatch(buckets.shrub, null, null, [
        { geo: new THREE.DodecahedronGeometry(1.8, 1), mat: shrubMat, oy: 1.1, sy: 0.65 },
      ]);

      // 6. Deccan Granite Boulder Outcrops (Hyderabad iconic tors)
      emitBatch(buckets.boulder, null, null, [
        { geo: new THREE.DodecahedronGeometry(5.5, 1), mat: graniteMat, oy: 2.8, sx: 1.25, sy: 0.85, sz: 1.1 },
        { geo: new THREE.DodecahedronGeometry(3.4, 0), mat: graniteMat, ox: 2.2, oy: 6.2, oz: -0.8, sy: 0.82 },
      ]);
    }

    return { add, addCluster, addAvenue, commit };
  }

  function makeHillPlateau(x, z, yBase, height, radiusTop, radiusBot, colorHex, radialSegs = 12) {
    const geo = new THREE.CylinderGeometry(radiusTop, radiusBot, height, radialSegs);
    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.94, metalness: 0.02 })
    );
    mesh.position.set(x, yBase + height / 2, z);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    return mesh;
  }

  function buildRoadRibbon(pointsXZ, width, yPos, colorHex = 0x333b48, addYellowCenter = true) {
    const g = new THREE.Group();
    const roadMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.9 });
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    for (let i = 0; i < pointsXZ.length - 1; i++) {
      const [x1, z1] = pointsXZ[i];
      const [x2, z2] = pointsXZ[i + 1];
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      if (len < 1) continue;
      const mx = (x1 + x2) * 0.5;
      const mz = (z1 + z2) * 0.5;
      const ang = Math.atan2(dx, dz);
      const seg = new THREE.Mesh(new THREE.BoxGeometry(width, 0.24, len + width * 0.35), roadMat);
      seg.position.set(mx, yPos, mz);
      seg.rotation.y = ang;
      seg.receiveShadow = true;
      g.add(seg);
      if (addYellowCenter) {
        const line = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, len), lineMat);
        line.position.set(mx, yPos + 0.14, mz);
        line.rotation.y = ang;
        g.add(line);
      }
    }
    return g;
  }

  function buildTricolorFlag(x, y, z, scale = 1.0) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 18, 6), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6 }));
    pole.position.y = 9;
    const fTop = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.8, 0.16), new THREE.MeshBasicMaterial({ color: 0xff9933 }));
    fTop.position.set(4.1, 16.9, 0);
    const fMid = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.8, 0.16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    fMid.position.set(4.1, 15.1, 0);
    const fBot = new THREE.Mesh(new THREE.BoxGeometry(8.2, 1.8, 0.16), new THREE.MeshBasicMaterial({ color: 0x138808 }));
    fBot.position.set(4.1, 13.3, 0);
    const chakra = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.2, 12), new THREE.MeshBasicMaterial({ color: 0x1d4ed8 }));
    chakra.rotation.x = Math.PI / 2;
    chakra.position.set(4.1, 15.1, 0);
    g.add(pole, fTop, fMid, fBot, chakra);
    return g;
  }

  function buildResidentialColony(scene, addFlora, makeLandPolygon, {
    name, cx, cz, width = 340, depth = 300, palette = [0xfef3c7, 0xf1f5f9, 0xfde68a, 0xe0f2fe],
    roofHex = 0xb45309, gateHex = 0x0284c7, pitchedVillas = true, density = 3, seed = 10,
  }) {
    const g = new THREE.Group();
    g.position.set(cx, 0, cz);

    // Manicured Colony Land Plot + Central Green Park + Compound Perimeter Wall
    scene.add(makeLandPolygon([
      [cx - width / 2, cz - depth / 2],
      [cx + width / 2, cz - depth / 2],
      [cx + width / 2, cz + depth / 2],
      [cx - width / 2, cz + depth / 2],
    ], 0x527a4d, 0.14));

    const parkMat = new THREE.MeshStandardMaterial({ color: 0x3b8a42, roughness: 0.85 });
    const park = new THREE.Mesh(new THREE.BoxGeometry(width * 0.28, 0.22, depth * 0.28), parkMat);
    park.position.y = 0.2;
    g.add(park);

    // Internal Colony Paved Cross-Roads
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x313844, roughness: 0.9 });
    const roadH = new THREE.Mesh(new THREE.BoxGeometry(width - 14, 0.24, 14), roadMat);
    roadH.position.y = 0.22;
    const roadV = new THREE.Mesh(new THREE.BoxGeometry(14, 0.24, depth - 14), roadMat);
    roadV.position.y = 0.22;
    g.add(roadH, roadV);

    // Perimeter Boundary Wall + Entrance Colony Arch Gate (South Edge facing main road)
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe2dcd0, roughness: 0.85 });
    const trimMat = new THREE.MeshStandardMaterial({ color: gateHex, roughness: 0.45 });
    const wallFrontL = new THREE.Mesh(new THREE.BoxGeometry(width * 0.42, 3.2, 1.8), wallMat);
    wallFrontL.position.set(-width * 0.28, 1.6, depth / 2 - 4);
    const wallFrontR = wallFrontL.clone();
    wallFrontR.position.x = width * 0.28;
    const archTop = new THREE.Mesh(new THREE.BoxGeometry(28, 4.2, 4.2), trimMat);
    archTop.position.set(0, 9.2, depth / 2 - 4);
    const pilL = new THREE.Mesh(new THREE.BoxGeometry(3.5, 9, 4), wallMat);
    pilL.position.set(-12, 4.5, depth / 2 - 4);
    const pilR = pilL.clone();
    pilR.position.x = 12;
    g.add(wallFrontL, wallFrontR, archTop, pilL, pilR);

    // Detailed Villa & G+3 Colony Residential Blocks + Blue Water Tanks + Balcony Chajjas
    const tankMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 });
    const tileRoofMat = new THREE.MeshStandardMaterial({ color: roofHex, roughness: 0.72 });
    const chajjaMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.7 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.2, metalness: 0.65 });

    const rows = density;
    const cols = density + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hx = ((c / (cols - 1)) - 0.5) * (width - 70);
        const hz = ((r / (rows - 1)) - 0.5) * (depth - 72);
        if (Math.hypot(hx, hz) < Math.min(width, depth) * 0.22) continue; // preserve central green park & main crossroad

        const isApt = ((r + c + seed) % 3 === 0);
        const bw = isApt ? 26 : 18;
        const bd = isApt ? 18 : 16;
        const bh = isApt ? 16 + ((r * 7 + c * 5) % 8) : 9.5 + ((r + c) % 3);
        const wallColor = palette[(r * 3 + c + seed) % palette.length];
        const bMat = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.76 });

        const box = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), bMat);
        box.position.set(hx, bh / 2, hz);
        box.castShadow = true;
        box.receiveShadow = true;
        g.add(box);

        // Chajja / Balcony Band & Windows
        const band = new THREE.Mesh(new THREE.BoxGeometry(bw + 1.4, 0.9, bd + 1.4), chajjaMat);
        band.position.set(hx, bh * 0.55, hz);
        const winStrip = new THREE.Mesh(new THREE.BoxGeometry(bw - 4, bh * 0.48, bd + 0.35), glassMat);
        winStrip.position.set(hx, bh * 0.52, hz);
        g.add(band, winStrip);

        if (pitchedVillas && !isApt) {
          const pitchRoof = new THREE.Mesh(new THREE.ConeGeometry(bw * 0.75, 4.2, 4), tileRoofMat);
          pitchRoof.position.set(hx, bh + 2.1, hz);
          pitchRoof.rotation.y = Math.PI / 4;
          g.add(pitchRoof);
        } else {
          // Authentic Indian Rooftop Parapet + Blue Sintex Water Tank
          const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2.4, 8), tankMat);
          tank.position.set(hx + bw * 0.24, bh + 1.2, hz - bd * 0.2);
          g.add(tank);
        }
      }
    }

    // Lush Colony Street & Park Trees
    addFlora.addCluster('banyan', cx, 0.25, cz, width * 0.42, depth * 0.42, 26, 0.85, 1.25, seed);
    addFlora.addCluster('gulmohar', cx, 0.25, cz, width * 0.38, depth * 0.38, 10, 0.85, 1.2, seed + 1);
    addFlora.addAvenue('palm', cx - width * 0.38, cz + depth * 0.44, cx + width * 0.38, cz + depth * 0.44, 0.25, 8, 0, 1.0);
    addFlora.addCluster('shrub', cx, 0.25, cz, width * 0.14, depth * 0.14, 10, 0.8, 1.2, seed + 2);

    scene.add(g);
    void name;
  }

  function buildGatewayOfIndiaHero(x, z) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = -0.35; // faces Apollo Bunder bay

    const basalt = new THREE.MeshStandardMaterial({ color: 0xd4a66a, roughness: 0.82 });
    const trim = new THREE.MeshStandardMaterial({ color: 0xb68246, roughness: 0.78 });
    const domeMat = new THREE.MeshStandardMaterial({ color: 0xdfc08e, roughness: 0.72 });

    // Apollo Bunder stepped granite waterfront plaza
    const plaza = new THREE.Mesh(new THREE.BoxGeometry(84, 1.6, 62), new THREE.MeshStandardMaterial({ color: 0x948c80, roughness: 0.88 }));
    plaza.position.y = 0.8;
    plaza.receiveShadow = true;
    g.add(plaza);

    // Gateway outer facade with genuine arched central opening via ExtrudeGeometry
    const archShape = new THREE.Shape();
    archShape.moveTo(-22, 0);
    archShape.lineTo(22, 0);
    archShape.lineTo(22, 27);
    archShape.lineTo(-22, 27);
    archShape.closePath();
    const centralArch = new THREE.Path();
    centralArch.moveTo(-7.2, 0);
    centralArch.lineTo(-7.2, 13);
    centralArch.absarc(0, 13, 7.2, Math.PI, 0, true);
    centralArch.lineTo(7.2, 0);
    archShape.holes.push(centralArch);
    for (const sx of [-14.5, 14.5]) {
      const sideArch = new THREE.Path();
      sideArch.moveTo(sx - 3.2, 0);
      sideArch.lineTo(sx - 3.2, 9);
      sideArch.absarc(sx, 9, 3.2, Math.PI, 0, true);
      sideArch.lineTo(sx + 3.2, 0);
      archShape.holes.push(sideArch);
    }
    const wallGeo = new THREE.ExtrudeGeometry(archShape, { depth: 11, bevelEnabled: false });
    wallGeo.translate(0, 1.6, -5.5);
    const wall = new THREE.Mesh(wallGeo, basalt);
    wall.castShadow = true;
    wall.receiveShadow = true;

    const parapet = new THREE.Mesh(new THREE.BoxGeometry(47, 3.2, 13.5), trim);
    parapet.position.set(0, 29.8, 0);

    // Iconic central dome + 4 corner octagonal chhatri turrets
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.2, 4.5, 14), trim);
    drum.position.set(0, 33.5, 0);
    const mainDome = new THREE.Mesh(new THREE.SphereGeometry(8.8, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), domeMat);
    mainDome.position.set(0, 35.6, 0);
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.9, 5.5, 8), new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.7 }));
    finial.position.set(0, 46, 0);
    g.add(wall, parapet, drum, mainDome, finial);

    for (const [tx, tz] of [[-21.5, -5.5], [21.5, -5.5], [-21.5, 5.5], [21.5, 5.5]]) {
      const turret = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.1, 32, 8), trim);
      turret.position.set(tx, 17.5, tz);
      turret.castShadow = true;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(2.8, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), domeMat);
      cap.position.set(tx, 34, tz);
      g.add(turret, cap);
    }

    return g;
  }

  function buildTajPalaceHotelHero(x, z) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = -0.35;

    const creamWall = new THREE.MeshStandardMaterial({ color: 0xf4ead5, roughness: 0.72 });
    const sandstoneTrim = new THREE.MeshStandardMaterial({ color: 0xc27a57, roughness: 0.78 });
    const terracottaDome = new THREE.MeshStandardMaterial({ color: 0xb93829, roughness: 0.45 });
    const glassWing = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.28, metalness: 0.45 });

    // Heritage Palace Wing
    const mainBlock = new THREE.Mesh(new THREE.BoxGeometry(88, 34, 34), creamWall);
    mainBlock.position.set(0, 17, 0);
    mainBlock.castShadow = true;
    const redBand = new THREE.Mesh(new THREE.BoxGeometry(91, 4.5, 36), sandstoneTrim);
    redBand.position.set(0, 35, 0);
    const centralDrum = new THREE.Mesh(new THREE.CylinderGeometry(11, 12.5, 8, 16), creamWall);
    centralDrum.position.set(0, 41, 0);
    const onionRed = new THREE.Mesh(new THREE.SphereGeometry(12.2, 18, 14), terracottaDome);
    onionRed.position.set(0, 50, 0);
    onionRed.scale.set(1, 1.18, 1);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(1.1, 9, 8), new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.75 }));
    spire.position.set(0, 66, 0);

    for (const cx of [-34, -18, 18, 34]) {
      const chhatri = new THREE.Mesh(new THREE.SphereGeometry(4.4, 12, 10), terracottaDome);
      chhatri.position.set(cx, 39.5, 10);
      g.add(chhatri);
    }

    // Modern White & Glass Taj Tower Wing beside it
    const towerWing = new THREE.Mesh(new THREE.BoxGeometry(30, 66, 26), creamWall);
    towerWing.position.set(-66, 33, -12);
    towerWing.castShadow = true;
    const towerGlass = new THREE.Mesh(new THREE.BoxGeometry(31, 56, 24), glassWing);
    towerGlass.position.set(-66, 34, -12);
    g.add(mainBlock, redBand, centralDrum, onionRed, spire, towerWing, towerGlass);
    return g;
  }

  function upgradeMumbaiIndia({ scene, IX, IZ, addFlora, worldLandmarks, makeLandPolygon }) {
    // 1. Coastal warm sunlit base texture + emerald city parks
    scene.add(makeLandPolygon([
      [IX - 1020, IZ - 1680], [IX + 3150, IZ - 1680], [IX + 3150, IZ + 400],
      [IX + 1500, IZ + 400], [IX + 1500, IZ + 2450], [IX - 1350, IZ + 2450],
      [IX - 1350, IZ + 920], [IX - 860, IZ + 580], [IX - 720, IZ + 120], [IX - 920, IZ - 650],
    ], new THREE.MeshStandardMaterial({ map: createCoastalIndiaTexture(), roughness: 0.92 }), 0.04));

    // Oval Maidan & Azad Maidan emerald green parks inside South Mumbai
    scene.add(makeLandPolygon([
      [IX + 280, IZ - 390], [IX + 410, IZ - 390], [IX + 410, IZ + 90], [IX + 280, IZ + 90],
    ], 0x3b7a3e, 0.22));
    scene.add(makeLandPolygon([
      [IX + 580, IZ - 1050], [IX + 760, IZ - 1050], [IX + 760, IZ - 680], [IX + 580, IZ - 680],
    ], 0x428144, 0.22));

    // Malabar Hill / Hanging Gardens terraced green hillside (western headland)
    const hillBase = makeHillPlateau(IX - 780, IZ - 1150, 0.1, 22, 185, 290, 0x3f753a, 14);
    const hillPeak = makeHillPlateau(IX - 810, IZ - 1190, 22, 14, 95, 165, 0x4e8a45, 12);
    scene.add(hillBase, hillPeak);
    addFlora.addCluster('banyan', IX - 780, 22.1, IZ - 1150, 140, 140, 26, 1.0, 1.5, 11);
    addFlora.addCluster('gulmohar', IX - 790, 22.1, IZ - 1160, 120, 120, 10, 1.0, 1.35, 12);

    // Girgaum Chowpatty Golden Sand Beach & Marine Drive Queen's Necklace Curve
    const beachStrip = makeLandPolygon([
      [IX - 760, IZ - 1480], [IX - 330, IZ - 1180], [IX - 320, IZ - 340],
      [IX - 640, IZ + 280], [IX - 720, IZ + 360], [IX - 790, IZ + 240],
      [IX - 410, IZ - 360], [IX - 430, IZ - 1140], [IX - 830, IZ - 1440],
    ], 0xe6cf9a, 0.18);
    scene.add(beachStrip);

    // Queen's Necklace Curved Promenade Road + Glowing Amber Coastal Lamps + Coconut Palm Row
    const necklacePts = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const z = IZ - 1420 + t * 1760;
      const curve = Math.sin(t * Math.PI) * 340;
      const x = IX - 710 + curve;
      necklacePts.push([x, z]);
    }
    scene.add(buildRoadRibbon(necklacePts, 18, 0.36, 0x2c3440, true));

    const lampPostMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });
    const amberGlowMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    for (let i = 0; i < necklacePts.length; i++) {
      const [lx, lz] = necklacePts[i];
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.35, 8.5, 5), lampPostMat);
      post.position.set(lx - 11, 4.4, lz);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(1.15, 6, 6), amberGlowMat);
      bulb.position.set(lx - 11, 9.0, lz);
      scene.add(post, bulb);
      addFlora.add('palm', lx + 12, 0.25, lz, 1.15 + (i % 3) * 0.15, i * 0.8);
    }

    // Hero Gateway of India & Taj Mahal Palace Hotel at authentic Mumbai waterfront coords
    scene.add(buildGatewayOfIndiaHero(IX + 902, IZ + 670));
    scene.add(buildTajPalaceHotelHero(IX + 754, IZ + 656));
    scene.add(buildTricolorFlag(IX + 940, 1.5, IZ + 695, 1.15));
    worldLandmarks.push({ name: 'Gateway of India', cx: IX + 902, cz: IZ + 670, h: 48, region: 'Mumbai / India' });
    worldLandmarks.push({ name: 'Taj Mahal Palace Hotel', cx: IX + 754, cz: IZ + 656, h: 68, region: 'Mumbai / India' });

    // Lush Tropical Trees in Mumbai (Oval Maidan, Azad Maidan, Gateway Waterfront, VABB Airport belt)
    addFlora.addAvenue('banyan', IX + 345, IZ - 370, IX + 345, IZ + 70, 0.22, 16, -28, 1.1);
    addFlora.addAvenue('gulmohar', IX + 345, IZ - 370, IX + 345, IZ + 70, 0.22, 10, 28, 1.1);
    addFlora.addCluster('banyan', IX + 670, 0.22, IZ - 860, 75, 160, 18, 0.9, 1.3, 14);
    addFlora.addAvenue('palm', IX + 860, IZ + 480, IX + 930, IZ + 620, 0.3, 8, -14, 1.15);
    addFlora.addAvenue('palm', IX - 550, IZ + 1140, IX + 80, IZ + 1140, 2.5, 14, 0, 1.1);
    addFlora.addCluster('banyan', IX - 980, 2.5, IZ + 1850, 140, 90, 22, 1.0, 1.4, 16);
    addFlora.addCluster('shrub', IX + 890, 1.6, IZ + 630, 32, 18, 14, 0.9, 1.4, 17);

    // Western Ghats / Sahyadri Lush Green Foothills (east/northeast behind Taj zone, clear of VIDP)
    const ghatPeaks = [
      { x: IX + 1580, z: IZ - 1480, h: 118, rt: 90, rb: 260, c: 0x3b6e37 },
      { x: IX + 2080, z: IZ - 1520, h: 145, rt: 75, rb: 240, c: 0x346231 },
      { x: IX + 1520, z: IZ - 1050, h: 88, rt: 80, rb: 210, c: 0x457d40 },
      { x: IX + 2160, z: IZ - 120, h: 112, rt: 85, rb: 240, c: 0x3f753a },
    ];
    for (let i = 0; i < ghatPeaks.length; i++) {
      const pk = ghatPeaks[i];
      scene.add(makeHillPlateau(pk.x, pk.z, 0, pk.h, pk.rt, pk.rb, pk.c, 10));
      addFlora.addCluster('banyan', pk.x, pk.h * 0.96, pk.z, pk.rt * 0.75, pk.rt * 0.75, 14, 1.2, 1.8, 30 + i);
      addFlora.addCluster('gulmohar', pk.x, pk.h * 0.96, pk.z, pk.rt * 0.65, pk.rt * 0.65, 5, 1.1, 1.5, 40 + i);
    }

    // Mumbai VABB Peacock Feather T2 Roof Canopy
    const t2Wing = new THREE.Mesh(
      new THREE.CylinderGeometry(58, 72, 6, 12, 1, false, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.35 })
    );
    t2Wing.position.set(IX - 340, 23, IZ + 1220);
    t2Wing.scale.set(3.2, 0.9, 0.55);
    scene.add(t2Wing);

    // Taj Mahal Formal Cypress Charbagh + Red Sandstone Mosque & Jawab Pavilions
    const tajX = IX + 1850, tajZ = IZ - 1120;
    const redSand = new THREE.MeshStandardMaterial({ color: 0x9b4531, roughness: 0.8 });
    const whiteMarble = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
    for (const sx of [-115, 115]) {
      const mosque = new THREE.Mesh(new THREE.BoxGeometry(28, 22, 58), redSand);
      mosque.position.set(tajX + sx, 11, tajZ);
      mosque.castShadow = true;
      const mDome = new THREE.Mesh(new THREE.SphereGeometry(9, 12, 10), whiteMarble);
      mDome.position.set(tajX + sx, 25, tajZ);
      scene.add(mosque, mDome);
    }
    addFlora.addAvenue('cypress', tajX - 24, tajZ + 35, tajX - 24, tajZ + 220, 0.35, 9, 0, 1.0);
    addFlora.addAvenue('cypress', tajX + 24, tajZ + 35, tajX + 24, tajZ + 220, 0.35, 9, 0, 1.0);

    // Sculpted India Gate & Chhatri Canopy + Kartavya Path Canal + Tricolor Flag
    const igX = IX + 1850, igZ = IZ - 540;
    const igDome = new THREE.Mesh(new THREE.SphereGeometry(6.5, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc2956e, roughness: 0.8 }));
    igDome.position.set(igX, 26, igZ + 95);
    const igCanal = new THREE.Mesh(new THREE.BoxGeometry(22, 0.5, 180), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2 }));
    igCanal.position.set(igX, 0.35, igZ + 120);
    const igLawn = makeLandPolygon([
      [igX - 160, igZ - 40], [igX + 160, igZ - 40], [igX + 160, igZ + 230], [igX - 160, igZ + 230],
    ], 0x458547, 0.16);
    scene.add(igDome, igCanal, igLawn, buildTricolorFlag(igX, 0.2, igZ + 45, 1.05));
    addFlora.addAvenue('banyan', igX - 58, igZ + 10, igX - 58, igZ + 210, 0.2, 7, 0, 1.1);
    addFlora.addAvenue('gulmohar', igX + 58, igZ + 10, igX + 58, igZ + 210, 0.2, 7, 0, 1.1);
  }

  function buildHyderabadRegion(ctx) {
    const {
      scene, HX, HZ, addFlora, worldLandmarks, runways, gates, carSpawns,
      airportDecks, animatedRadars, animatedStrobes, animatedWindsocks,
      makeLandPolygon, addTaxiway, addApronPad, buildAirportTerminal,
      buildATCTower, buildHangar, buildFuelFarm, buildWindsock, buildRunwayStrip,
    } = ctx;

    // 1. Massive Deccan Plateau Base Terrain (Inland Telangana green & terracotta landscape)
    const deccanMat = new THREE.MeshStandardMaterial({ map: createDeccanGroundTexture(), roughness: 0.94 });
    scene.add(makeLandPolygon([
      [HX - 4950, HZ - 4250],
      [HX + 3950, HZ - 4250],
      [HX + 3950, HZ + 2450],
      [HX - 4950, HZ + 2450],
    ], deccanMat, 0.0));

    // 2. Iconic Deccan Granite Hills & Rocky Tors (Golconda Fort Hill, Khajaguda Boulders, Maula Ali)
    const deccanHills = [
      { x: HX - 2250, z: HZ - 1620, h: 68, rt: 78, rb: 195, c: 0x5c7244, boulders: 14 }, // Golconda Hill
      { x: HX - 2620, z: HZ - 2350, h: 52, rt: 62, rb: 165, c: 0x627848, boulders: 12 }, // Jubilee / Khajaguda Rocks
      { x: HX + 2450, z: HZ - 1450, h: 86, rt: 64, rb: 210, c: 0x4f6d3d, boulders: 10 }, // Nadergul-Bongloor Hills
      { x: HX - 950, z: HZ + 110, h: 42, rt: 55, rb: 145, c: 0x567144, boulders: 8 },   // Pahadi Shareef Ridge
    ];
    for (let i = 0; i < deccanHills.length; i++) {
      const h = deccanHills[i];
      scene.add(makeHillPlateau(h.x, h.z, 0.1, h.h, h.rt, h.rb, h.c, 12));
      addFlora.addCluster('banyan', h.x, h.h, h.z, h.rt * 0.72, h.rt * 0.72, 10, 1.0, 1.45, 70 + i);
      addFlora.addCluster('boulder', h.x, h.h * 0.85, h.z, h.rt * 1.15, h.rt * 1.15, h.boulders, 0.8, 1.7, 90 + i);
    }

    // Golconda Fort Bastions atop Golconda Hill
    {
      const gx = HX - 2250, gz = HZ - 1620, gy = 68;
      const fortMat = new THREE.MeshStandardMaterial({ color: 0x8b7e70, roughness: 0.92 });
      const keep = new THREE.Mesh(new THREE.BoxGeometry(58, 16, 46), fortMat);
      keep.position.set(gx, gy + 8, gz);
      const upperCitadel = new THREE.Mesh(new THREE.CylinderGeometry(16, 20, 14, 8), fortMat);
      upperCitadel.position.set(gx, gy + 21, gz);
      scene.add(keep, upperCitadel);
      for (const [bx, bz] of [[-28, -22], [28, -22], [-28, 22], [28, 22]]) {
        const bastion = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 7.5, 22, 10), fortMat);
        bastion.position.set(gx + bx, gy + 11, gz + bz);
        scene.add(bastion);
      }
      worldLandmarks.push({ name: 'Golconda Fort Citadel', cx: gx, cz: gz, h: 92, region: 'Hyderabad, India' });
    }

    // 3. Sweeping Nehru Outer Ring Road (ORR) + Airport Express + RCI/Nadergul Link Roads
    const orrLoop = [
      [HX - 3400, HZ + 420],
      [HX - 2350, HZ + 520],
      [HX - 1150, HZ + 620],
      [HX + 150, HZ + 740],
      [HX + 1480, HZ + 620],
      [HX + 2650, HZ - 180],
      [HX + 2980, HZ - 1450],
    ];
    scene.add(buildRoadRibbon(orrLoop, 26, 0.25, 0x262d38, true));
    addFlora.addAvenue('banyan', HX - 1150, HZ + 620, HX + 1480, HZ + 620, 0.2, 24, 24, 1.0);
    addFlora.addAvenue('gulmohar', HX - 1150, HZ + 620, HX + 1480, HZ + 620, 0.2, 16, -24, 1.0);

    // RCI - DRDL Kanchanbagh - Charminar - DPS Nadergul Arterial Road Web
    scene.add(buildRoadRibbon([
      [HX - 1850, HZ + 680],
      [HX - 980, HZ + 460],
      [HX - 120, HZ + 380],
      [HX + 120, HZ - 520],
      [HX + 120, HZ - 1250],
      [HX - 420, HZ - 1650],
      [HX - 885, HZ - 1851],
    ], 16, 0.22, 0x333c4a, true));
    scene.add(buildRoadRibbon([
      [HX - 120, HZ + 380],
      [HX + 680, HZ + 280],
      [HX + 1290, HZ + 142],
      [HX + 2150, HZ - 980],
      [HX + 2498, HZ - 2858],
    ], 14, 0.22, 0x333c4a, true));

    // 4. Sculpted Hussain Sagar Lake & Monolithic White Granite Buddha Statue
    {
      const hx = HX - 900, hz = HZ - 2750;
      const lakeMat = new THREE.MeshStandardMaterial({ color: 0x1d6896, roughness: 0.16, metalness: 0.28 });
      const hsPoly = makeLandPolygon([
        [hx - 540, hz - 320], [hx - 120, hz - 480], [hx + 340, hz - 380], [hx + 520, hz - 120],
        [hx + 440, hz + 260], [hx + 120, hz + 390], [hx - 320, hz + 340], [hx - 580, hz + 60],
      ], lakeMat, 0.35);
      scene.add(hsPoly);

      // Tank Bund / Necklace Road Green Boulevard + Palms around Hussain Sagar
      const tankPark = makeLandPolygon([
        [hx + 430, hz - 240], [hx + 620, hz - 240], [hx + 620, hz + 340], [hx + 430, hz + 340],
      ], 0x3d7c3f, 0.26);
      scene.add(tankPark);
      addFlora.addAvenue('palm', hx + 465, hz - 210, hx + 465, hz + 300, 0.28, 18, 0, 1.15);

      // Iconic Buddha Statue on Rock of Gibraltar Lotus Plinth
      const whiteGranite = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.42 });
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(28, 36, 12, 12), new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.8 }));
      plinth.position.set(hx, 6, hz);
      const lotus = new THREE.Mesh(new THREE.CylinderGeometry(16, 11, 5, 16), whiteGranite);
      lotus.position.set(hx, 14, hz);
      const robe = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 9.5, 22, 12), whiteGranite);
      robe.position.set(hx, 27, hz);
      const head = new THREE.Mesh(new THREE.SphereGeometry(4.4, 12, 10), whiteGranite);
      head.position.set(hx, 41, hz);
      const hand = new THREE.Mesh(new THREE.BoxGeometry(2.4, 5.5, 2.2), whiteGranite);
      hand.position.set(hx + 4.8, 30, hz + 2.5);
      scene.add(plinth, lotus, robe, head, hand);
      worldLandmarks.push({ name: 'Hussain Sagar & Buddha Statue', cx: hx, cz: hz, h: 46, region: 'Hyderabad, India' });
    }

    // 5. Durgam Cheruvu Cable-Stayed Bridge (HITEC City)
    {
      const cx = HX - 1720, cz = HZ - 2100;
      const pylonMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.15 });
      const deckMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78 });
      const cableMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const bridge = new THREE.Group();
      bridge.position.set(cx, 0, cz);
      bridge.rotation.y = 0.62;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(26, 3.2, 420), deckMat);
      deck.position.y = 26;
      bridge.add(deck);
      for (const pz of [-95, 95]) {
        const legL = new THREE.Mesh(new THREE.BoxGeometry(3.5, 68, 5), pylonMat);
        legL.position.set(-7, 36, pz);
        legL.rotation.z = -0.14;
        const legR = new THREE.Mesh(new THREE.BoxGeometry(3.5, 68, 5), pylonMat);
        legR.position.set(7, 36, pz);
        legR.rotation.z = 0.14;
        const cap = new THREE.Mesh(new THREE.BoxGeometry(10, 6, 6), pylonMat);
        cap.position.set(0, 69, pz);
        bridge.add(legL, legR, cap);
        for (const offset of [-65, -38, 38, 65]) {
          for (const sx of [-10, 10]) {
            const pts = [new THREE.Vector3(sx * 0.45, 66, pz), new THREE.Vector3(sx, 27.5, pz + offset)];
            bridge.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), cableMat));
          }
        }
      }
      scene.add(bridge);
      worldLandmarks.push({ name: 'Durgam Cheruvu Cable Bridge', cx, cz, h: 72, region: 'Hyderabad, India' });
    }

    // 6. Sculpted Charminar Monument (Old City Hyderabad @ (-884.9, -1851))
    {
      const chX = HX - 884.9, chZ = HZ - 1851.0;
      const ch = new THREE.Group();
      ch.position.set(chX, 0, chZ);
      const stucco = new THREE.MeshStandardMaterial({ color: 0xf4ece0, roughness: 0.72 });
      const graniteArch = new THREE.MeshStandardMaterial({ color: 0xdccdb8, roughness: 0.78 });

      // Hollow Grand Vaulted Arches Base (32m x 32m x 32m)
      const chShape = new THREE.Shape();
      chShape.moveTo(-16, 0); chShape.lineTo(16, 0); chShape.lineTo(16, 31); chShape.lineTo(-16, 31); chShape.closePath();
      const chHole = new THREE.Path();
      chHole.moveTo(-6.2, 0); chHole.lineTo(-6.2, 13);
      chHole.absarc(0, 13, 6.2, Math.PI, 0, true);
      chHole.lineTo(6.2, 0);
      chShape.holes.push(chHole);

      const wallNS = new THREE.Mesh(new THREE.ExtrudeGeometry(chShape, { depth: 3.6, bevelEnabled: false }), stucco);
      wallNS.position.set(0, 0, -16);
      const wallNS2 = wallNS.clone();
      wallNS2.position.set(0, 0, 12.4);
      const wallEW = new THREE.Mesh(new THREE.ExtrudeGeometry(chShape, { depth: 3.6, bevelEnabled: false }), stucco);
      wallEW.rotation.y = Math.PI / 2;
      wallEW.position.set(-16, 0, 0);
      const wallEW2 = wallEW.clone();
      wallEW2.position.set(12.4, 0, 0);
      const roofDeck = new THREE.Mesh(new THREE.BoxGeometry(33, 4.2, 33), graniteArch);
      roofDeck.position.y = 30.5;
      const gallery = new THREE.Mesh(new THREE.BoxGeometry(27, 6.5, 27), stucco);
      gallery.position.y = 35.5;
      ch.add(wallNS, wallNS2, wallEW, wallEW2, roofDeck, gallery);

      // 4 Iconic Soaring Minarets (56m tall)
      for (const [mx, mz] of [[-14.5, -14.5], [14.5, -14.5], [-14.5, 14.5], [14.5, 14.5]]) {
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.8, 48, 12), stucco);
        shaft.position.set(mx, 24, mz);
        shaft.castShadow = true;
        const balc1 = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 3.6, 1.5, 12), graniteArch);
        balc1.position.set(mx, 28, mz);
        const balc2 = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.1, 1.4, 12), graniteArch);
        balc2.position.set(mx, 44, mz);
        const cupola = new THREE.Mesh(new THREE.SphereGeometry(3.2, 12, 10), stucco);
        cupola.position.set(mx, 50.5, mz);
        cupola.scale.set(1, 1.25, 1);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.45, 4.2, 6), new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.7 }));
        spire.position.set(mx, 55.8, mz);
        ch.add(shaft, balc1, balc2, cupola, spire);
      }
      scene.add(ch);
      worldLandmarks.push({ name: 'Charminar Monument', cx: chX, cz: chZ, h: 56, region: 'Hyderabad, India' });
    }

    // 7. DRDO Township (Kanchanbagh — Quarters, Apollo DRDO, Security Gate, Trees)
    {
      const dx = HX + 120, dz = HZ - 1250;
      const drdoLawn = makeLandPolygon([
        [dx - 460, dz - 440], [dx + 460, dz - 440], [dx + 460, dz + 420], [dx - 460, dz + 420],
      ], 0x457d43, 0.14);
      scene.add(drdoLawn);

      const qWall = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.78 });
      const qTrim = new THREE.MeshStandardMaterial({ color: 0xbf7d58, roughness: 0.82 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.2, metalness: 0.65 });

      // DRDO Township Perimeter Wall & Arch Main Gate
      const gateWall = new THREE.Mesh(new THREE.BoxGeometry(110, 4.5, 2.5), qWall);
      gateWall.position.set(dx - 80, 2.25, dz + 405);
      const gateArch = new THREE.Mesh(new THREE.BoxGeometry(28, 9.5, 6), qTrim);
      gateArch.position.set(dx, 5.2, dz + 405);
      scene.add(gateWall, gateArch, buildTricolorFlag(dx + 22, 0.2, dz + 400, 0.95));

      // Organized G+2 DRDO Lab Quarters Grid (with concrete chajjas & cool roofs)
      for (let row = -1; row <= 1; row++) {
        for (let col = -1; col <= 2; col++) {
          if (row === 0 && col === 0) continue; // leave central parade lawn clear
          const bx = dx + col * 92 - 35;
          const bz = dz + row * 85 - 20;
          const block = new THREE.Mesh(new THREE.BoxGeometry(58, 12, 24), qWall);
          block.position.set(bx, 6, bz);
          block.castShadow = true;
          const sunshade = new THREE.Mesh(new THREE.BoxGeometry(61, 1.4, 27), qTrim);
          sunshade.position.set(bx, 11.8, bz);
          scene.add(block, sunshade);
        }
      }

      // Apollo DRDO Hospital Modern Complex Wing
      const apollo = new THREE.Mesh(new THREE.BoxGeometry(68, 22, 34), qWall);
      apollo.position.set(dx - 240, 11, dz + 165);
      apollo.castShadow = true;
      const apolloGlass = new THREE.Mesh(new THREE.BoxGeometry(54, 15, 35.5), glassMat);
      apolloGlass.position.set(dx - 240, 12, dz + 165);
      const redCross = new THREE.Mesh(new THREE.BoxGeometry(8, 2.4, 1), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      redCross.position.set(dx - 240, 21, dz + 183);
      scene.add(apollo, apolloGlass, redCross);

      addFlora.addCluster('banyan', dx, 0.2, dz, 360, 340, 58, 0.95, 1.45, 201);
      addFlora.addCluster('gulmohar', dx, 0.2, dz, 330, 310, 22, 0.95, 1.3, 202);
      addFlora.addAvenue('banyan', dx, dz - 360, dx, dz + 380, 0.2, 16, 20, 1.15);
      worldLandmarks.push({ name: 'DRDO Township Kanchanbagh', cx: dx, cz: dz, h: 24, region: 'Hyderabad, India' });
    }

    // 8. RCI Township & Dr. APJ Abdul Kalam Vignyanakancha Campus
    {
      const rx = HX - 120, rz = HZ + 380;
      const rciForest = makeLandPolygon([
        [rx - 520, rz - 460], [rx + 520, rz - 460], [rx + 520, rz + 460], [rx - 520, rz + 460],
      ], 0x3b6e3c, 0.14);
      scene.add(rciForest);

      const creamMat = new THREE.MeshStandardMaterial({ color: 0xf1ede4, roughness: 0.72 });
      const domeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.25 });
      const navyTrim = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.5 });

      // RCI Core Directorate + Hardware-in-Loop Simulation Dome + Parade Ground
      const admin = new THREE.Mesh(new THREE.BoxGeometry(92, 18, 42), creamMat);
      admin.position.set(rx, 9, rz - 60);
      admin.castShadow = true;
      const navyBand = new THREE.Mesh(new THREE.BoxGeometry(94, 2.5, 44), navyTrim);
      navyBand.position.set(rx, 17, rz - 60);
      const radome = new THREE.Mesh(new THREE.SphereGeometry(16, 16, 12), domeMat);
      radome.position.set(rx - 140, 14, rz - 95);
      const radomeBase = new THREE.Mesh(new THREE.CylinderGeometry(18, 20, 10, 14), creamMat);
      radomeBase.position.set(rx - 140, 5, rz - 95);
      scene.add(admin, navyBand, radome, radomeBase, buildTricolorFlag(rx + 60, 0.2, rz + 10, 1.1));

      // Vignyanakancha Main Arch Gate & Security Boulevard
      const rciGate = new THREE.Mesh(new THREE.BoxGeometry(34, 11, 8), creamMat);
      rciGate.position.set(rx, 5.5, rz + 280);
      const rciSign = new THREE.Mesh(new THREE.BoxGeometry(30, 3, 9), navyTrim);
      rciSign.position.set(rx, 9.5, rz + 280);
      scene.add(rciGate, rciSign);

      // Residential Township Blocks & Dense Neem/Eucalyptus Woods
      for (const [qx, qz] of [[150, 95], [260, 95], [150, 195], [260, 195], [-210, 110], [-210, 210]]) {
        const q = new THREE.Mesh(new THREE.BoxGeometry(64, 11, 24), creamMat);
        q.position.set(rx + qx, 5.5, rz + qz);
        q.castShadow = true;
        scene.add(q);
      }

      addFlora.addCluster('banyan', rx, 0.2, rz, 440, 390, 90, 1.0, 1.5, 220);
      addFlora.addCluster('gulmohar', rx, 0.2, rz, 400, 350, 24, 0.95, 1.35, 221);
      addFlora.addAvenue('palm', rx - 24, rz + 20, rx - 24, rz + 260, 0.2, 10, 0, 1.1);
      worldLandmarks.push({ name: 'RCI Township Vignyanakancha', cx: rx, cz: rz, h: 30, region: 'Hyderabad, India' });
    }

    // 9. Delhi Public School (DPS Nadergul) — Exact OSM Campus @(HX + 1289.5, HZ + 141.6)
    {
      const sx = HX + 1289.5, sz = HZ + 141.6;
      const dpsGroup = new THREE.Group();
      dpsGroup.position.set(sx, 0, sz);

      // 18-Acre Green Campus Grounds
      const grounds = makeLandPolygon([
        [-130, -105], [140, -105], [140, 125], [-130, 125],
      ], 0x458b46, 0.22);
      scene.add(makeLandPolygon([
        [sx - 130, sz - 105], [sx + 140, sz - 105], [sx + 140, sz + 125], [sx - 130, sz + 125],
      ], 0x458b46, 0.22));
      void grounds;

      const dpsWhite = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.65 });
      const dpsGreen = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.45 }); // Bottle-green DPS signature!
      const dpsGold = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
      const dpsGlass = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.18, metalness: 0.65 });

      // U-shaped Contemporary 3-Story Academic Complex + Glass Atrium Portico
      const mainWing = new THREE.Mesh(new THREE.BoxGeometry(96, 15, 22), dpsWhite);
      mainWing.position.set(-12, 7.5, -24);
      mainWing.castShadow = true;
      const leftWing = new THREE.Mesh(new THREE.BoxGeometry(22, 15, 58), dpsWhite);
      leftWing.position.set(-50, 7.5, 12);
      leftWing.castShadow = true;
      const rightWing = new THREE.Mesh(new THREE.BoxGeometry(22, 15, 58), dpsWhite);
      rightWing.position.set(26, 7.5, 12);
      rightWing.castShadow = true;
      const roofParapet = new THREE.Mesh(new THREE.BoxGeometry(98, 2.2, 24), dpsGreen);
      roofParapet.position.set(-12, 16, -24);
      const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(99, 0.9, 24.5), dpsGold);
      goldTrim.position.set(-12, 14.5, -24);
      const porticoGlass = new THREE.Mesh(new THREE.BoxGeometry(28, 12, 14), dpsGlass);
      porticoGlass.position.set(-12, 6, -8);

      // Athletics Track + Lush Football/Cricket Field right beside main block
      const trackMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.85 });
      const fieldMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.82 });
      const track = new THREE.Mesh(new THREE.BoxGeometry(72, 0.35, 108), trackMat);
      track.position.set(82, 0.35, 8);
      const innerField = new THREE.Mesh(new THREE.BoxGeometry(56, 0.42, 90), fieldMat);
      innerField.position.set(82, 0.42, 8);

      // 5 Parked Signature Yellow DPS School Buses along Bus Bay
      const busMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 });
      const winMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25 });
      for (let b = 0; b < 5; b++) {
        const bx = -75 + b * 14;
        const bus = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.6, 10.5), busMat);
        bus.position.set(bx, 1.9, 76);
        bus.castShadow = true;
        const win = new THREE.Mesh(new THREE.BoxGeometry(4.3, 1.3, 8.2), winMat);
        win.position.set(bx, 2.5, 76);
        dpsGroup.add(bus, win);
      }

      dpsGroup.add(mainWing, leftWing, rightWing, roofParapet, goldTrim, porticoGlass, track, innerField);
      scene.add(dpsGroup, buildTricolorFlag(sx - 12, 0.3, sz + 44, 0.85));

      addFlora.addAvenue('palm', sx - 90, sz + 92, sx + 95, sz + 92, 0.25, 10, 0, 1.0);
      addFlora.addCluster('banyan', sx, 0.25, sz, 115, 92, 22, 0.85, 1.25, 240);
      addFlora.addCluster('gulmohar', sx, 0.25, sz, 105, 85, 8, 0.85, 1.2, 241);
      addFlora.addCluster('shrub', sx - 12, 0.3, sz + 18, 28, 18, 12, 0.8, 1.2, 242);
      worldLandmarks.push({ name: 'DPS Nadergul Campus', cx: sx, cz: sz, h: 20, region: 'Hyderabad, India' });
    }

    // 10. RGIA — Rajiv Gandhi International Airport (VOHS, Shamshabad) Dual Parallel Runways + Wave Terminal
    {
      const ax = HX - 1900, az = HZ + 890;
      scene.add(makeLandPolygon([
        [ax - 1250, az - 180], [ax + 1250, az - 180], [ax + 1250, az + 820], [ax - 1250, az + 820],
      ], 0x456945, 2.0));

      const rwy09L = buildRunwayStrip({
        id: 'VOHS-09L', airportCode: 'VOHS', label: 'Hyderabad RGIA (VOHS) · RWY 09L/27R',
        cx: ax, cz: az + 340, yElev: 2.5, length: 2050, width: 52, headingDeg: 90, numA: '09L', numB: '27R',
      });
      scene.add(rwy09L.group);
      runways.push(rwy09L.runwayData);
      animatedStrobes.push(...rwy09L.approachStrobes);

      const rwy09R = buildRunwayStrip({
        id: 'VOHS-09R', airportCode: 'VOHS', label: 'Hyderabad RGIA (VOHS) · RWY 09R/27L',
        cx: ax, cz: az + 600, yElev: 2.5, length: 2200, width: 58, headingDeg: 90, numA: '09R', numB: '27L',
      });
      scene.add(rwy09R.group);
      runways.push(rwy09R.runwayData);
      animatedStrobes.push(...rwy09R.approachStrobes);

      addTaxiway({ cx: ax, cz: az + 225, yElev: 2.38, length: 1980, width: 26, headingDeg: 90, signText: 'A' });
      addTaxiway({ cx: ax, cz: az + 470, yElev: 2.38, length: 2040, width: 24, headingDeg: 90, signText: 'B' });
      for (const tx of [ax - 920, ax, ax + 920]) {
        addTaxiway({ cx: tx, cz: az + 282, yElev: 2.38, length: 112, width: 24, headingDeg: 0, withHoldShort: true, signText: '09L' });
        addTaxiway({ cx: tx, cz: az + 535, yElev: 2.38, length: 120, width: 24, headingDeg: 0, withHoldShort: true, signText: '09R' });
      }
      addApronPad(ax, 2.18, az + 95, 1100, 220);

      // Sculpted RGIA White Wave Tensile Canopy & Concourse
      scene.add(buildAirportTerminal(ax, az, 2.5, 0, 540, 6, 0x0ea5e9, true, 1));
      const waveCanopy = new THREE.Mesh(
        new THREE.CylinderGeometry(72, 85, 8, 16, 1, false, 0, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24, metalness: 0.25 })
      );
      waveCanopy.position.set(ax, 24, az + 8);
      waveCanopy.scale.set(3.8, 0.65, 0.52);
      scene.add(waveCanopy, buildTricolorFlag(ax + 160, 2.5, az - 110, 1.25));

      airportDecks.push({ code: 'VOHS', label: 'Hyderabad RGIA Airport', minX: ax - 1250, maxX: ax + 1250, minZ: az - 180, maxZ: az + 820, yElev: 2.5 });
      gates.push({
        id: 'VOHS-D1', airportCode: 'VOHS', name: 'Hyderabad RGIA (VOHS) · Gate D1',
        desc: 'Parked at RGIA International Departure Gate beside IndiGo & Air India',
        x: ax - 90, yElev: 2.5, z: az + 86, hdgDeg: 180,
      });

      scene.add(buildHangar(ax - 620, az + 75, 2.5, 0, 0x0f172a, 0x38bdf8));
      scene.add(buildHangar(ax + 620, az + 75, 2.5, 0, 0x7f1d1d, 0xfacc15));
      scene.add(buildFuelFarm(ax + 740, az + 120, 2.5));
      const atcRg = buildATCTower(ax + 380, az + 185, 2.5, 0x0ea5e9);
      scene.add(atcRg.group);
      animatedRadars.push(atcRg.radarGroup);
      const wsRg = buildWindsock(ax - 950, az + 420, 2.5);
      scene.add(wsRg.group);
      animatedWindsocks.push(wsRg.sockGroup);

      addFlora.addAvenue('palm', ax - 420, az - 85, ax + 420, az - 85, 2.5, 20, 0, 1.2);
      addFlora.addCluster('banyan', ax - 850, 2.5, az - 85, 180, 65, 20, 0.9, 1.3, 260);
      worldLandmarks.push({ name: 'RGIA Hyderabad Airport (VOHS)', cx: ax, cz: az, h: 80, region: 'Hyderabad, India' });
    }

    // 11. Nadergul Airfield (Telangana Aviation Academy, VNDG) @ (HX + 2498, HZ - 2858)
    {
      const nx = HX + 2498, nz = HZ - 2858;
      scene.add(makeLandPolygon([
        [nx - 320, nz - 600], [nx + 320, nz - 600], [nx + 320, nz + 600], [nx - 320, nz + 600],
      ], 0x457342, 2.0));

      const rwyNd = buildRunwayStrip({
        id: 'VNDG-14', airportCode: 'VNDG', label: 'Nadergul Airfield · RWY 14/32',
        cx: nx, cz: nz, yElev: 2.5, length: 980, width: 38, headingDeg: 140, numA: '14', numB: '32', hasApproach: false,
      });
      scene.add(rwyNd.group);
      runways.push(rwyNd.runwayData);

      addApronPad(nx + 150, 2.18, nz + 60, 140, 240);
      scene.add(buildAirportTerminal(nx + 215, nz + 60, 2.5, -Math.PI / 2, 130, 2, 0x16a34a, false, 0));
      scene.add(buildHangar(nx + 190, nz - 110, 2.5, -Math.PI / 2, 0x1e3a8a, 0x22c55e));
      const wsNd = buildWindsock(nx + 95, nz - 260, 2.5);
      scene.add(wsNd.group);
      animatedWindsocks.push(wsNd.sockGroup);

      airportDecks.push({ code: 'VNDG', label: 'Nadergul Aviation Academy', minX: nx - 320, maxX: nx + 320, minZ: nz - 600, maxZ: nz + 600, yElev: 2.5 });
      gates.push({
        id: 'VNDG-A1', airportCode: 'VNDG', name: 'Nadergul Flight School · Apron A1',
        desc: 'Parked at Nadergul Aviation Academy just north of DPS Nadergul',
        x: nx + 140, yElev: 2.5, z: nz + 60, hdgDeg: 270,
      });
      addFlora.addCluster('banyan', nx - 210, 2.5, nz - 120, 65, 220, 18, 0.9, 1.3, 275);
      worldLandmarks.push({ name: 'Nadergul Airfield (VNDG)', cx: nx, cz: nz, h: 24, region: 'Hyderabad, India' });
    }

    // 12. Hyderabad Planned Residential Colonies (Surya Township, Libra Avenue,
    //     Nakshatra Colony, Badangpet, Balapur, Gurramguda, Jubilee Hills)
    const COLONIES = [
      {
        id: 'SURYA', name: 'Surya Township Colony',
        desc: 'Balapur-Badangpet residential grid with villas, park & entrance arch',
        cx: HX + 480, cz: HZ - 480, w: 360, d: 310,
        palette: [0xfef3c7, 0xf8fafc, 0xfed7aa, 0xfde68a], roofHex: 0xc2410c, gateHex: 0xf97316, pitchedVillas: true, density: 4, seed: 301,
      },
      {
        id: 'LIBRA', name: 'Libra Avenue Villa Community',
        desc: 'Nadergul gated villa township beside MVSR & DPS Nadergul Road',
        cx: HX + 980, cz: HZ - 520, w: 340, d: 290,
        palette: [0xf1f5f9, 0xfecdd3, 0xfde68a, 0xd1fae5], roofHex: 0xb91c1c, gateHex: 0x0284c7, pitchedVillas: true, density: 4, seed: 302,
      },
      {
        id: 'NAKSHATRA', name: 'Nakshatra Colony & Villas',
        desc: 'Nadergul-Badangpet sunlit residential avenue with park & palm boulevard',
        cx: HX + 1560, cz: HZ - 420, w: 350, d: 300,
        palette: [0xe0f2fe, 0xf8fafc, 0xfef08a, 0xdcfce7], roofHex: 0x15803d, gateHex: 0x7c3aed, pitchedVillas: true, density: 4, seed: 303,
      },
      {
        id: 'BADANGPET', name: 'Badangpet Main Colony',
        desc: 'Bustling residential township & shops connecting Kanchanbagh & Nadergul',
        cx: HX + 620, cz: HZ - 920, w: 320, d: 280,
        palette: [0xf3e8ff, 0xfef3c7, 0xf8fafc, 0xfecaca], roofHex: 0x0369a1, gateHex: 0x0ea5e9, pitchedVillas: false, density: 4, seed: 304,
      },
      {
        id: 'BALAPUR', name: 'Balapur & Royal Colony',
        desc: 'Green residential enclave bordering RCI Vignyanakancha & Balapur Lake',
        cx: HX - 260, cz: HZ - 340, w: 330, d: 280,
        palette: [0xf8fafc, 0xfde68a, 0xe2e8f0, 0xdcfce7], roofHex: 0xb45309, gateHex: 0x16a34a, pitchedVillas: true, density: 4, seed: 305,
      },
      {
        id: 'GURRAMGUDA', name: 'Gurramguda / Sri Sri Enclave',
        desc: 'Eastern Nadergul residential neighborhood & college quarters',
        cx: HX + 1620, cz: HZ - 960, w: 330, d: 280,
        palette: [0xfef9c3, 0xf1f5f9, 0xffe4e6, 0xe0f2fe], roofHex: 0xd97706, gateHex: 0xea580c, pitchedVillas: false, density: 4, seed: 306,
      },
      {
        id: 'JUBILEE', name: 'Jubilee & Banjara Hills Enclave',
        desc: 'Hilltop luxury residences nestled among Deccan granite boulders & trees',
        cx: HX - 2220, cz: HZ - 2350, w: 360, d: 300,
        palette: [0xf8fafc, 0xfef3c7, 0xe0f2fe, 0xf1f5f9], roofHex: 0x334155, gateHex: 0x1e293b, pitchedVillas: true, density: 4, seed: 307,
      },
    ];

    for (const col of COLONIES) {
      buildResidentialColony(scene, addFlora, makeLandPolygon, col);
      worldLandmarks.push({ name: col.name, cx: col.cx, cz: col.cz, h: 24, region: 'Hyderabad, India' });
      if (carSpawns) {
        carSpawns.push({
          tag: 'HYD COLONY',
          name: `Drive · ${col.name}`,
          desc: col.desc,
          x: col.cx, yElev: 0.3, z: col.cz + col.d * 0.42, hdgDeg: 180,
        });
      }
    }

    // Arterial connecting road between Surya Township, Libra Avenue, Nakshatra & DPS Nadergul
    scene.add(buildRoadRibbon([
      [HX - 260, HZ - 340],
      [HX + 480, HZ - 480],
      [HX + 980, HZ - 520],
      [HX + 1560, HZ - 420],
      [HX + 1289.5, HZ + 141.6],
    ], 13, 0.24, 0x333c4a, true));

    if (carSpawns) {
      carSpawns.push(
        { tag: 'DRDO / RCI', name: 'Drive · DRDO Township Kanchanbagh', desc: 'Explore DRDO quarters, Apollo DRDO Hospital & green lanes by car', x: HX + 120, yElev: 0.3, z: HZ - 1250 + 365, hdgDeg: 0 },
        { tag: 'DRDO / RCI', name: 'Drive · RCI Township Vignyanakancha', desc: 'Drive through lush neem woods & RCI Main Gate boulevard', x: HX - 120, yElev: 0.3, z: HZ + 380 + 250, hdgDeg: 0 },
        { tag: 'SCHOOL', name: 'Drive · DPS Nadergul Campus', desc: 'Drive past yellow school buses, football oval & green campus', x: HX + 1289.5, yElev: 0.3, z: HZ + 141.6 + 98, hdgDeg: 90 },
        { tag: 'AIRPORT', name: 'Drive · Hyderabad RGIA Departure Ramp', desc: 'Drive along RGIA Terminal wave canopy & runway apron', x: HX - 1900, yElev: 2.5, z: HZ + 890 + 110, hdgDeg: 90 },
        { tag: 'HERITAGE', name: 'Drive · Charminar & Old City Plaza', desc: 'Cruise up to Charminar & Mecca Masjid in downtown Hyderabad', x: HX - 885, yElev: 0.3, z: HZ - 1851 + 75, hdgDeg: 0 }
      );
    }
  }

  return { createFloraBuilder, upgradeMumbaiIndia, buildHyderabadRegion };
})();
