/**
 * PTFS-style Multi-Region Airports, Textured Taxiways, Aprons, Hold-Short Bars,
 * Airport Signs, Blue Taxiway Lights, Terminals, Runways, Bridges & Landmarks.
 */
window.PTFSWorld = (() => {
  const REGIONS = [
    { id: 'nyc', name: 'New York City', offsetX: 0, offsetZ: 0 },
    { id: 'dubai', name: 'Dubai, UAE', offsetX: 6200, offsetZ: -800 },
    { id: 'india', name: 'Mumbai / India', offsetX: -6000, offsetZ: -800 },
    { id: 'hyderabad', name: 'Hyderabad, India', offsetX: -26000, offsetZ: 2000 },
  ];

  // Crisp procedural runway texture with weathered asphalt, tire marks, numbers & piano keys
  function createRunwayTexture(numA, numB) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 2048;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#22262d';
    ctx.fillRect(0, 0, 512, 2048);

    // Concrete/asphalt grain bands
    for (let y = 0; y < 2048; y += 64) {
      ctx.fillStyle = y % 128 === 0 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(0, y, 512, 64);
    }
    // Tire skid rubber zone
    ctx.fillStyle = 'rgba(10, 12, 16, 0.45)';
    ctx.fillRect(190, 160, 132, 1728);

    // Crisp side edge lines + displaced threshold chevrons
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(18, 24, 12, 2000);
    ctx.fillRect(482, 24, 12, 2000);

    for (const endY of [40, 1900]) {
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(52 + i * 54, endY, 26, 108);
      }
    }
    for (const y of [320, 440, 1520, 1640]) {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(120, y, 52, 28);
      ctx.fillRect(340, y, 52, 28);
    }
    ctx.fillRect(105, 560, 62, 76);
    ctx.fillRect(345, 560, 62, 76);
    ctx.fillRect(105, 1412, 62, 76);
    ctx.fillRect(345, 1412, 62, 76);

    ctx.fillStyle = '#f8fafc';
    for (let y = 300; y < 1740; y += 90) {
      ctx.fillRect(249, y, 14, 48);
    }

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 92px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.save();
    ctx.translate(256, 1815);
    ctx.fillText(numA, 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(256, 235);
    ctx.rotate(Math.PI);
    ctx.fillText(numB, 0, 0);
    ctx.restore();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  // Authentic PTFS-style Taxiway texture: weathered asphalt + double yellow edge lines + center yellow line
  function createTaxiwayTexture(repeatLen = 12) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2d333d';
    ctx.fillRect(0, 0, 256, 512);

    // Expansion joint seams
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    for (let y = 0; y < 512; y += 64) {
      ctx.fillRect(0, y, 256, 2);
    }
    // Subtle center wear
    ctx.fillStyle = 'rgba(15, 18, 24, 0.25)';
    ctx.fillRect(96, 0, 64, 512);

    // Double yellow edge lines
    ctx.fillStyle = '#facc15';
    ctx.fillRect(14, 0, 6, 512);
    ctx.fillRect(24, 0, 6, 512);
    ctx.fillRect(226, 0, 6, 512);
    ctx.fillRect(236, 0, 6, 512);

    // Central yellow taxi centerline with black border
    ctx.fillStyle = '#111827';
    ctx.fillRect(121, 0, 14, 512);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(124, 0, 8, 512);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, repeatLen);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  // Runway Hold-Short Bar texture (2 solid + 2 dashed yellow lines)
  function createHoldShortTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#2d333d';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 22, 256, 12);
    ctx.fillRect(0, 42, 256, 12);
    for (let x = 8; x < 256; x += 36) {
      ctx.fillRect(x, 66, 22, 12);
      ctx.fillRect(x, 86, 22, 12);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Concrete Apron texture with expansion tiles & yellow gate lead-in T-markings
  function createApronTexture(repeatX = 12, repeatZ = 6) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#474f5a';
    ctx.fillRect(0, 0, 512, 512);

    // Concrete slab grid
    ctx.strokeStyle = 'rgba(20, 24, 30, 0.32)';
    ctx.lineWidth = 3;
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

    // Yellow gate parking lead-in line & stop bars
    ctx.fillStyle = '#facc15';
    ctx.fillRect(252, 40, 8, 430);
    ctx.fillRect(216, 140, 80, 8);
    ctx.fillRect(226, 210, 60, 8);

    // Red safety clearance perimeter box
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.72)';
    ctx.lineWidth = 4;
    ctx.strokeRect(46, 56, 420, 390);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatZ);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  // PTFS-style Airport Taxiway Sign (Location = yellow on black, Direction = black on yellow)
  function createTaxiSign(text, isLocation = false) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    const ctx = c.getContext('2d');
    ctx.fillStyle = isLocation ? '#111827' : '#facc15';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = isLocation ? '#facc15' : '#111827';
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 244, 84);
    ctx.fillStyle = isLocation ? '#facc15' : '#111827';
    ctx.font = 'bold 48px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 50);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 3.2, 0.8),
      [
        new THREE.MeshBasicMaterial({ color: 0x1e293b }),
        new THREE.MeshBasicMaterial({ color: 0x1e293b }),
        new THREE.MeshBasicMaterial({ color: 0x1e293b }),
        new THREE.MeshBasicMaterial({ color: 0x1e293b }),
        new THREE.MeshBasicMaterial({ map: tex }),
        new THREE.MeshBasicMaterial({ map: tex }),
      ]
    );
    return sign;
  }

  function buildTaxiwayStrip({ cx, cz, yElev, length, width = 26, headingDeg = 0, withHoldShort = false, signText = null }) {
    const g = new THREE.Group();
    const rad = (headingDeg * Math.PI) / 180;
    g.position.set(cx, yElev, cz);
    g.rotation.y = -rad;

    const tex = createTaxiwayTexture(Math.max(1, Math.round(length / 45)));
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(width, 0.5, length),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88 })
    );
    mesh.position.y = -0.2;
    mesh.receiveShadow = true;
    g.add(mesh);

    // Blue omnidirectional taxiway edge lights!
    const blueLightMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const step = Math.max(45, Math.min(85, length / 6));
    for (let z = -length / 2 + 16; z <= length / 2 - 16; z += step) {
      for (const sx of [-width / 2 - 1.2, width / 2 + 1.2]) {
        const l = new THREE.Mesh(new THREE.SphereGeometry(0.65, 5, 5), blueLightMat);
        l.position.set(sx, 0.55, z);
        g.add(l);
      }
    }

    if (withHoldShort) {
      const hs = new THREE.Mesh(
        new THREE.PlaneGeometry(width, 10),
        new THREE.MeshStandardMaterial({ map: createHoldShortTexture(), roughness: 0.85 })
      );
      hs.rotation.x = -Math.PI / 2;
      hs.position.set(0, 0.08, length / 2 - 18);
      g.add(hs);
    }

    if (signText) {
      const sign = createTaxiSign(signText, false);
      sign.position.set(width / 2 + 6, 1.8, 0);
      g.add(sign);
    }

    return g;
  }

  function createHelipadTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(128, 128, 96, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 116px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('H', 128, 134);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createRoadGridTexture(groundHex = '#4b5563', lineHex = '#9ca3af') {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = groundHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(20, 24, 30, 0.42)';
    ctx.fillRect(0, 0, 256, 18);
    ctx.fillRect(0, 124, 256, 16);
    ctx.fillRect(0, 0, 18, 256);
    ctx.fillRect(124, 0, 16, 256);
    ctx.fillStyle = lineHex;
    for (let i = 0; i < 256; i += 24) {
      ctx.fillRect(i, 8, 10, 2);
      ctx.fillRect(i, 131, 10, 2);
      ctx.fillRect(8, i, 2, 10);
      ctx.fillRect(131, i, 2, 10);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(22, 22);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeLandPolygon(ptsXZ, colorOrMat, yPos = 0.0) {
    const shape = new THREE.Shape();
    ptsXZ.forEach(([x, z], idx) => {
      if (idx === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    const geom = new THREE.ShapeGeometry(shape);
    geom.rotateX(-Math.PI / 2);
    const uv = geom.attributes.uv;
    if (uv) {
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, uv.getX(i) * 0.00045, uv.getY(i) * 0.00045);
      }
    }
    const mat = typeof colorOrMat === 'number'
      ? new THREE.MeshStandardMaterial({ color: colorOrMat, roughness: 0.92, metalness: 0.02 })
      : colorOrMat;
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.y = yPos;
    mesh.receiveShadow = true;
    return mesh;
  }

  const GATE_AIRLINE_COLORS = [
    { name: 'IndiGo', body: 0xf8fafc, tail: 0x1b3687, eng: 0x1b3687 },
    { name: 'Air India', body: 0xfaf8f5, tail: 0x581c87, eng: 0xb91c1c },
    { name: 'AI Express', body: 0xf8fafc, tail: 0xea580c, eng: 0xea580c },
    { name: 'SpiceJet', body: 0xf8fafc, tail: 0xdc2626, eng: 0xdc2626 },
    { name: 'Qatar', body: 0xf1efe9, tail: 0x5c0632, eng: 0x5c0632 },
    { name: 'Emirates', body: 0xfafaf9, tail: 0xdc2626, eng: 0xf8fafc },
  ];

  function buildParkedGateAirliner(themeIdx = 0) {
    const t = GATE_AIRLINE_COLORS[themeIdx % GATE_AIRLINE_COLORS.length];
    const g = new THREE.Group();
    const white = new THREE.MeshStandardMaterial({ color: t.body, roughness: 0.26, metalness: 0.14 });
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.28, metalness: 0.2 });
    const tailMat = new THREE.MeshStandardMaterial({ color: t.tail, roughness: 0.3 });
    const engMat = new THREE.MeshStandardMaterial({ color: t.eng, roughness: 0.3, metalness: 0.22 });
    const darkGlass = new THREE.MeshStandardMaterial({ color: 0x0b1526, roughness: 0.1, metalness: 0.7 });

    // Sculpted fuselage (nose -> cabin -> upswept tailcone)
    const fusePts = [
      new THREE.Vector2(0.05, -16.8),
      new THREE.Vector2(0.95, -15.4),
      new THREE.Vector2(1.9, -12.6),
      new THREE.Vector2(2.05, 6.2),
      new THREE.Vector2(1.15, 12.2),
      new THREE.Vector2(0.25, 16.0),
    ];
    const bodyGeo = new THREE.LatheGeometry(fusePts, 20);
    bodyGeo.rotateX(Math.PI / 2);
    const body = new THREE.Mesh(bodyGeo, white);
    body.position.y = 3.2;
    body.castShadow = true;

    // Flush wraparound cockpit windscreen matching tapered nosecone contour
    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(1.62, 1.38, 0.72, 16, 1, false, Math.PI * 0.68, Math.PI * 0.64),
      darkGlass
    );
    glass.rotation.x = Math.PI / 2;
    glass.position.set(0, 3.21, -13.95);

    // Swept Tapered Airliner Wings + Blended Winglets
    const wingShape = new THREE.Shape();
    wingShape.moveTo(1.2, -3.5);
    wingShape.lineTo(15.2, 2.8);
    wingShape.lineTo(15.2, 4.9);
    wingShape.lineTo(5.8, 3.2);
    wingShape.lineTo(1.2, 3.2);
    wingShape.closePath();
    const rwGeo = new THREE.ExtrudeGeometry(wingShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
    rwGeo.rotateX(Math.PI / 2);
    const rw = new THREE.Mesh(rwGeo, wingMat);
    rw.position.set(0, 2.55, 0);
    rw.rotation.z = 0.06;
    rw.castShadow = true;

    const lwShape = new THREE.Shape();
    lwShape.moveTo(-1.2, -3.5);
    lwShape.lineTo(-15.2, 2.8);
    lwShape.lineTo(-15.2, 4.9);
    lwShape.lineTo(-5.8, 3.2);
    lwShape.lineTo(-1.2, 3.2);
    lwShape.closePath();
    const lwGeo = new THREE.ExtrudeGeometry(lwShape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
    lwGeo.rotateX(Math.PI / 2);
    const lw = new THREE.Mesh(lwGeo, wingMat);
    lw.position.set(0, 2.55, 0);
    lw.rotation.z = -0.06;
    lw.castShadow = true;

    for (const sx of [-1, 1]) {
      const tip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.1, 1.35), tailMat);
      tip.position.set(sx * 15.25, 4.35, 4.1);
      tip.rotation.z = -sx * 0.25;
      g.add(tip);
    }

    // Swept Tapered Vertical Tail Fin + Swept Horizontal Stabilizers
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, 0);
    tailShape.lineTo(4.4, 0);
    tailShape.lineTo(7.4, 6.2);
    tailShape.lineTo(5.2, 6.2);
    tailShape.closePath();
    const finGeo = new THREE.ExtrudeGeometry(tailShape, { depth: 0.32, bevelEnabled: false });
    finGeo.rotateY(-Math.PI / 2);
    const tail = new THREE.Mesh(finGeo, tailMat);
    tail.position.set(0.16, 4.1, 9.8);
    tail.castShadow = true;

    const hStabShape = new THREE.Shape();
    hStabShape.moveTo(0, 0);
    hStabShape.lineTo(5.6, 2.2);
    hStabShape.lineTo(5.6, 3.4);
    hStabShape.lineTo(0, 2.4);
    hStabShape.closePath();
    const hRGeo = new THREE.ExtrudeGeometry(hStabShape, { depth: 0.2, bevelEnabled: false });
    hRGeo.rotateX(Math.PI / 2);
    const hR = new THREE.Mesh(hRGeo, wingMat);
    hR.position.set(0, 3.65, 11.4);
    const hLShape = new THREE.Shape();
    hLShape.moveTo(0, 0);
    hLShape.lineTo(-5.6, 2.2);
    hLShape.lineTo(-5.6, 3.4);
    hLShape.lineTo(0, 2.4);
    hLShape.closePath();
    const hLGeo = new THREE.ExtrudeGeometry(hLShape, { depth: 0.2, bevelEnabled: false });
    hLGeo.rotateX(Math.PI / 2);
    const hL = new THREE.Mesh(hLGeo, wingMat);
    hL.position.set(0, 3.65, 11.4);

    // Underwing Turbofan Nacelles & Pylons
    for (const ex of [-5.8, 5.8]) {
      const eng = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 0.86, 4.1, 14), engMat);
      eng.rotation.x = Math.PI / 2;
      eng.position.set(ex, 1.55, -2.0);
      const lip = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.1, 8, 16), wingMat);
      lip.position.set(ex, 1.55, -4.05);
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.5, 2.4), wingMat);
      pylon.position.set(ex, 2.35, -1.0);
      g.add(eng, lip, pylon);
    }

    // Tricycle landing gear struts
    const gearMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 });
    for (const [gx, gz] of [[0, -12.2], [-3.2, 0.5], [3.2, 0.5]]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.45, 10), gearMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(gx, 0.55, gz);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.0, 6), wingMat);
      leg.position.set(gx, 1.5, gz);
      g.add(wheel, leg);
    }

    g.add(body, glass, rw, lw, tail, hR, hL);
    return g;
  }

  function buildAirportTerminal(x, z, yBase, rotY, width = 220, gatesCount = 3, accentHex = 0x0284c7, withParkedPlanes = true, themeSeed = 0) {
    const g = new THREE.Group();
    g.position.set(x, yBase, z);
    g.rotation.y = rotY;

    const concrete = new THREE.MeshStandardMaterial({ color: 0xdbe2ea, roughness: 0.72 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x1e40af, roughness: 0.16, metalness: 0.72 });
    const roof = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.4 });
    const accent = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.35 });

    const core = new THREE.Mesh(new THREE.BoxGeometry(width, 18, 42), concrete);
    core.position.y = 9;
    core.castShadow = true;
    core.receiveShadow = true;
    const glassWall = new THREE.Mesh(new THREE.BoxGeometry(width - 8, 13, 44), glass);
    glassWall.position.y = 10;
    const overhang = new THREE.Mesh(new THREE.BoxGeometry(width + 18, 2.5, 56), roof);
    overhang.position.y = 19.5;
    overhang.castShadow = true;
    const signStrip = new THREE.Mesh(new THREE.BoxGeometry(width + 12, 2.2, 1.5), accent);
    signStrip.position.set(0, 20.5, 28);
    g.add(core, glassWall, overhang, signStrip);

    const spacing = width / (gatesCount + 0.5);
    for (let i = 0; i < gatesCount; i++) {
      const gx = -width / 2 + spacing * (i + 0.75);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.8, 26), concrete);
      bridge.position.set(gx, 6.2, 33);
      bridge.castShadow = true;
      const rotunda = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 6.5, 10), accent);
      rotunda.position.set(gx, 3.2, 46);
      g.add(bridge, rotunda);

      if (withParkedPlanes && i % 2 === 0) {
        const plane = buildParkedGateAirliner(themeSeed + i);
        plane.position.set(gx + 3, 0, 62);
        plane.rotation.y = Math.PI;
        g.add(plane);
      }
    }
    return g;
  }

  function buildATCTower(x, z, yBase, accentHex = 0x38bdf8) {
    const g = new THREE.Group();
    g.position.set(x, yBase, z);
    const concrete = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.78 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.15, metalness: 0.75 });
    const accent = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.4 });

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(7, 10.5, 58, 8), concrete);
    shaft.position.y = 29;
    shaft.castShadow = true;
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(14, 10, 12, 10), glass);
    cab.position.y = 63;
    cab.castShadow = true;
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(15.5, 14.5, 3, 10), concrete);
    roof.position.y = 70;

    const radarGroup = new THREE.Group();
    radarGroup.position.y = 75;
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.2, 6, 6), accent);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(11, 1.8, 1.5), accent);
    bar.position.y = 3;
    radarGroup.add(mast, bar);

    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(1.6, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0x22c55e })
    );
    beacon.position.y = 80;
    g.add(shaft, cab, roof, radarGroup, beacon);
    return { group: g, radarGroup };
  }

  function buildHangar(x, z, yBase, rotY, colorHex = 0x334155, stripeHex = 0xef4444) {
    const g = new THREE.Group();
    g.position.set(x, yBase, z);
    g.rotation.y = rotY;
    const wallMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.65, metalness: 0.3 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.45, metalness: 0.4 });
    const trimMat = new THREE.MeshStandardMaterial({ color: stripeHex, roughness: 0.4 });

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(4, 20, 62), wallMat);
    leftWall.position.set(-28, 10, 0);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(4, 20, 62), wallMat);
    rightWall.position.set(28, 10, 0);
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(60, 20, 4), wallMat);
    backWall.position.set(0, 10, 29);

    const archRoof = new THREE.Mesh(
      new THREE.CylinderGeometry(30.5, 30.5, 64, 16, 1, false, 0, Math.PI),
      roofMat
    );
    archRoof.rotation.z = Math.PI / 2;
    archRoof.rotation.y = Math.PI / 2;
    archRoof.position.set(0, 20, 0);
    archRoof.scale.set(1, 0.48, 1);

    const frontSign = new THREE.Mesh(new THREE.BoxGeometry(58, 3, 2), trimMat);
    frontSign.position.set(0, 22, -30);

    for (const m of [leftWall, rightWall, backWall, archRoof, frontSign]) {
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
    }
    return g;
  }

  function buildFuelFarm(x, z, yBase) {
    const g = new THREE.Group();
    g.position.set(x, yBase, z);
    const tankMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45, metalness: 0.35 });
    const bandMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
    for (const tx of [-12, 12]) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 14, 16), tankMat);
      tank.position.set(tx, 7, 0);
      tank.castShadow = true;
      const band = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 8.2, 2.2, 16), bandMat);
      band.position.set(tx, 10, 0);
      g.add(tank, band);
    }
    return g;
  }

  function buildWindsock(x, z, yBase) {
    const g = new THREE.Group();
    g.position.set(x, yBase, z);
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.35, 11, 6),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })
    );
    pole.position.y = 5.5;
    const sockGroup = new THREE.Group();
    sockGroup.position.set(0, 10.6, 0);
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(1.1, 6.2, 10, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.7, side: THREE.DoubleSide })
    );
    cone.rotation.z = -Math.PI / 2;
    cone.position.x = 3.2;
    sockGroup.add(cone);
    g.add(pole, sockGroup);
    return { group: g, sockGroup };
  }

  function buildRunwayStrip({ id, airportCode, label, cx, cz, yElev, length, width, headingDeg, numA, numB, hasApproach = true }) {
    const group = new THREE.Group();
    const rad = (headingDeg * Math.PI) / 180;
    group.position.set(cx, yElev, cz);
    group.rotation.y = -rad;

    const rwyTex = createRunwayTexture(numA, numB);
    const rwyMat = new THREE.MeshStandardMaterial({ map: rwyTex, roughness: 0.85, metalness: 0.05 });
    const rwyMesh = new THREE.Mesh(new THREE.BoxGeometry(width, 0.8, length), rwyMat);
    rwyMesh.position.y = -0.35;
    rwyMesh.receiveShadow = true;
    group.add(rwyMesh);

    const edgeMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const papiRed = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const papiWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (let z = -length / 2 + 40; z <= length / 2 - 40; z += 95) {
      for (const sx of [-width / 2 - 2, width / 2 + 2]) {
        const light = new THREE.Mesh(new THREE.SphereGeometry(0.9, 6, 6), edgeMat);
        light.position.set(sx, 0.7, z);
        group.add(light);
      }
    }

    for (const pz of [length / 2 - 190, -length / 2 + 190]) {
      for (let i = 0; i < 4; i++) {
        const pLight = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 2.2), i < 2 ? papiWhite : papiRed);
        pLight.position.set(-width / 2 - 10 - i * 4.5, 0.9, pz);
        group.add(pLight);
      }
    }

    const approachStrobes = [];
    if (hasApproach) {
      const strobeMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
      for (const dir of [-1, 1]) {
        for (let k = 1; k <= 6; k++) {
          const z = dir * (length / 2 + k * 42);
          const bar = new THREE.Mesh(new THREE.BoxGeometry(k === 4 ? 26 : 12, 0.8, 1.5), edgeMat);
          bar.position.set(0, 0.5, z);
          const flasher = new THREE.Mesh(new THREE.SphereGeometry(1.4, 6, 6), strobeMat.clone());
          flasher.position.set(0, 1.4, z);
          approachStrobes.push({ mesh: flasher, step: 6 - k });
          group.add(bar, flasher);
        }
      }
    }

    const fwdX = Math.sin(rad);
    const fwdZ = -Math.cos(rad);
    const spawnDist = length / 2 - 90;
    const spawnX = cx - fwdX * spawnDist;
    const spawnZ = cz - fwdZ * spawnDist;

    return {
      group,
      approachStrobes,
      runwayData: {
        id, airportCode, label, cx, cz, yElev, length, width, headingDeg, rad, spawnX, spawnZ,
      },
    };
  }

  function buildWorld(scene) {
    const runways = [];
    const gates = [];
    const airportDecks = [];
    const taxiways = [];
    const animatedRadars = [];
    const animatedStrobes = [];
    const animatedWindsocks = [];
    const worldLandmarks = [];
    const carSpawns = [
      { tag: 'NYC DRIVE', name: 'Drive · NYC Liberty Gate & Terminal', desc: 'Explore KLBR Airport & Manhattan Harbor by car', x: -1690, yElev: 2.5, z: -214, hdgDeg: 90 },
      { tag: 'DUBAI DRIVE', name: 'Drive · Palm Jumeirah & Burj Park', desc: 'Cruise Dubai boulevards & OMDB concourse', x: 6200 - 2080, yElev: 0.4, z: -800 + 150, hdgDeg: 90 },
      { tag: 'MUMBAI DRIVE', name: 'Drive · Marine Drive & Gateway of India', desc: 'Cruise Queen’s Necklace palm boulevard up to Taj Palace', x: -6000 - 440, yElev: 0.3, z: -800 - 200, hdgDeg: 180 },
    ];
    const helipadTex = createHelipadTexture();
    const addFlora = window.PTFSIndiaScenery
      ? window.PTFSIndiaScenery.createFloraBuilder(scene)
      : { add() {}, addCluster() {}, addAvenue() {}, commit() {} };

    const oceanGeo = new THREE.PlaneGeometry(110000, 90000);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMat = new THREE.MeshStandardMaterial({ color: 0x265c84, roughness: 0.24, metalness: 0.16 });
    const ocean = new THREE.Mesh(oceanGeo, oceanMat);
    ocean.position.set(-14000, -0.8, -2000);
    ocean.receiveShadow = true;
    scene.add(ocean);

    const nycRoadMat = new THREE.MeshStandardMaterial({ map: createRoadGridTexture('#4f5761', '#cbd5e1'), roughness: 0.9 });
    const dubaiRoadMat = new THREE.MeshStandardMaterial({ map: createRoadGridTexture('#b8a586', '#f1e7d0'), roughness: 0.92 });
    const indiaRoadMat = new THREE.MeshStandardMaterial({ map: createRoadGridTexture('#5b6159', '#d1d5db'), roughness: 0.92 });

    function addApronPad(x, y, z, w, d) {
      const mat = new THREE.MeshStandardMaterial({
        map: createApronTexture(Math.max(2, Math.round(w / 95)), Math.max(2, Math.round(d / 95))),
        roughness: 0.88,
      });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, d), mat);
      mesh.position.set(x, y, z);
      mesh.receiveShadow = true;
      scene.add(mesh);
    }

    function addTaxiway(opts) {
      scene.add(buildTaxiwayStrip(opts));
      taxiways.push(opts);
    }

    // =========================================================================
    // 1. NEW YORK CITY (0, 0)
    // =========================================================================
    scene.add(makeLandPolygon([
      [-700, -1600], [1300, -1600], [1250, -820], [1220, -450],
      [1010, -160], [760, 140], [360, 480], [50, 650],
      [-250, 690], [-550, 560], [-700, 320], [-820, 40],
      [-810, -580], [-760, -1100],
    ], nycRoadMat, 0.0));
    scene.add(makeLandPolygon([
      [-510, 480], [-220, 640], [30, 590], [110, 450], [-160, 340], [-460, 360],
    ], 0x457a45, 0.16));
    scene.add(makeLandPolygon([
      [120, -760], [290, -760], [260, -590], [120, -610],
    ], 0x457a45, 0.16));
    scene.add(makeLandPolygon([
      [780, 620], [980, 400], [1350, 160], [2400, 160], [2400, 1250], [780, 1250],
    ], nycRoadMat, 0.0));

    function addSuspensionBridge(p1x, p1z, p2x, p2z, towerColor, deckColor, cableColor, towerH) {
      const p1 = new THREE.Vector3(p1x, 0, p1z);
      const p2 = new THREE.Vector3(p2x, 0, p2z);
      const dir = new THREE.Vector3().subVectors(p2, p1);
      const len = dir.length();
      const angle = Math.atan2(dir.x, dir.z);
      const bridge = new THREE.Group();
      bridge.position.copy(p1).lerp(p2, 0.5);
      bridge.rotation.y = angle;
      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(30, 3.8, len),
        new THREE.MeshStandardMaterial({ color: deckColor, roughness: 0.8 })
      );
      deck.position.y = 40;
      deck.castShadow = true;
      deck.receiveShadow = true;
      bridge.add(deck);
      const tMat = new THREE.MeshStandardMaterial({ color: towerColor, roughness: 0.85 });
      for (const tz of [-len * 0.24, len * 0.24]) {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(32, towerH, 14), tMat);
        tower.position.set(0, towerH / 2, tz);
        tower.castShadow = true;
        bridge.add(tower);
      }
      const cMat = new THREE.MeshBasicMaterial({ color: cableColor });
      for (const cx of [-13, 13]) {
        const pts = [];
        for (let i = 0; i <= 24; i++) {
          const t = i / 24;
          const z = (t - 0.5) * len;
          const sag = 36 * Math.pow((Math.abs(z) - len * 0.24) / (len * 0.26), 2);
          pts.push(new THREE.Vector3(cx, Math.max(43, towerH - sag * 0.52), z));
        }
        bridge.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), cMat));
      }
      scene.add(bridge);
    }
    addSuspensionBridge(380, -340, 1080, 260, 0xb9aa94, 0x64748b, 0xd8c8a8, 86);
    addSuspensionBridge(640, -960, 1520, -280, 0x3b82f6, 0x475569, 0x93c5fd, 96);

    // Statue of Liberty
    {
      const lib = new THREE.Group();
      lib.position.set(-1980, 0, 1950);
      lib.add(makeLandPolygon([[-110, -110], [110, -110], [110, 110], [-110, 110]], 0x4e7e4e, 0.2));
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc2b9aa, roughness: 0.85 });
      const copperMat = new THREE.MeshStandardMaterial({ color: 0x5ca894, roughness: 0.55, metalness: 0.2 });
      const ped = new THREE.Mesh(new THREE.BoxGeometry(34, 46, 34), stoneMat);
      ped.position.y = 23;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 11, 40, 10), copperMat);
      body.position.y = 66;
      const head = new THREE.Mesh(new THREE.SphereGeometry(5, 10, 10), copperMat);
      head.position.y = 89;
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2, 24, 6), copperMat);
      arm.position.set(6, 94, 0);
      arm.rotation.z = -0.25;
      const torch = new THREE.Mesh(new THREE.SphereGeometry(3.2, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
      torch.position.set(9, 106, 0);
      lib.add(ped, body, head, arm, torch);
      scene.add(lib);
      worldLandmarks.push({ name: 'Statue of Liberty', cx: -1980, cz: 1950, h: 93, region: 'New York City' });
    }

    // KLBR — Liberty International Airport (Textured Taxiways, Apron, Hold-Short Bars & Signs)
    {
      scene.add(makeLandPolygon([[-1860, -1140], [-1170, -1140], [-1170, 640], [-1860, 640]], 0x436044, 2.0));
      const rwy1 = buildRunwayStrip({
        id: 'KLBR-36', airportCode: 'KLBR', label: 'NYC Liberty Intl · RWY 36/18',
        cx: -1430, cz: -250, yElev: 2.5, length: 1620, width: 54, headingDeg: 0, numA: '36', numB: '18',
      });
      scene.add(rwy1.group);
      runways.push(rwy1.runwayData);
      animatedStrobes.push(...rwy1.approachStrobes);

      // Parallel Taxiway Alpha + 3 Runway Connectors with Hold-Short Bars
      addTaxiway({ cx: -1545, cz: -250, yElev: 2.38, length: 1580, width: 26, headingDeg: 0, signText: 'A' });
      addTaxiway({ cx: -1488, cz: 500, yElev: 2.38, length: 112, width: 24, headingDeg: 90, withHoldShort: true, signText: '36 →' });
      addTaxiway({ cx: -1488, cz: -250, yElev: 2.38, length: 112, width: 24, headingDeg: 90, withHoldShort: true, signText: 'A2' });
      addTaxiway({ cx: -1488, cz: -1000, yElev: 2.38, length: 112, width: 24, headingDeg: 90, withHoldShort: true, signText: '← 18' });

      addApronPad(-1665, 2.15, -250, 220, 660);
      scene.add(buildAirportTerminal(-1770, -250, 2.5, Math.PI / 2, 320, 4, 0x0284c7, true, 0));
      airportDecks.push({ code: 'KLBR', label: 'NYC Liberty Intl', minX: -1860, maxX: -1170, minZ: -1150, maxZ: 650, yElev: 2.5 });
      gates.push({
        id: 'KLBR-G1', airportCode: 'KLBR', name: 'NYC Liberty Intl · Gate A1',
        desc: 'Parked at Terminal Gate A1 — follow yellow taxiway A to RWY 36/18',
        x: -1696, yElev: 2.5, z: -214, hdgDeg: 90,
      });

      scene.add(buildHangar(-1720, -580, 2.5, Math.PI / 2, 0x1e3a8a, 0xef4444));
      scene.add(buildHangar(-1720, 120, 2.5, Math.PI / 2, 0x1e3a8a, 0x38bdf8));
      scene.add(buildFuelFarm(-1750, 280, 2.5));
      const atc = buildATCTower(-1680, 210, 2.5, 0x38bdf8);
      scene.add(atc.group);
      animatedRadars.push(atc.radarGroup);
      const ws = buildWindsock(-1380, 480, 2.5);
      scene.add(ws.group);
      animatedWindsocks.push(ws.sockGroup);
    }

    // KGOV — Governors Island Dual-Runway Airport
    {
      scene.add(makeLandPolygon([[-780, 960], [1080, 960], [1080, 1920], [-780, 1920]], 0x456b49, 2.0));
      const rwy09 = buildRunwayStrip({
        id: 'KGOV-09', airportCode: 'KGOV', label: 'NYC Governors Hub · RWY 09/27',
        cx: 120, cz: 1300, yElev: 2.6, length: 1620, width: 52, headingDeg: 90, numA: '09', numB: '27',
      });
      scene.add(rwy09.group);
      runways.push(rwy09.runwayData);
      animatedStrobes.push(...rwy09.approachStrobes);

      const rwy14 = buildRunwayStrip({
        id: 'KGOV-14', airportCode: 'KGOV', label: 'NYC Governors Hub · RWY 14/32',
        cx: 480, cz: 1460, yElev: 2.55, length: 1020, width: 40, headingDeg: 140, numA: '14', numB: '32', hasApproach: false,
      });
      scene.add(rwy14.group);
      runways.push(rwy14.runwayData);

      addTaxiway({ cx: -120, cz: 1445, yElev: 2.48, length: 1080, width: 24, headingDeg: 90, signText: 'B' });
      addTaxiway({ cx: -620, cz: 1370, yElev: 2.48, length: 135, width: 24, headingDeg: 0, withHoldShort: true, signText: '09 ↑' });
      addTaxiway({ cx: -220, cz: 1515, yElev: 2.48, length: 140, width: 24, headingDeg: 0 });
      addApronPad(-220, 2.25, 1620, 760, 220);

      scene.add(buildAirportTerminal(-340, 1730, 2.6, Math.PI, 260, 3, 0xdc2626, true, 1));
      airportDecks.push({ code: 'KGOV', label: 'NYC Governors Hub', minX: -790, maxX: 1090, minZ: 950, maxZ: 1930, yElev: 2.6 });
      gates.push({
        id: 'KGOV-G1', airportCode: 'KGOV', name: 'NYC Governors Hub · Gate G1',
        desc: 'Parked at Governors Terminal Gate G1 facing Lower Manhattan',
        x: -340, yElev: 2.6, z: 1664, hdgDeg: 0,
      });

      scene.add(buildHangar(-580, 1620, 2.6, 0, 0x334155, 0xf59e0b));
      const atcGov = buildATCTower(-120, 1680, 2.6, 0xfacc15);
      scene.add(atcGov.group);
      animatedRadars.push(atcGov.radarGroup);
      for (const hx of [-20, 60]) {
        const hp = new THREE.Mesh(new THREE.BoxGeometry(44, 0.6, 44), new THREE.MeshStandardMaterial({ map: helipadTex, roughness: 0.8 }));
        hp.position.set(hx, 2.55, 1620);
        scene.add(hp);
      }
      const ws = buildWindsock(-610, 1250, 2.6);
      scene.add(ws.group);
      animatedWindsocks.push(ws.sockGroup);
    }

    // USS LIBERTY (CVN-36) Aircraft Carrier
    {
      const cvn = new THREE.Group();
      cvn.position.set(-1250, 0, 1550);
      cvn.rotation.y = -0.26;
      const hull = new THREE.Mesh(new THREE.BoxGeometry(58, 12, 330), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 }));
      hull.position.y = 4;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(74, 2, 345), new THREE.MeshStandardMaterial({ map: createRunwayTexture('36', '18'), roughness: 0.85 }));
      deck.position.y = 11;
      deck.receiveShadow = true;
      const island = new THREE.Mesh(new THREE.BoxGeometry(12, 26, 48), new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.6 }));
      island.position.set(27, 24, 15);
      island.castShadow = true;
      cvn.add(hull, deck, island);
      scene.add(cvn);
      runways.push({
        id: 'CVN-36', airportCode: 'CVN36', label: 'USS Liberty Carrier · Deck 36',
        cx: -1250, cz: 1550, yElev: 12.2, length: 345, width: 74, headingDeg: 15,
        rad: (15 * Math.PI) / 180,
        spawnX: -1250 - Math.sin((15 * Math.PI) / 180) * 125,
        spawnZ: 1550 + Math.cos((15 * Math.PI) / 180) * 125,
      });
      worldLandmarks.push({ name: 'USS Liberty Aircraft Carrier', cx: -1250, cz: 1550, h: 37, region: 'New York City' });
    }

    // =========================================================================
    // 2. DUBAI, UAE (+6200, -800)
    // =========================================================================
    const DX = 6200;
    const DZ = -800;

    scene.add(makeLandPolygon([
      [DX - 1850, DZ - 1750], [DX + 2100, DZ - 1750], [DX + 2100, DZ + 3050], [DX - 1850, DZ + 3050],
    ], dubaiRoadMat, 0.0));

    // Palm Jumeirah
    {
      const px = DX - 2350;
      const pz = DZ + 150;
      const sandMat = new THREE.MeshStandardMaterial({ color: 0xe6cf9e, roughness: 0.92 });
      const trunk = new THREE.Mesh(new THREE.BoxGeometry(720, 2.2, 110), sandMat);
      trunk.position.set(px + 220, 0.6, pz);
      scene.add(trunk);
      for (let f = -3; f <= 3; f++) {
        if (f === 0) continue;
        const frond = new THREE.Mesh(new THREE.BoxGeometry(58, 2.0, 560), sandMat);
        frond.position.set(px + f * 95 + 180, 0.5, pz + (f > 0 ? 1 : -1) * 40);
        frond.rotation.y = f * 0.14;
        scene.add(frond);
      }
      const crescent = new THREE.Mesh(new THREE.TorusGeometry(540, 44, 6, 28, Math.PI * 1.4), sandMat);
      crescent.rotation.x = Math.PI / 2;
      crescent.rotation.z = Math.PI * 0.3;
      crescent.position.set(px + 120, 0.5, pz);
      scene.add(crescent);
      worldLandmarks.push({ name: 'Palm Jumeirah', cx: px, cz: pz, h: 15, region: 'Dubai, UAE' });
    }

    // Burj Al Arab
    {
      const bx = DX - 2080;
      const bz = DZ + 1080;
      const baa = new THREE.Group();
      baa.position.set(bx, 0, bz);
      const island = new THREE.Mesh(new THREE.CylinderGeometry(120, 130, 3, 12), new THREE.MeshStandardMaterial({ color: 0xe6cf9e, roughness: 0.9 }));
      island.position.y = 1.5;
      const sail = new THREE.Mesh(new THREE.ConeGeometry(46, 275, 4), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.15 }));
      sail.position.y = 140;
      sail.scale.set(1.4, 1, 0.65);
      sail.castShadow = true;
      const spine = new THREE.Mesh(new THREE.BoxGeometry(14, 321, 18), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.25, metalness: 0.6 }));
      spine.position.set(0, 160, -18);
      const heli = new THREE.Mesh(new THREE.CylinderGeometry(18, 12, 3, 16), new THREE.MeshStandardMaterial({ map: helipadTex, roughness: 0.7 }));
      heli.position.set(0, 212, 26);
      baa.add(island, sail, spine, heli);
      scene.add(baa);
      worldLandmarks.push({ name: 'Burj Al Arab', cx: bx, cz: bz, h: 321, region: 'Dubai, UAE' });
    }

    // Dubai Frame & Museum of the Future
    {
      const df = new THREE.Group();
      df.position.set(DX + 1720, 0, DZ - 1150);
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.25, metalness: 0.78 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2, metalness: 0.6, transparent: true, opacity: 0.55 });
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(16, 150, 16), goldMat);
      p1.position.set(-46, 75, 0);
      const p2 = new THREE.Mesh(new THREE.BoxGeometry(16, 150, 16), goldMat);
      p2.position.set(46, 75, 0);
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(108, 18, 18), goldMat);
      topBar.position.set(0, 145, 0);
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(108, 12, 18), goldMat);
      botBar.position.set(0, 6, 0);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(76, 120, 4), glassMat);
      pane.position.set(0, 75, 0);
      df.add(p1, p2, topBar, botBar, pane);
      scene.add(df);
      worldLandmarks.push({ name: 'Dubai Frame', cx: DX + 1720, cz: DZ - 1150, h: 150, region: 'Dubai, UAE' });

      const motf = new THREE.Mesh(
        new THREE.TorusGeometry(32, 14, 16, 28),
        new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.2, metalness: 0.75 })
      );
      motf.position.set(DX + 1580, 46, DZ - 720);
      motf.rotation.y = 0.5;
      motf.castShadow = true;
      scene.add(motf);
      worldLandmarks.push({ name: 'Museum of the Future', cx: DX + 1580, cz: DZ - 720, h: 77, region: 'Dubai, UAE' });
    }

    // OMDB — Dubai International Dual Parallel Airport + Textured Taxiways
    {
      const rwy12L = buildRunwayStrip({
        id: 'OMDB-12L', airportCode: 'OMDB', label: 'Dubai Intl (OMDB) · RWY 09L/27R',
        cx: DX, cz: DZ + 1880, yElev: 2.5, length: 1900, width: 56, headingDeg: 90, numA: '09L', numB: '27R',
      });
      scene.add(rwy12L.group);
      runways.push(rwy12L.runwayData);
      animatedStrobes.push(...rwy12L.approachStrobes);

      const rwy12R = buildRunwayStrip({
        id: 'OMDB-12R', airportCode: 'OMDB', label: 'Dubai Intl (OMDB) · RWY 09R/27L',
        cx: DX, cz: DZ + 2360, yElev: 2.5, length: 1900, width: 56, headingDeg: 90, numA: '09R', numB: '27L',
      });
      scene.add(rwy12R.group);
      runways.push(rwy12R.runwayData);
      animatedStrobes.push(...rwy12R.approachStrobes);

      addTaxiway({ cx: DX, cz: DZ + 1985, yElev: 2.38, length: 1850, width: 26, headingDeg: 90, signText: 'K' });
      addTaxiway({ cx: DX, cz: DZ + 2255, yElev: 2.38, length: 1850, width: 26, headingDeg: 90, signText: 'M' });
      for (const tx of [DX - 860, DX, DX + 860]) {
        addTaxiway({ cx: tx, cz: DZ + 1930, yElev: 2.38, length: 100, width: 24, headingDeg: 0, withHoldShort: true });
        addTaxiway({ cx: tx, cz: DZ + 2310, yElev: 2.38, length: 100, width: 24, headingDeg: 0, withHoldShort: true });
      }
      addApronPad(DX, 2.18, DZ + 2120, 1180, 260);

      scene.add(buildAirportTerminal(DX, DZ + 2120, 2.5, 0, 560, 6, 0xeab308, true, 4));
      scene.add(buildAirportTerminal(DX, DZ + 2120, 2.5, Math.PI, 560, 6, 0xd92626, true, 5));
      airportDecks.push({ code: 'OMDB', label: 'Dubai International', minX: DX - 1850, maxX: DX + 1850, minZ: DZ + 1680, maxZ: DZ + 2750, yElev: 2.5 });
      gates.push({
        id: 'OMDB-G2', airportCode: 'OMDB', name: 'Dubai Intl (OMDB) · Gate B2',
        desc: 'Parked at Dubai Concourse Gate B2 beside Emirates & Qatar jets',
        x: DX - 125, yElev: 2.5, z: DZ + 2195, hdgDeg: 180,
      });

      scene.add(buildHangar(DX - 640, DZ + 2120, 2.5, 0, 0x78350f, 0xeab308));
      scene.add(buildHangar(DX + 640, DZ + 2120, 2.5, 0, 0x78350f, 0xeab308));
      scene.add(buildFuelFarm(DX + 760, DZ + 2120, 2.5));
      const atcDxb = buildATCTower(DX - 420, DZ + 2120, 2.5, 0xeab308);
      scene.add(atcDxb.group);
      animatedRadars.push(atcDxb.radarGroup);
      const ws = buildWindsock(DX - 860, DZ + 1830, 2.5);
      scene.add(ws.group);
      animatedWindsocks.push(ws.sockGroup);
    }

    // NYC Parks Flora & Dubai Palm Groves
    addFlora.addCluster('banyan', -200, 0.2, 480, 180, 95, 22, 0.85, 1.3, 1);
    addFlora.addCluster('banyan', 195, 0.2, -675, 55, 55, 14, 0.85, 1.2, 2);

    // =========================================================================
    // 3. INDIA — MUMBAI & TAJ HERITAGE (-6000, -800)
    // =========================================================================
    const IX = -6000;
    const IZ = -800;

    window.PTFSIndiaScenery?.upgradeMumbaiIndia({
      scene, IX, IZ, addFlora, worldLandmarks, makeLandPolygon,
    });

    addFlora.addAvenue('palm', DX - 2550, DZ + 150, DX - 1780, DZ + 150, 1.7, 16, 46, 1.15);

    addSuspensionBridge(IX - 820, IZ - 1550, IX - 1680, IZ - 2450, 0xf1f5f9, 0x475569, 0xfacc15, 128);
    worldLandmarks.push({ name: 'Bandra-Worli Sea Link', cx: IX - 1250, cz: IZ - 2000, h: 128, region: 'Mumbai / India' });

    // Taj Mahal & India Gate
    {
      const tx = IX + 1850;
      const tz = IZ - 1120;
      const taj = new THREE.Group();
      taj.position.set(tx, 0, tz);
      taj.add(makeLandPolygon([[-240, -240], [240, -240], [240, 240], [-240, 240]], 0x4b7f4b, 0.3));
      const pool = new THREE.Mesh(new THREE.BoxGeometry(28, 0.6, 220), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.15, metalness: 0.3 }));
      pool.position.set(0, 0.5, 110);
      taj.add(pool);
      const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.05 });
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(110, 12, 110), marbleMat);
      plinth.position.y = 6;
      const mausoleum = new THREE.Mesh(new THREE.BoxGeometry(64, 42, 64), marbleMat);
      mausoleum.position.y = 33;
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(19, 20, 16, 18), marbleMat);
      drum.position.y = 60;
      const onionDome = new THREE.Mesh(new THREE.SphereGeometry(22, 18, 14), marbleMat);
      onionDome.position.y = 75;
      onionDome.scale.set(1, 1.15, 1);
      const finial = new THREE.Mesh(new THREE.ConeGeometry(2.2, 16, 8), new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.7 }));
      finial.position.y = 104;
      taj.add(plinth, mausoleum, drum, onionDome, finial);
      for (const [mx, mz] of [[-46, -46], [46, -46], [-46, 46], [46, 46]]) {
        const minar = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 5.2, 62, 10), marbleMat);
        minar.position.set(mx, 36, mz);
        minar.castShadow = true;
        taj.add(minar);
      }
      scene.add(taj);
      worldLandmarks.push({ name: 'Taj Mahal Monument', cx: tx, cz: tz, h: 112, region: 'Mumbai / India' });

      const igx = IX + 1850;
      const igz = IZ - 540;
      const ig = new THREE.Group();
      ig.position.set(igx, 0, igz);
      const sandstone = new THREE.MeshStandardMaterial({ color: 0xc2956e, roughness: 0.85 });
      const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(14, 44, 18), sandstone);
      leftLeg.position.set(-14, 22, 0);
      const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(14, 44, 18), sandstone);
      rightLeg.position.set(14, 22, 0);
      const crown = new THREE.Mesh(new THREE.BoxGeometry(46, 16, 20), sandstone);
      crown.position.set(0, 50, 0);
      ig.add(leftLeg, rightLeg, crown);
      scene.add(ig);
      worldLandmarks.push({ name: 'India Gate Arch', cx: igx, cz: igz, h: 58, region: 'Mumbai / India' });
    }

    // VABB — Mumbai International Airport + Textured Taxiways
    {
      const rwy09 = buildRunwayStrip({
        id: 'VABB-09', airportCode: 'VABB', label: 'India Mumbai Intl (VABB) · RWY 09/27',
        cx: IX + 120, cz: IZ + 1650, yElev: 2.5, length: 1750, width: 54, headingDeg: 90, numA: '09', numB: '27',
      });
      scene.add(rwy09.group);
      runways.push(rwy09.runwayData);
      animatedStrobes.push(...rwy09.approachStrobes);

      const rwy14 = buildRunwayStrip({
        id: 'VABB-14', airportCode: 'VABB', label: 'India Mumbai Intl (VABB) · RWY 14/32',
        cx: IX + 460, cz: IZ + 1680, yElev: 2.45, length: 1220, width: 44, headingDeg: 140, numA: '14', numB: '32', hasApproach: false,
      });
      scene.add(rwy14.group);
      runways.push(rwy14.runwayData);

      addTaxiway({ cx: IX + 100, cz: IZ + 1525, yElev: 2.38, length: 1680, width: 26, headingDeg: 90, signText: 'N1' });
      for (const tx of [IX - 680, IX - 240, IX + 680]) {
        addTaxiway({ cx: tx, cz: IZ + 1585, yElev: 2.38, length: 110, width: 24, headingDeg: 0, withHoldShort: true, signText: '09 ←' });
      }
      addApronPad(IX - 260, 2.18, IZ + 1350, 880, 260);
      scene.add(buildAirportTerminal(IX - 340, IZ + 1220, 2.5, 0, 420, 5, 0xf97316, true, 0));
      airportDecks.push({ code: 'VABB', label: 'Mumbai International', minX: IX - 1200, maxX: IX + 1350, minZ: IZ + 1060, maxZ: IZ + 2250, yElev: 2.5 });
      gates.push({
        id: 'VABB-G1', airportCode: 'VABB', name: 'India Mumbai (VABB) · Terminal T2 Gate 1',
        desc: 'Parked at Mumbai T2 Gate 1 beside IndiGo, Air India & SpiceJet planes',
        x: IX - 416, yElev: 2.5, z: IZ + 1296, hdgDeg: 180,
      });

      scene.add(buildHangar(IX - 680, IZ + 1400, 2.5, 0, 0x991b1b, 0xf97316));
      scene.add(buildHangar(IX - 560, IZ + 1400, 2.5, 0, 0x0369a1, 0x38bdf8));
      scene.add(buildFuelFarm(IX - 780, IZ + 1320, 2.5));
      const atcBom = buildATCTower(IX - 40, IZ + 1320, 2.5, 0xf97316);
      scene.add(atcBom.group);
      animatedRadars.push(atcBom.radarGroup);
      const ws = buildWindsock(IX - 690, IZ + 1600, 2.5);
      scene.add(ws.group);
      animatedWindsocks.push(ws.sockGroup);
    }

    // VIDP — Taj Heritage Airfield
    {
      const rwyHeritage = buildRunwayStrip({
        id: 'VIDP-36', airportCode: 'VIDP', label: 'India Taj Heritage Airfield · RWY 36/18',
        cx: IX + 2680, cz: IZ - 650, yElev: 2.5, length: 1450, width: 48, headingDeg: 0, numA: '36', numB: '18',
      });
      scene.add(rwyHeritage.group);
      runways.push(rwyHeritage.runwayData);
      animatedStrobes.push(...rwyHeritage.approachStrobes);

      addTaxiway({ cx: IX + 2775, cz: IZ - 650, yElev: 2.38, length: 1380, width: 24, headingDeg: 0, signText: 'H' });
      addTaxiway({ cx: IX + 2730, cz: IZ - 1280, yElev: 2.38, length: 95, width: 24, headingDeg: 90, withHoldShort: true });
      addTaxiway({ cx: IX + 2730, cz: IZ - 20, yElev: 2.38, length: 95, width: 24, headingDeg: 90, withHoldShort: true });
      addApronPad(IX + 2865, 2.18, IZ - 650, 190, 480);

      scene.add(buildAirportTerminal(IX + 2950, IZ - 650, 2.5, -Math.PI / 2, 240, 3, 0x16a34a, true, 2));
      airportDecks.push({ code: 'VIDP', label: 'India Taj Heritage Field', minX: IX + 2400, maxX: IX + 3140, minZ: IZ - 1550, maxZ: IZ + 300, yElev: 2.5 });
      gates.push({
        id: 'VIDP-G1', airportCode: 'VIDP', name: 'India Taj Heritage · Gate H1',
        desc: 'Parked at Heritage Terminal Gate H1 facing RWY 36 & Taj Mahal',
        x: IX + 2876, yElev: 2.5, z: IZ - 635, hdgDeg: 270,
      });

      scene.add(buildHangar(IX + 2910, IZ - 920, 2.5, -Math.PI / 2, 0x1e3a8a, 0xfacc15));
      const atcDel = buildATCTower(IX + 2900, IZ - 380, 2.5, 0x22c55e);
      scene.add(atcDel.group);
      animatedRadars.push(atcDel.radarGroup);
    }

    // =========================================================================
    // 3B. HYDERABAD, INDIA — UNIFIED 1:1 GOOGLE SATELLITE MAP (-26000, +2000)
    //     RGIA (VOHS), RCI Township, DRDO Kanchanbagh, DPS Nadergul,
    //     Surya Township, Libra Ave, Nakshatra, Charminar, Golconda & HITEC
    // =========================================================================
    const HX = -26000;
    const HZ = 2000;
    window.PTFSIndiaScenery?.buildHyderabadRegion({
      scene, HX, HZ, addFlora, worldLandmarks, runways, gates, carSpawns,
      airportDecks, animatedRadars, animatedStrobes, animatedWindsocks,
      makeLandPolygon, addTaxiway, addApronPad, buildAirportTerminal,
      buildATCTower, buildHangar, buildFuelFarm, buildWindsock, buildRunwayStrip,
    });
    addFlora.commit();
    void indiaRoadMat;

    // =========================================================================
    // 4. LOCALIZED WEATHER ZONES & WINTER SNOW DRIFTS (Snow in specific places!)
    // =========================================================================
    const snowZones = [
      { id: 'nyc-north-snow', name: 'NYC North Snow Squall', cx: -950, cz: -950, radius: 720, expandedRadius: 1120 },
      { id: 'india-taj-snow', name: 'Taj Heritage Winter Snow', cx: IX + 2350, cz: IZ - 850, radius: 950, expandedRadius: 1350 },
    ];

    const rainZones = [
      { id: 'nyc-harbor-rain', name: 'NYC Governors Rain', cx: 180, cz: 1450, radius: 950 },
      { id: 'india-mumbai-rain', name: 'Mumbai Monsoon Cell', cx: IX + 120, cz: IZ + 1450, radius: 1150 },
      { id: 'dubai-palm-rain', name: 'Palm Jumeirah Shower', cx: DX - 2100, cz: DZ + 650, radius: 850 },
    ];

    // Stylized winter snow-blanketed patches strictly inside designated Snow Zones
    const snowGroundMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.92, metalness: 0.02 });
    const snowPatchSpecs = [
      // NYC North: KLBR North grass margin, Hudson piers & North Manhattan roofs/parks
      { x: -1760, y: 2.08, z: -860, w: 185, d: 460 },
      { x: -1240, y: 2.08, z: -880, w: 145, d: 420 },
      { x: -420, y: 0.25, z: -1280, w: 580, d: 440 },
      { x: 260, y: 0.25, z: -1160, w: 460, d: 480 },
      { x: -640, y: 0.25, z: -840, w: 320, d: 300 },
      // India Taj Heritage & Taj Mahal Grounds
      { x: IX + 2490, y: 2.08, z: IZ - 1020, w: 165, d: 680 },
      { x: IX + 3015, y: 2.08, z: IZ - 1180, w: 195, d: 440 },
      { x: IX + 1850, y: 0.35, z: IZ - 1120, w: 470, d: 470 },
      { x: IX + 1850, y: 0.25, z: IZ - 540, w: 340, d: 280 },
      { x: IX + 2250, y: 0.25, z: IZ - 850, w: 380, d: 420 },
    ];
    const snowDriftsGroup = new THREE.Group();
    for (const sp of snowPatchSpecs) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(sp.w, 0.22, sp.d), snowGroundMat);
      m.position.set(sp.x, sp.y, sp.z);
      m.receiveShadow = true;
      snowDriftsGroup.add(m);
    }
    scene.add(snowDriftsGroup);

    return {
      REGIONS,
      runways,
      gates,
      airportDecks,
      taxiways,
      worldLandmarks,
      carSpawns,
      ocean,
      snowZones,
      rainZones,
      snowDriftsGroup,
      update(timeSec, dt) {
        for (const r of animatedRadars) r.rotation.y += dt * 1.4;
        const activeStep = Math.floor(timeSec * 12) % 6;
        for (const s of animatedStrobes) s.mesh.visible = s.step === activeStep;
        for (let i = 0; i < animatedWindsocks.length; i++) {
          animatedWindsocks[i].rotation.y = Math.sin(timeSec * 2.2 + i) * 0.14;
        }
      },
    };
  }

  return { REGIONS, buildWorld };
})();
