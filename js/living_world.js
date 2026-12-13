/**
 * Living World Engine:
 * - Instanced Cars, Taxis, Bridge Traffic & Airport Ground Vehicles
 * - Instanced Walking NPCs / Passengers / Airport Ground Crew
 * - Instanced Harbor Ferries, Yachts & Cargo Ships
 * - Animated AI Passenger Airliners (landing/takeoff circuits), Fighter Patrols & Helicopters
 */
window.PTFSLivingWorld = (() => {
  function buildAILightPlane(kind, colorHex) {
    const g = new THREE.Group();
    const white = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28 });
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3 });
    const accent = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.35 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.5 });

    if (kind === 'heli') {
      const pod = new THREE.Mesh(new THREE.SphereGeometry(2.1, 12, 10), accent);
      pod.scale.set(0.8, 0.82, 1.55);
      const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.45, 10, 8), dark);
      canopy.scale.set(0.95, 0.72, 1.15);
      canopy.position.set(0, 0.35, -1.1);
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.42, 5.8, 8), accent);
      tail.rotation.x = Math.PI / 2;
      tail.position.set(0, 0.45, 4.0);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.4, 0.9), accent);
      fin.position.set(0, 1.0, 6.6);
      fin.rotation.x = -0.35;
      for (const sx of [-1.25, 1.25]) {
        const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4.8, 6), dark);
        skid.rotation.x = Math.PI / 2;
        skid.position.set(sx, -1.65, -0.2);
        g.add(skid);
      }
      const rotor = new THREE.Group();
      rotor.position.y = 1.95;
      rotor.add(new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.12, 0.42), dark));
      rotor.add(new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 9.8), dark));
      g.add(pod, canopy, tail, fin, rotor);
      return { group: g, rotor };
    }

    if (kind === 'fighter') {
      const fusePts = [
        new THREE.Vector2(0.05, -7.8),
        new THREE.Vector2(0.55, -5.2),
        new THREE.Vector2(0.92, -1.2),
        new THREE.Vector2(0.85, 5.2),
      ];
      const bodyGeo = new THREE.LatheGeometry(fusePts, 12);
      bodyGeo.rotateX(Math.PI / 2);
      const body = new THREE.Mesh(bodyGeo, accent);
      const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), dark);
      canopy.scale.set(0.85, 0.72, 2.2);
      canopy.position.set(0, 0.75, -2.9);

      const deltaShape = new THREE.Shape();
      deltaShape.moveTo(0.6, -1.5);
      deltaShape.lineTo(6.2, 3.2);
      deltaShape.lineTo(6.2, 4.4);
      deltaShape.lineTo(0.6, 4.2);
      deltaShape.closePath();
      const rwGeo = new THREE.ExtrudeGeometry(deltaShape, { depth: 0.18, bevelEnabled: false });
      rwGeo.rotateX(Math.PI / 2);
      const lShape = new THREE.Shape();
      lShape.moveTo(-0.6, -1.5);
      lShape.lineTo(-6.2, 3.2);
      lShape.lineTo(-6.2, 4.4);
      lShape.lineTo(-0.6, 4.2);
      lShape.closePath();
      const lwGeo = new THREE.ExtrudeGeometry(lShape, { depth: 0.18, bevelEnabled: false });
      lwGeo.rotateX(Math.PI / 2);

      const finShape = new THREE.Shape();
      finShape.moveTo(0, 0);
      finShape.lineTo(2.4, 0);
      finShape.lineTo(3.4, 2.5);
      finShape.lineTo(2.2, 2.5);
      finShape.closePath();
      const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.16, bevelEnabled: false });
      finGeo.rotateY(-Math.PI / 2);
      const fin = new THREE.Mesh(finGeo, dark);
      fin.position.set(0.08, 0.5, 2.8);

      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.5, 2.8, 8),
        new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.85 })
      );
      flame.rotation.x = Math.PI / 2;
      flame.position.z = 6.6;
      g.add(body, canopy, new THREE.Mesh(rwGeo, accent), new THREE.Mesh(lwGeo, accent), fin, flame);
      return { group: g };
    }

    // Swept Sculpted AI Passenger Airliner
    const fusePts = [
      new THREE.Vector2(0.05, -14.2),
      new THREE.Vector2(0.9, -12.6),
      new THREE.Vector2(1.68, -9.8),
      new THREE.Vector2(1.68, 6.2),
      new THREE.Vector2(0.95, 10.6),
      new THREE.Vector2(0.22, 13.8),
    ];
    const fuseGeo = new THREE.LatheGeometry(fusePts, 14);
    fuseGeo.rotateX(Math.PI / 2);
    const fuse = new THREE.Mesh(fuseGeo, white);

    const glass = new THREE.Mesh(
      new THREE.CylinderGeometry(1.36, 1.14, 0.68, 14, 1, false, Math.PI * 0.68, Math.PI * 0.64),
      dark
    );
    glass.rotation.x = Math.PI / 2;
    glass.position.set(0, 0.01, -11.45);

    const rwShape = new THREE.Shape();
    rwShape.moveTo(1.0, -3.0);
    rwShape.lineTo(13.0, 2.4);
    rwShape.lineTo(13.0, 4.2);
    rwShape.lineTo(1.0, 2.6);
    rwShape.closePath();
    const rwGeo = new THREE.ExtrudeGeometry(rwShape, { depth: 0.28, bevelEnabled: false });
    rwGeo.rotateX(Math.PI / 2);
    const lwShape = new THREE.Shape();
    lwShape.moveTo(-1.0, -3.0);
    lwShape.lineTo(-13.0, 2.4);
    lwShape.lineTo(-13.0, 4.2);
    lwShape.lineTo(-1.0, 2.6);
    lwShape.closePath();
    const lwGeo = new THREE.ExtrudeGeometry(lwShape, { depth: 0.28, bevelEnabled: false });
    lwGeo.rotateX(Math.PI / 2);

    const rw = new THREE.Mesh(rwGeo, wingMat);
    rw.position.y = -0.45;
    rw.rotation.z = 0.055;
    const lw = new THREE.Mesh(lwGeo, wingMat);
    lw.position.y = -0.45;
    lw.rotation.z = -0.055;

    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, 0);
    tailShape.lineTo(3.6, 0);
    tailShape.lineTo(6.0, 5.1);
    tailShape.lineTo(4.2, 5.1);
    tailShape.closePath();
    const finGeo = new THREE.ExtrudeGeometry(tailShape, { depth: 0.26, bevelEnabled: false });
    finGeo.rotateY(-Math.PI / 2);
    const tail = new THREE.Mesh(finGeo, accent);
    tail.position.set(0.13, 0.75, 8.2);

    const hStab = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.22, 1.8), wingMat);
    hStab.position.set(0, 0.55, 10.6);

    for (const ex of [-4.8, 4.8]) {
      const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.65, 3.2, 10), accent);
      eng.rotation.x = Math.PI / 2;
      eng.position.set(ex, -1.15, -1.6);
      g.add(eng);
    }

    const navR = new THREE.Mesh(new THREE.SphereGeometry(0.42, 6, 6), new THREE.MeshBasicMaterial({ color: 0x22ff55 }));
    navR.position.set(13.0, 0.35, 3.2);
    const navL = new THREE.Mesh(new THREE.SphereGeometry(0.42, 6, 6), new THREE.MeshBasicMaterial({ color: 0xff2b2b }));
    navL.position.set(-13.0, 0.35, 3.2);
    g.add(fuse, glass, rw, lw, tail, hStab, navR, navL);
    return { group: g };
  }

  function buildLivingWorld(scene, runways) {
    const dummy = new THREE.Object3D();
    dummy.rotation.order = 'YXZ';
    const tmpColor = new THREE.Color();

    // =========================================================================
    // 1. INSTANCED CITY CARS, TAXIS, BRIDGE TRAFFIC & AIRPORT VEHICLES (~190)
    // =========================================================================
    const DX = 6200, DZ = -800;
    const IX = -6000, IZ = -800;
    const HX = -12600, HZ = -400;

    const ROAD_LANES = [
      // NYC Bridges & Avenues & Airports
      { ax: 380, ay: 42.7, az: -340, bx: 1080, by: 42.7, bz: 260, count: 14, speed: 24, palette: [0xfacc15, 0xf8fafc, 0x1e293b, 0xef4444] },
      { ax: 640, ay: 42.7, az: -960, bx: 1520, by: 42.7, bz: -280, count: 14, speed: 26, palette: [0xfacc15, 0x3b82f6, 0xf8fafc, 0x334155] },
      { ax: -630, ay: 1.0, az: -1350, bx: -630, by: 1.0, bz: 420, count: 18, speed: 22, palette: [0xfacc15, 0xf8fafc, 0x1e293b] },
      { ax: 520, ay: 1.0, az: -1100, bx: 340, by: 1.0, bz: 420, count: 14, speed: 20, palette: [0xfacc15, 0xef4444, 0xf8fafc] },
      { ax: -1610, ay: 3.1, az: -950, bx: -1610, by: 3.1, bz: 450, count: 10, speed: 15, palette: [0xfde047, 0xf8fafc, 0x0284c7] },
      { ax: -620, ay: 3.1, az: 1520, bx: 380, by: 3.1, bz: 1520, count: 8, speed: 15, palette: [0xfde047, 0xf8fafc, 0xef4444] },

      // Dubai Roads, Palm Trunk & OMDB Airport Apron
      { ax: DX - 1100, ay: 1.0, az: DZ - 1400, bx: DX + 1100, by: 1.0, bz: DZ + 850, count: 22, speed: 30, palette: [0xf8fafc, 0x0f172a, 0xeab308, 0xef4444] },
      { ax: DX - 2550, ay: 2.0, az: DZ + 150, bx: DX - 1750, by: 2.0, bz: DZ + 150, count: 12, speed: 25, palette: [0xf8fafc, 0x1e293b, 0xeab308] },
      { ax: DX + 1620, ay: 1.0, az: DZ - 1400, bx: DX + 1620, by: 1.0, bz: DZ + 500, count: 14, speed: 26, palette: [0xf8fafc, 0x38bdf8, 0x1e293b] },
      { ax: DX - 720, ay: 3.1, az: DZ + 2060, bx: DX + 720, by: 3.1, bz: DZ + 2060, count: 12, speed: 16, palette: [0xfde047, 0xf8fafc, 0xeab308] },

      // India Sea Link, Marine Drive, Taj Ave & VABB/VIDP Airport Roads
      { ax: IX - 820, ay: 42.7, az: IZ - 1550, bx: IX - 1680, by: 42.7, bz: IZ - 2450, count: 14, speed: 26, palette: [0xf59e0b, 0xf8fafc, 0x1e293b, 0xef4444] },
      { ax: IX - 710, ay: 1.0, az: IZ - 1450, bx: IX - 710, by: 1.0, bz: IZ + 450, count: 16, speed: 20, palette: [0x111827, 0xfacc15, 0xf8fafc, 0x16a34a] },
      { ax: IX + 1850, ay: 1.0, az: IZ - 1500, bx: IX + 1850, by: 1.0, bz: IZ + 200, count: 12, speed: 20, palette: [0xf8fafc, 0xf97316, 0x16a34a] },
      { ax: IX - 720, ay: 3.1, az: IZ + 1350, bx: IX + 350, by: 3.1, bz: IZ + 1350, count: 10, speed: 15, palette: [0xfde047, 0xf8fafc, 0xf97316] },
      { ax: IX + 2820, ay: 3.1, az: IZ - 1100, bx: IX + 2820, by: 3.1, bz: IZ - 150, count: 8, speed: 15, palette: [0xfde047, 0xf8fafc, 0x22c55e] },

      // Hyderabad Corridor: ORR, RGIA Express, RCI-DRDO Road, DPS Nadergul, Tank Bund & Cable Bridge
      { ax: HX - 2350, ay: 1.0, az: HZ + 520, bx: HX + 1480, by: 1.0, bz: HZ + 620, count: 24, speed: 30, palette: [0xf8fafc, 0x1e293b, 0xef4444, 0xfacc15] },
      { ax: HX - 120, ay: 1.0, az: HZ + 380, bx: HX + 120, by: 1.0, bz: HZ - 1250, count: 16, speed: 22, palette: [0xf8fafc, 0x3b82f6, 0x1e293b, 0xf97316] },
      { ax: HX - 120, ay: 1.0, az: HZ + 380, bx: HX + 1290, by: 1.0, bz: HZ + 142, count: 14, speed: 21, palette: [0xfacc15, 0xf8fafc, 0x16a34a, 0x334155] },
      { ax: HX + 1290, ay: 1.0, az: HZ + 142, bx: HX + 2450, by: 1.0, bz: HZ - 2650, count: 14, speed: 22, palette: [0xf8fafc, 0xfacc15, 0x1e293b] },
      { ax: HX - 435, ay: 1.0, az: HZ - 2990, bx: HX - 435, by: 1.0, bz: HZ - 2410, count: 14, speed: 20, palette: [0xf8fafc, 0xef4444, 0x38bdf8, 0x111827] },
      { ax: HX - 1900, ay: 3.1, az: HZ + 985, bx: HX - 1050, by: 3.1, bz: HZ + 985, count: 12, speed: 16, palette: [0xfde047, 0xf8fafc, 0x0284c7] },
      { ax: HX - 260, ay: 1.0, az: HZ - 340, bx: HX + 1560, by: 1.0, bz: HZ - 420, count: 18, speed: 20, palette: [0xf8fafc, 0xfacc15, 0x3b82f6, 0xef4444] },
      { ax: HX + 480, ay: 1.0, az: HZ - 480, bx: HX + 620, by: 1.0, bz: HZ - 920, count: 12, speed: 17, palette: [0xf8fafc, 0x16a34a, 0xf97316] },
    ];

    const cars = [];
    for (const lane of ROAD_LANES) {
      const dx = lane.bx - lane.ax;
      const dz = lane.bz - lane.az;
      const len = Math.hypot(dx, dz) || 1;
      const nx = -dz / len;
      const nz = dx / len;
      const heading = Math.atan2(dx, dz);

      for (let i = 0; i < lane.count; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        cars.push({
          lane,
          dir,
          t: (i / lane.count + Math.random() * 0.05) % 1,
          speedNorm: (lane.speed * (0.85 + Math.random() * 0.3)) / len,
          offsetX: nx * 4.5 * dir,
          offsetZ: nz * 4.5 * dir,
          heading: dir > 0 ? heading : heading + Math.PI,
          color: lane.palette[i % lane.palette.length],
        });
      }
    }

    const carBodyMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(2.6, 1.3, 5.4),
      new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.25 }),
      cars.length
    );
    const carTopMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(2.2, 0.9, 2.8),
      new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.2, metalness: 0.5 }),
      cars.length
    );
    const carLightsMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(2.1, 0.35, 0.3),
      new THREE.MeshBasicMaterial({ color: 0xfef08a }),
      cars.length
    );
    carBodyMesh.castShadow = true;
    cars.forEach((c, idx) => carBodyMesh.setColorAt(idx, tmpColor.setHex(c.color)));
    if (carBodyMesh.instanceColor) carBodyMesh.instanceColor.needsUpdate = true;
    scene.add(carBodyMesh, carTopMesh, carLightsMesh);

    // =========================================================================
    // 2. INSTANCED WALKING NPCs / PASSENGERS / GROUND CREW (~220)
    // =========================================================================
    const NPC_ZONES = [
      // NYC Parks & Terminal Ramps
      { cx: -220, y: 0.3, cz: 490, rx: 140, rz: 70, count: 28, speed: 2.2 },
      { cx: 195, y: 0.3, cz: -670, rx: 55, rz: 55, count: 16, speed: 2.0 },
      { cx: -1690, y: 2.6, cz: -250, rx: 45, rz: 150, count: 22, speed: 2.4, crew: true },
      { cx: -320, y: 2.7, cz: 1640, rx: 120, rz: 45, count: 18, speed: 2.4, crew: true },

      // Dubai Promenade & OMDB Terminal
      { cx: DX - 30, y: 0.3, cz: DZ - 140, rx: 90, rz: 60, count: 24, speed: 2.3 },
      { cx: DX + 1720, y: 0.3, cz: DZ - 1150, rx: 75, rz: 75, count: 16, speed: 2.0 },
      { cx: DX, y: 2.6, cz: DZ + 2120, rx: 260, rz: 65, count: 24, speed: 2.4, crew: true },

      // India Taj Gardens, India Gate, Gateway of India & VABB/VIDP Terminals
      { cx: IX + 1850, y: 0.4, cz: IZ - 1020, rx: 120, rz: 120, count: 28, speed: 2.1 },
      { cx: IX + 1850, y: 0.3, cz: IZ - 540, rx: 85, rz: 85, count: 16, speed: 2.1 },
      { cx: IX + 850, y: 0.3, cz: IZ + 580, rx: 55, rz: 55, count: 14, speed: 2.0 },
      { cx: IX - 320, y: 2.6, cz: IZ + 1310, rx: 180, rz: 45, count: 20, speed: 2.4, crew: true },

      // Hyderabad Corridor: DPS Nadergul, Colonies (Surya, Libra, Nakshatra, Badangpet, RCI, DRDO), Charminar & RGIA
      { cx: HX + 1290, y: 0.3, cz: HZ + 150, rx: 85, rz: 70, count: 26, speed: 2.3, school: true },
      { cx: HX + 480, y: 0.3, cz: HZ - 480, rx: 140, rz: 120, count: 22, speed: 1.9 }, // Surya Township
      { cx: HX + 980, y: 0.3, cz: HZ - 520, rx: 130, rz: 110, count: 20, speed: 1.9 }, // Libra Avenue
      { cx: HX + 1560, y: 0.3, cz: HZ - 420, rx: 130, rz: 115, count: 20, speed: 1.9 }, // Nakshatra Colony
      { cx: HX + 620, y: 0.3, cz: HZ - 920, rx: 110, rz: 95, count: 16, speed: 1.9 }, // Badangpet
      { cx: HX - 120, y: 0.3, cz: HZ + 380, rx: 180, rz: 150, count: 20, speed: 2.0 }, // RCI Township
      { cx: HX + 120, y: 0.3, cz: HZ - 1250, rx: 140, rz: 120, count: 22, speed: 1.9 }, // DRDO Kanchanbagh
      { cx: HX - 885, y: 0.3, cz: HZ - 1851, rx: 90, rz: 90, count: 24, speed: 2.1 },
      { cx: HX - 430, y: 0.3, cz: HZ - 2700, rx: 60, rz: 160, count: 18, speed: 2.0 },
      { cx: HX - 1900, y: 2.6, cz: HZ + 985, rx: 210, rz: 50, count: 22, speed: 2.4, crew: true },
    ];

    const NPC_OUTFITS = [0xef4444, 0x3b82f6, 0xf8fafc, 0x10b981, 0xa855f7, 0xf97316, 0x0284c7];
    const SKIN_TONES = [0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524];
    const PANTS_COLORS = [0x1e293b, 0x334155, 0x1e3a8a, 0x14532d, 0x3f3f46];
    const npcs = [];
    for (const z of NPC_ZONES) {
      for (let i = 0; i < z.count; i++) {
        npcs.push({
          zone: z,
          ax: z.cx + (Math.random() - 0.5) * z.rx * 1.5,
          az: z.cz + (Math.random() - 0.5) * z.rz * 1.5,
          angle: Math.random() * Math.PI * 2,
          radius: 8 + Math.random() * 26,
          phase: Math.random() * Math.PI * 2,
          color: z.crew && i % 2 === 0 ? 0xfacc15 : z.school ? (i % 3 === 0 ? 0xf8fafc : 0x14532d) : NPC_OUTFITS[i % NPC_OUTFITS.length],
          skin: SKIN_TONES[i % SKIN_TONES.length],
          pants: z.school ? 0x14532d : PANTS_COLORS[i % PANTS_COLORS.length],
          scale: z.school && i % 3 !== 0 ? 0.88 : 1.0,
        });
      }
    }

    const npcTorsoMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.54, 0.72, 0.30),
      new THREE.MeshStandardMaterial({ roughness: 0.78 }),
      npcs.length
    );
    const npcHeadMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.24, 8, 8),
      new THREE.MeshStandardMaterial({ roughness: 0.68 }),
      npcs.length
    );
    const npcHairMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.255, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.9 }),
      npcs.length
    );
    const legGeo = new THREE.BoxGeometry(0.18, 0.72, 0.2);
    legGeo.translate(0, -0.36, 0);
    const armGeo = new THREE.BoxGeometry(0.15, 0.58, 0.16);
    armGeo.translate(0, -0.26, 0);
    const npcLegLMesh = new THREE.InstancedMesh(legGeo, new THREE.MeshStandardMaterial({ roughness: 0.85 }), npcs.length);
    const npcLegRMesh = new THREE.InstancedMesh(legGeo, new THREE.MeshStandardMaterial({ roughness: 0.85 }), npcs.length);
    const npcArmLMesh = new THREE.InstancedMesh(armGeo, new THREE.MeshStandardMaterial({ roughness: 0.78 }), npcs.length);
    const npcArmRMesh = new THREE.InstancedMesh(armGeo, new THREE.MeshStandardMaterial({ roughness: 0.78 }), npcs.length);

    npcs.forEach((n, idx) => {
      npcTorsoMesh.setColorAt(idx, tmpColor.setHex(n.color));
      npcHeadMesh.setColorAt(idx, tmpColor.setHex(n.skin));
      npcArmLMesh.setColorAt(idx, tmpColor.setHex(n.color));
      npcArmRMesh.setColorAt(idx, tmpColor.setHex(n.color));
      npcLegLMesh.setColorAt(idx, tmpColor.setHex(n.pants));
      npcLegRMesh.setColorAt(idx, tmpColor.setHex(n.pants));
    });
    for (const m of [npcTorsoMesh, npcHeadMesh, npcArmLMesh, npcArmRMesh, npcLegLMesh, npcLegRMesh]) {
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    scene.add(npcTorsoMesh, npcHeadMesh, npcHairMesh, npcLegLMesh, npcLegRMesh, npcArmLMesh, npcArmRMesh);

    // =========================================================================
    // 3. HARBOR FERRIES, YACHTS & SHIPS (~26)
    // =========================================================================
    const SHIP_ROUTES = [
      // NYC Hudson & East River & Bay
      { ax: -1020, az: -1500, bx: -1020, bz: 1100, count: 5, speed: 14, color: 0xf97316, scale: 1.1 }, // Staten Island Ferry orange
      { ax: 760, az: -900, bx: 520, bz: 780, count: 4, speed: 12, color: 0xf8fafc, scale: 0.85 },
      { ax: -850, az: 900, bx: -1750, bz: 1650, count: 4, speed: 13, color: 0x334155, scale: 1.4 },
      // Dubai Gulf Yachts around Palm Jumeirah & Burj Al Arab
      { ax: DX - 2900, az: DZ - 900, bx: DX - 2000, bz: DZ + 950, count: 6, speed: 16, color: 0xf8fafc, scale: 0.9 },
      // India Arabian Sea Boats & Cargo Ships
      { ax: IX - 1500, az: IZ - 1600, bx: IX - 1350, bz: IZ + 850, count: 5, speed: 14, color: 0x0284c7, scale: 1.15 },
      { ax: IX + 1150, az: IZ + 350, bx: IX + 1450, bz: IZ + 1250, count: 3, speed: 12, color: 0xf97316, scale: 0.9 },
    ];

    const ships = [];
    for (const r of SHIP_ROUTES) {
      const dx = r.bx - r.ax;
      const dz = r.bz - r.az;
      const len = Math.hypot(dx, dz) || 1;
      const hdg = Math.atan2(dx, dz);
      for (let i = 0; i < r.count; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        ships.push({
          r,
          dir,
          t: (i / r.count + Math.random() * 0.1) % 1,
          speedNorm: r.speed / len,
          offset: (i - r.count / 2) * 38,
          heading: dir > 0 ? hdg : hdg + Math.PI,
          color: r.color,
          scale: r.scale,
        });
      }
    }

    const shipHullMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(9, 4.5, 34),
      new THREE.MeshStandardMaterial({ roughness: 0.55 }),
      ships.length
    );
    const shipCabinMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(7, 4.2, 14),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }),
      ships.length
    );
    ships.forEach((s, idx) => shipHullMesh.setColorAt(idx, tmpColor.setHex(s.color)));
    if (shipHullMesh.instanceColor) shipHullMesh.instanceColor.needsUpdate = true;
    scene.add(shipHullMesh, shipCabinMesh);

    // =========================================================================
    // 4. LIVING AI AIR TRAFFIC (AIRLINERS, FIGHTER PATROLS & HELICOPTERS)
    // =========================================================================
    const aiTraffic = [];

    // Helper to bind an AI airliner to an airport runway takeoff/landing oval
    function addAirlinerCircuit(rwy, colorHex, phaseOffset, speedMps = 68) {
      const rig = buildAILightPlane('airliner', colorHex);
      scene.add(rig.group);
      aiTraffic.push({
        type: 'circuit',
        rwy,
        rig,
        phase: phaseOffset,
        speedMps,
      });
    }

    const klbr = runways.find((r) => r.airportCode === 'KLBR');
    const kgov = runways.find((r) => r.airportCode === 'KGOV');
    const omdb = runways.find((r) => r.airportCode === 'OMDB');
    const vabb = runways.find((r) => r.airportCode === 'VABB');
    const vidp = runways.find((r) => r.airportCode === 'VIDP');
    const vohs = runways.find((r) => r.airportCode === 'VOHS');
    const vndg = runways.find((r) => r.airportCode === 'VNDG');

    if (klbr) addAirlinerCircuit(klbr, 0x5c0632, 0.0, 65); // Qatar Airways
    if (kgov) addAirlinerCircuit(kgov, 0xb91c1c, 0.45, 68); // Air India
    if (omdb) addAirlinerCircuit(omdb, 0xdc2626, 0.2, 74); // Emirates / SpiceJet
    if (vabb) addAirlinerCircuit(vabb, 0x1b3687, 0.65, 70); // IndiGo
    if (vidp) addAirlinerCircuit(vidp, 0xea580c, 0.85, 62); // Air India Express
    if (vohs) addAirlinerCircuit(vohs, 0x1b3687, 0.3, 72); // IndiGo VOHS Hyderabad
    if (vndg) addAirlinerCircuit(vndg, 0x16a34a, 0.72, 54); // Nadergul Flight School

    // Fighter Jet Patrol Orbits
    const fighterPatrols = [
      { cx: -120, cz: -350, rx: 1150, rz: 1050, alt: 340, speed: 0.16, color: 0x475569, phase: 0 },
      { cx: -120, cz: -350, rx: 1150, rz: 1050, alt: 345, speed: 0.16, color: 0xdc2626, phase: 0.18 }, // Wingman!
      { cx: DX, cz: DZ - 200, rx: 1350, rz: 1200, alt: 460, speed: 0.14, color: 0x64748b, phase: 1.5 },
      { cx: IX, cz: IZ - 300, rx: 1350, rz: 1150, alt: 290, speed: 0.15, color: 0x475569, phase: 3.1 },
      { cx: HX + 100, cz: HZ - 900, rx: 1450, rz: 1350, alt: 310, speed: 0.15, color: 0x334155, phase: 2.2 }, // IAF Hyderabad Corridor Patrol
    ];
    for (const p of fighterPatrols) {
      const rig = buildAILightPlane('fighter', p.color);
      scene.add(rig.group);
      aiTraffic.push({ type: 'orbit', ...p, rig });
    }

    // Sightseeing Helicopters
    const heliLoops = [
      { cx: -1980, cz: 1950, rx: 240, rz: 240, alt: 135, speed: 0.35, color: 0x0284c7, phase: 0 },
      { cx: DX - 2080, cz: DZ + 1080, rx: 220, rz: 220, alt: 245, speed: 0.32, color: 0xeab308, phase: 2.0 },
      { cx: IX + 850, cz: IZ + 580, rx: 240, rz: 240, alt: 110, speed: 0.34, color: 0xf97316, phase: 4.1 },
      { cx: HX - 900, cz: HZ - 2750, rx: 320, rz: 260, alt: 115, speed: 0.33, color: 0x16a34a, phase: 1.2 }, // Hussain Sagar Helicopter
    ];
    for (const h of heliLoops) {
      const rig = buildAILightPlane('heli', h.color);
      scene.add(rig.group);
      aiTraffic.push({ type: 'orbit', ...h, rig });
    }

    const trafficPositions = [];

    function update(timeSec, dt) {
      // 1) Update Cars
      for (let i = 0; i < cars.length; i++) {
        const c = cars[i];
        c.t = (c.t + c.dir * c.speedNorm * dt + 1) % 1;
        const x = c.lane.ax + (c.lane.bx - c.lane.ax) * c.t + c.offsetX;
        const y = c.lane.ay + (c.lane.by - c.lane.ay) * c.t;
        const z = c.lane.az + (c.lane.bz - c.lane.az) * c.t + c.offsetZ;

        dummy.position.set(x, y + 0.65, z);
        dummy.rotation.set(0, c.heading, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        carBodyMesh.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, y + 1.55, z);
        dummy.updateMatrix();
        carTopMesh.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x + Math.sin(c.heading) * 2.7, y + 0.55, z + Math.cos(c.heading) * 2.7);
        dummy.updateMatrix();
        carLightsMesh.setMatrixAt(i, dummy.matrix);
      }
      carBodyMesh.instanceMatrix.needsUpdate = true;
      carTopMesh.instanceMatrix.needsUpdate = true;
      carLightsMesh.instanceMatrix.needsUpdate = true;

      // 2) Update Detailed Articulated Walking NPCs (Limb Stride + Bob + Arms)
      for (let i = 0; i < npcs.length; i++) {
        const n = npcs[i];
        n.angle += (n.zone.speed / n.radius) * dt;
        const x = n.ax + Math.cos(n.angle) * n.radius;
        const z = n.az + Math.sin(n.angle) * n.radius;
        const s = n.scale || 1.0;
        const yaw = -n.angle;
        const strideSin = Math.sin(timeSec * 6.5 + n.phase);
        const bob = Math.abs(strideSin) * 0.08 * s;
        const swing = strideSin * 0.58;
        const fwdX = Math.sin(yaw);
        const fwdZ = Math.cos(yaw);
        const sideX = Math.cos(yaw);
        const sideZ = -Math.sin(yaw);
        const hipY = n.zone.y + 0.72 * s + bob;

        dummy.scale.setScalar(s);

        // Torso
        dummy.position.set(x, hipY + 0.36 * s, z);
        dummy.rotation.set(0, yaw, 0);
        dummy.updateMatrix();
        npcTorsoMesh.setMatrixAt(i, dummy.matrix);

        // Head & Hair Cap
        dummy.position.set(x, hipY + 0.96 * s, z);
        dummy.updateMatrix();
        npcHeadMesh.setMatrixAt(i, dummy.matrix);
        npcHairMesh.setMatrixAt(i, dummy.matrix);

        // Left & Right Legs pivoting around hip
        dummy.position.set(x - sideX * 0.14 * s, hipY, z - sideZ * 0.14 * s);
        dummy.rotation.set(swing, yaw, 0);
        dummy.updateMatrix();
        npcLegLMesh.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x + sideX * 0.14 * s, hipY, z + sideZ * 0.14 * s);
        dummy.rotation.set(-swing, yaw, 0);
        dummy.updateMatrix();
        npcLegRMesh.setMatrixAt(i, dummy.matrix);

        // Left & Right Arms pivoting around shoulders (opposite phase!)
        const shY = hipY + 0.66 * s;
        dummy.position.set(x - sideX * 0.34 * s, shY, z - sideZ * 0.34 * s);
        dummy.rotation.set(-swing * 0.85, yaw, 0);
        dummy.updateMatrix();
        npcArmLMesh.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x + sideX * 0.34 * s, shY, z + sideZ * 0.34 * s);
        dummy.rotation.set(swing * 0.85, yaw, 0);
        dummy.updateMatrix();
        npcArmRMesh.setMatrixAt(i, dummy.matrix);
        void fwdX; void fwdZ;
      }
      npcTorsoMesh.instanceMatrix.needsUpdate = true;
      npcHeadMesh.instanceMatrix.needsUpdate = true;
      npcHairMesh.instanceMatrix.needsUpdate = true;
      npcLegLMesh.instanceMatrix.needsUpdate = true;
      npcLegRMesh.instanceMatrix.needsUpdate = true;
      npcArmLMesh.instanceMatrix.needsUpdate = true;
      npcArmRMesh.instanceMatrix.needsUpdate = true;

      // 3) Update Harbor Ships
      for (let i = 0; i < ships.length; i++) {
        const s = ships[i];
        s.t = (s.t + s.dir * s.speedNorm * dt + 1) % 1;
        const x = s.r.ax + (s.r.bx - s.r.ax) * s.t + s.offset;
        const z = s.r.az + (s.r.bz - s.r.az) * s.t;
        const rollWave = Math.sin(timeSec * 1.4 + i) * 0.03;

        dummy.position.set(x, 1.1, z);
        dummy.rotation.set(0, s.heading, rollWave);
        dummy.scale.set(s.scale, s.scale, s.scale);
        dummy.updateMatrix();
        shipHullMesh.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x, 1.1 + 3.8 * s.scale, z);
        dummy.updateMatrix();
        shipCabinMesh.setMatrixAt(i, dummy.matrix);
      }
      shipHullMesh.instanceMatrix.needsUpdate = true;
      shipCabinMesh.instanceMatrix.needsUpdate = true;

      // 4) Update AI Airliners, Fighters & Helicopters
      trafficPositions.length = 0;
      for (const ai of aiTraffic) {
        if (ai.type === 'circuit') {
          ai.phase = (ai.phase + dt * 0.022) % 1;
          const u = ai.phase * Math.PI * 2;
          // Racetrack oval aligned with runway heading
          const localZ = Math.sin(u) * (ai.rwy.length * 0.95);
          const localX = (1 - Math.cos(u)) * 520;
          const cosR = Math.cos(ai.rwy.rad);
          const sinR = Math.sin(ai.rwy.rad);
          const wx = ai.rwy.cx + localX * cosR - localZ * sinR;
          const wz = ai.rwy.cz + localX * sinR + localZ * cosR;

          // Tangent velocity for heading
          const dLocalZ = Math.cos(u) * (ai.rwy.length * 0.95);
          const dLocalX = Math.sin(u) * 520;
          const vx = dLocalX * cosR - dLocalZ * sinR;
          const vz = dLocalX * sinR + dLocalZ * cosR;
          const hdg = Math.atan2(vx, -vz);

          // Altitude profile: low touch-and-go along runway leg (cos(u) > 0.7), cruise 260m downwind
          const runwayApproach = Math.max(0, Math.cos(u));
          const alt = runwayApproach > 0.75
            ? ai.rwy.yElev + 5.5 + (1 - (runwayApproach - 0.75) / 0.25) * 40
            : ai.rwy.yElev + 45 + (1 - runwayApproach) * 180;

          ai.rig.group.position.set(wx, alt, wz);
          ai.rig.group.rotation.order = 'YXZ';
          const bank = Math.abs(Math.sin(u)) > 0.65 ? 0 : -0.32;
          ai.rig.group.rotation.set(0, -hdg, bank);
          trafficPositions.push({ x: wx, z: wz, kind: 'airliner' });
        } else {
          ai.phase += dt * ai.speed;
          const x = ai.cx + Math.cos(ai.phase) * ai.rx;
          const z = ai.cz + Math.sin(ai.phase) * ai.rz;
          const vx = -Math.sin(ai.phase) * ai.rx * ai.speed;
          const vz = Math.cos(ai.phase) * ai.rz * ai.speed;
          const hdg = Math.atan2(vx, -vz);

          ai.rig.group.position.set(x, ai.alt, z);
          ai.rig.group.rotation.order = 'YXZ';
          ai.rig.group.rotation.set(0, -hdg, ai.rig.rotor ? 0.08 : -0.42);
          if (ai.rig.rotor) ai.rig.rotor.rotation.y += dt * 24;
          trafficPositions.push({ x, z, kind: ai.rig.rotor ? 'heli' : 'fighter' });
        }
      }
    }

    return { update, trafficPositions };
  }

  return { buildLivingWorld };
})();
