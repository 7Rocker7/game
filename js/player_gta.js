/**
 * GTA 5 Open-World Character, Gender Avatar, Walk/Run/Jump Physics,
 * Airport Terminal Check-In Counters, Interactive Inventory & Vehicle Entry/Exit Engine.
 */
window.PTFSPlayerGTA = (() => {
  const PROFILE_KEY = 'ptfs_gta_profile_v2';
  const HX = -26000, HZ = 2000;
  const IX = -6000, IZ = -800;
  const DX = 6200, DZ = -800;

  const OUTFITS = {
    casual: { label: 'Street Casual', topM: 0xb91c1c, topF: 0xe11d48, pantsM: 0x1e293b, pantsF: 0x1e3a8a, accent: 0xf8fafc },
    captain: { label: 'Airline Captain', topM: 0xf8fafc, topF: 0xf8fafc, pantsM: 0x0f172a, pantsF: 0x0f172a, accent: 0xeab308 },
    flightsuit: { label: 'Tactical Pilot', topM: 0x365314, topF: 0x3f6212, pantsM: 0x365314, pantsF: 0x3f6212, accent: 0xf97316 },
    kurta: { label: 'Hyderabadi Ethnic', topM: 0xd97706, topF: 0x0ea5e9, pantsM: 0xf8fafc, pantsF: 0xfef3c7, accent: 0xfacc15 },
  };

  const ITEM_CATALOG = [
    { id: 'passport', name: 'Pilot ID & Passport', icon: '🪪', category: 'doc', price: 0, desc: 'Verified DGCA / PTFS global flight & ground clearance' },
    { id: 'carkeys', name: 'Personal Car Keys', icon: '🔑', category: 'tool', price: 0, desc: 'Summon your personal car directly onto the street nearby' },
    { id: 'phone_link', name: 'M36 Link Radio', icon: '📱', category: 'tool', price: 0, desc: 'Remote telemetry transceiver & Hyderabad GPS nav' },
    { id: 'chai', name: 'Irani Chai & Osmania', icon: '🍵', category: 'consumable', price: 20, desc: 'Instant full stamina + 20s sprint boost from Charminar' },
    { id: 'biryani', name: 'Hyderabadi Dum Biryani', icon: '🍲', category: 'consumable', price: 45, desc: 'Rich saffron stamina feast: 45s super sprint speed!' },
    { id: 'aviators', name: 'Pilot Aviator Shades', icon: '🕶️', category: 'gear', equipKey: 'aviators', price: 75, desc: 'Equip gold-framed sunglasses directly on your 3D avatar' },
    { id: 'backpack', name: 'Explorer Flight Pack', icon: '🎒', category: 'gear', equipKey: 'backpack', price: 95, desc: 'Tactical commuter backpack worn by your 3D character' },
    { id: 'helmet', name: 'IAF Aero Flight Helmet', icon: '🪖', category: 'gear', equipKey: 'helmet', price: 140, desc: 'Visor flight helmet equipped on your 3D character' },
  ];

  const CHECKIN_STATIONS = [
    {
      id: 'vohs_main',
      code: 'VOHS',
      name: 'Hyderabad RGIA International Check-In Hall',
      sub: 'Shamshabad · Terminal 1 Departures & Bag Drop',
      x: HX - 6124,
      y: 2.5,
      z: HZ + 6500,
      yaw: 0,
      gatePos: { x: HX - 6214, y: 2.5, z: HZ + 6685, hdgDeg: 180 },
    },
    {
      id: 'vndg_desk',
      code: 'VNDG',
      name: 'Nadergul Aviation Academy Briefing Desk',
      sub: 'Nadergul Airfield · VFR Charter Check-In',
      x: HX + 8046,
      y: 2.5,
      z: HZ - 1045,
      yaw: Math.PI,
      gatePos: { x: HX + 8046, y: 2.5, z: HZ - 1092, hdgDeg: 0 },
    },
    {
      id: 'vabb_desk',
      code: 'VABB',
      name: 'Mumbai CSMIA Terminal 2 Check-In',
      sub: 'Sahar · International Peacock Concourse',
      x: IX - 320,
      y: 2.5,
      z: IZ + 1265,
      yaw: 0,
      gatePos: { x: IX - 410, y: 2.5, z: IZ + 1410, hdgDeg: 180 },
    },
    {
      id: 'omdb_desk',
      code: 'OMDB',
      name: 'Dubai International Terminal 3 Check-In',
      sub: 'Concourse A · Emirates Lounge',
      x: DX,
      y: 2.5,
      z: DZ + 2010,
      yaw: 0,
      gatePos: { x: DX - 90, y: 2.5, z: DZ + 2160, hdgDeg: 180 },
    },
    {
      id: 'kjfk_desk',
      code: 'KLBR',
      name: 'NYC Liberty International Check-In',
      sub: 'Terminal 4 · Gate A1–A6',
      x: -320,
      y: 2.5,
      z: 1585,
      yaw: 0,
      gatePos: { x: -410, y: 2.5, z: 1730, hdgDeg: 180 },
    },
  ];

  const CHAI_STALL_SPOTS = [
    { name: 'Surya Township Tea Corner', x: HX + 2840, z: HZ - 1340 },
    { name: 'Libra Avenue Irani Chai', x: HX + 6510, z: HZ + 1600 },
    { name: 'Nakshatra Colony Stall', x: HX + 1230, z: HZ - 1870 },
    { name: 'DPS Nadergul Canteen', x: HX + 6280, z: HZ + 2940 },
    { name: 'DRDO Kanchanbagh Tea Point', x: HX + 2610, z: HZ - 4990 },
    { name: 'RCI Gate Refreshments', x: HX + 930, z: HZ + 3490 },
    { name: 'Charminar Nimrah Irani Chai', x: HX - 1080, z: HZ - 7310 },
  ];

  function loadProfile() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        return {
          chosen: Boolean(raw.chosen),
          gender: raw.gender === 'female' ? 'female' : 'male',
          outfit: OUTFITS[raw.outfit] ? raw.outfit : 'casual',
          name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : 'Capt. Aryan',
          equipped: {
            aviators: Boolean(raw.equipped?.aviators),
            backpack: Boolean(raw.equipped?.backpack),
            helmet: Boolean(raw.equipped?.helmet),
          },
          bag: {
            passport: 1,
            carkeys: 1,
            phone_link: 1,
            chai: 1,
            ...(raw.bag || {}),
          },
          boardingPass: raw.boardingPass || null,
        };
      }
    } catch {
      // ignore storage errors
    }
    return {
      chosen: false,
      gender: 'male',
      outfit: 'casual',
      name: 'Capt. Aryan',
      equipped: { aviators: false, backpack: false, helmet: false },
      bag: { passport: 1, carkeys: 1, phone_link: 1, chai: 1 },
      boardingPass: null,
    };
  }

  function createAvatarRig(profile) {
    const isFemale = profile.gender === 'female';
    const out = OUTFITS[profile.outfit] || OUTFITS.casual;
    const topHex = isFemale ? out.topF : out.topM;
    const pantsHex = isFemale ? out.pantsF : out.pantsM;

    const root = new THREE.Group();
    const hipRoot = new THREE.Group();
    hipRoot.position.y = 0.88;
    root.add(hipRoot);

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe0ac69, roughness: 0.72 });
    const topMat = new THREE.MeshStandardMaterial({ color: topHex, roughness: 0.65 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: pantsHex, roughness: 0.78 });
    const accentMat = new THREE.MeshStandardMaterial({ color: out.accent, roughness: 0.45 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x171412, roughness: 0.85 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });

    // Sculpted Torso (athletic broad shoulders for male, tapered silhouette for female)
    const torsoW = isFemale ? 0.39 : 0.48;
    const torsoD = isFemale ? 0.24 : 0.27;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, 0.56, torsoD), topMat);
    torso.position.y = 0.28;
    torso.castShadow = true;
    hipRoot.add(torso);

    // Shirt collar / tie or accent lapel + optional Captain gold shoulder epaulets
    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.44, torsoD + 0.02), accentMat);
    lapel.position.set(0, 0.30, 0);
    hipRoot.add(lapel);

    if (profile.outfit === 'captain') {
      [-1, 1].forEach((side) => {
        const ep = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 0.16), accentMat);
        ep.position.set(side * (torsoW * 0.44), 0.56, 0);
        hipRoot.add(ep);
      });
    }

    // Head Group + Facial details + Hair/Ponytail
    const headGrp = new THREE.Group();
    headGrp.position.y = 0.72;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.29, 0.27), skinMat);
    head.castShadow = true;
    headGrp.add(head);

    // Hair Cap
    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.295, 0.11, 0.30), hairMat);
    hairTop.position.set(0, 0.125, -0.005);
    const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.295, isFemale ? 0.28 : 0.19, 0.10), hairMat);
    hairBack.position.set(0, isFemale ? 0.01 : 0.04, 0.125);
    headGrp.add(hairTop, hairBack);

    let ponytail = null;
    if (isFemale && !profile.equipped.helmet) {
      ponytail = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.035, 0.38, 7), hairMat);
      ponytail.position.set(0, -0.05, 0.18);
      ponytail.rotation.x = 0.35;
      headGrp.add(ponytail);
    }

    // Expressive eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    [-0.06, 0.06].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.02), eyeMat);
      eye.position.set(ex, 0.02, -0.14);
      headGrp.add(eye);
    });

    // Equipped 3D Pilot Aviators
    if (profile.equipped.aviators) {
      const shadeMat = new THREE.MeshStandardMaterial({ color: 0x020617, metalness: 0.75, roughness: 0.18 });
      const goldFrame = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.25 });
      [-0.068, 0.068].forEach((sx) => {
        const lens = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.062, 0.025), shadeMat);
        lens.position.set(sx, 0.025, -0.15);
        headGrp.add(lens);
      });
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.02), goldFrame);
      bridge.position.set(0, 0.045, -0.145);
      headGrp.add(bridge);
    }

    // Equipped Captain Cap or Aero Helmet
    if (profile.equipped.helmet) {
      const helm = new THREE.Mesh(
        new THREE.SphereGeometry(0.20, 12, 10),
        new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.3 })
      );
      helm.position.set(0, 0.04, 0.01);
      const visor = new THREE.Mesh(
        new THREE.BoxGeometry(0.26, 0.10, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.12, metalness: 0.85 })
      );
      visor.position.set(0, 0.03, -0.12);
      headGrp.add(helm, visor);
    } else if (profile.outfit === 'captain') {
      const capCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.10, 10), pantsMat);
      capCrown.position.set(0, 0.18, 0);
      const brim = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.02, 0.12), new THREE.MeshStandardMaterial({ color: 0x020617 }));
      brim.position.set(0, 0.14, -0.16);
      headGrp.add(capCrown, brim);
    }

    hipRoot.add(headGrp);

    // Equipped 3D Explorer Backpack
    if (profile.equipped.backpack) {
      const pack = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.42, 0.18),
        new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.72 })
      );
      pack.position.set(0, 0.30, torsoD * 0.5 + 0.09);
      pack.castShadow = true;
      hipRoot.add(pack);
    }

    // Articulated Limbs pivoting accurately at shoulders & hips
    function makeLimb(w, len, mat, shoe = false) {
      const grp = new THREE.Group();
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, len, w), mat);
      mesh.position.y = -len * 0.5;
      mesh.castShadow = true;
      grp.add(mesh);
      if (shoe) {
        const foot = new THREE.Mesh(new THREE.BoxGeometry(w * 1.12, 0.11, w * 1.48), shoeMat);
        foot.position.set(0, -len + 0.05, -0.04);
        grp.add(foot);
      } else {
        const hand = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, 0.12, w * 0.9), skinMat);
        hand.position.y = -len - 0.04;
        grp.add(hand);
      }
      return grp;
    }

    const armW = isFemale ? 0.115 : 0.135;
    const legW = isFemale ? 0.145 : 0.17;
    const armL = makeLimb(armW, 0.52, topMat, false);
    armL.position.set(-(torsoW * 0.5 + armW * 0.55), 0.52, 0);
    const armR = makeLimb(armW, 0.52, topMat, false);
    armR.position.set(torsoW * 0.5 + armW * 0.55, 0.52, 0);

    const legL = makeLimb(legW, 0.84, pantsMat, true);
    legL.position.set(-(torsoW * 0.25), 0.02, 0);
    const legR = makeLimb(legW, 0.84, pantsMat, true);
    legR.position.set(torsoW * 0.25, 0.02, 0);

    hipRoot.add(armL, armR, legL, legR);

    // Subtle ground shadow ring beneath feet
    const footRing = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.42, 18),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    footRing.rotation.x = -Math.PI / 2;
    footRing.position.y = 0.04;
    root.add(footRing);

    return { root, hipRoot, headGrp, ponytail, armL, armR, legL, legR };
  }

  function buildCheckInStationMeshes(scene) {
    const portals = [];
    const kioskMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.35, roughness: 0.35 });
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const archMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.78, side: THREE.DoubleSide });

    for (const st of CHECKIN_STATIONS) {
      const grp = new THREE.Group();
      grp.position.set(st.x, st.y, st.z);
      grp.rotation.y = st.yaw;

      // Open Curbside Check-In Counter Desk + Security Portal
      const desk = new THREE.Mesh(new THREE.BoxGeometry(10.5, 1.3, 2.2), kioskMat);
      desk.position.set(0, 0.65, 0);
      const deskTrim = new THREE.Mesh(new THREE.BoxGeometry(10.7, 0.32, 2.3), trimMat);
      deskTrim.position.set(0, 1.32, 0);

      // Overhead Illuminated "CHECK-IN & SECURITY" Arch + Digital FIDS board
      [-4.8, 4.8].forEach((px) => {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4.8, 0.5), archMat);
        col.position.set(px, 2.4, 0);
        grp.add(col);
      });
      const header = new THREE.Mesh(new THREE.BoxGeometry(10.4, 1.25, 0.6), trimMat);
      header.position.set(0, 4.9, 0);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 0.8), screenMat);
      screen.position.set(0, 4.9, -0.32);
      screen.rotation.y = Math.PI;
      const screenFront = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 0.8), screenMat);
      screenFront.position.set(0, 4.9, 0.32);

      // Security X-Ray Baggage Conveyor beside desk
      const scanner = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 3.2), archMat);
      scanner.position.set(6.8, 0.8, 0.4);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.75, 5.2), new THREE.MeshStandardMaterial({ color: 0x334155 }));
      belt.position.set(6.8, 0.38, 0.4);

      // Glowing GTA Interaction Ring
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.4, 3.1, 28), ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(0, 0.08, 3.4);

      grp.add(desk, deskTrim, header, screen, screenFront, scanner, belt, ring);
      scene.add(grp);
      portals.push(ring);
    }
    return portals;
  }

  function createSystem(scene, callbacks) {
    let profile = loadProfile();
    let avatar = createAvatarRig(profile);
    scene.add(avatar.root);
    avatar.root.visible = false;

    const stationRings = buildCheckInStationMeshes(scene);

    // Persistent parked car/plane placeholders so player sees their vehicle when stepping out on foot!
    let parkedCarGroup = null;
    let parkedCarState = null;

    // On-foot physics state
    const foot = {
      active: false,
      pos: new THREE.Vector3(HX + 2850, 0.25, HZ - 1320),
      velY: 0,
      onGround: true,
      heading: Math.PI,
      camYaw: Math.PI,
      camPitch: 0.28,
      speed: 0,
      stamina: 100,
      boostUntilSec: 0,
      walkPhase: 0,
    };

    function saveProfile() {
      try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      } catch {
        // ignore
      }
    }

    function rebuildAvatar() {
      const wasVis = avatar.root.visible;
      const pos = avatar.root.position.clone();
      const rot = avatar.root.rotation.y;
      scene.remove(avatar.root);
      avatar = createAvatarRig(profile);
      avatar.root.position.copy(pos);
      avatar.root.rotation.y = rot;
      avatar.root.visible = wasVis;
      scene.add(avatar.root);
    }

    function setParkedCar(carId, x, y, z, heading) {
      if (parkedCarGroup) {
        scene.remove(parkedCarGroup);
        parkedCarGroup = null;
      }
      parkedCarState = { carId, x, y, z, heading };
      if (window.PTFSVehicles && carId) {
        const rig = window.PTFSVehicles.createVehicleRig(carId);
        rig.group.position.set(x, y, z);
        rig.group.rotation.set(0, -heading, 0);
        scene.add(rig.group);
        parkedCarGroup = rig.group;
      }
    }

    function clearParkedCar() {
      if (parkedCarGroup) {
        scene.remove(parkedCarGroup);
        parkedCarGroup = null;
      }
      parkedCarState = null;
    }

    function getNearestContext(pos) {
      let best = null;
      let bestDist = Infinity;

      for (const st of CHECKIN_STATIONS) {
        const d = Math.hypot(pos.x - st.x, pos.z - (st.z + 2.5));
        if (d < 16 && d < bestDist) {
          bestDist = d;
          best = { type: 'checkin', station: st, dist: d, label: `Press [E] / [F] — Check-In at ${st.code} Terminal` };
        }
      }
      if (parkedCarState) {
        const d = Math.hypot(pos.x - parkedCarState.x, pos.z - parkedCarState.z);
        if (d < 9.5 && d < bestDist) {
          bestDist = d;
          best = { type: 'car', carState: parkedCarState, dist: d, label: 'Press [F] — Get In & Drive Car' };
        }
      }
      for (const cs of CHAI_STALL_SPOTS) {
        const d = Math.hypot(pos.x - cs.x, pos.z - cs.z);
        if (d < 12 && d < bestDist) {
          bestDist = d;
          best = { type: 'chai', stall: cs, dist: d, label: `Press [E] — Buy Irani Chai & Snacks (${cs.name})` };
        }
      }
      return best;
    }

    function updateFoot(dt, timeSec, moveFwd, moveRight, wantsSprint, wantsJump, findGroundY) {
      // Camera-relative GTA movement
      if (moveRight !== 0 && Math.abs(moveFwd) < 0.1) {
        foot.camYaw -= moveRight * 2.1 * dt;
      }
      const boostActive = timeSec < foot.boostUntilSec;
      const canSprint = wantsSprint && (foot.stamina > 2 || boostActive) && (Math.abs(moveFwd) > 0.1 || Math.abs(moveRight) > 0.1);
      if (canSprint) {
        if (!boostActive) foot.stamina = Math.max(0, foot.stamina - 20 * dt);
      } else {
        foot.stamina = Math.min(100, foot.stamina + 16 * dt);
      }

      const maxSpeed = (canSprint ? 9.8 : 4.4) * (boostActive ? 1.38 : 1.0);
      const dirX = Math.sin(foot.camYaw) * moveFwd + Math.cos(foot.camYaw) * moveRight;
      const dirZ = -Math.cos(foot.camYaw) * moveFwd + Math.sin(foot.camYaw) * moveRight;
      const dirLen = Math.hypot(dirX, dirZ);

      if (dirLen > 0.05) {
        const ux = dirX / dirLen;
        const uz = dirZ / dirLen;
        foot.speed += (maxSpeed - foot.speed) * Math.min(1, 10 * dt);
        foot.pos.x += ux * foot.speed * dt;
        foot.pos.z += uz * foot.speed * dt;
        const targetHdg = Math.atan2(ux, -uz);
        let diff = ((targetHdg - foot.heading + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        foot.heading += diff * Math.min(1, 12 * dt);
      } else {
        foot.speed += (0 - foot.speed) * Math.min(1, 12 * dt);
      }

      // Gravity + Jump
      const groundY = findGroundY ? findGroundY(foot.pos.x, foot.pos.z) : 0.25;
      if (wantsJump && foot.onGround) {
        foot.velY = 8.4;
        foot.onGround = false;
      }
      foot.velY -= 21.0 * dt;
      foot.pos.y += foot.velY * dt;
      if (foot.pos.y <= groundY) {
        foot.pos.y = groundY;
        foot.velY = 0;
        foot.onGround = true;
      }

      // Procedural GTA 5 Avatar Animation (Idle, Walk, Sprint, Jump!)
      avatar.root.position.copy(foot.pos);
      avatar.root.rotation.y = -foot.heading;

      if (!foot.onGround) {
        avatar.legL.rotation.x = 0.45;
        avatar.legR.rotation.x = -0.35;
        avatar.armL.rotation.x = -0.75;
        avatar.armR.rotation.x = 0.55;
        avatar.hipRoot.rotation.x = 0.08;
      } else if (foot.speed > 0.35) {
        foot.walkPhase += foot.speed * dt * 1.95;
        const amp = Math.min(0.88, foot.speed * 0.095);
        const s = Math.sin(foot.walkPhase);
        avatar.legL.rotation.x = s * amp;
        avatar.legR.rotation.x = -s * amp;
        avatar.armL.rotation.x = -s * amp * 0.85;
        avatar.armR.rotation.x = s * amp * 0.85;
        avatar.hipRoot.position.y = 0.88 + Math.abs(s) * 0.045;
        avatar.hipRoot.rotation.x = foot.speed > 6.5 ? -0.14 : -0.04;
        if (avatar.ponytail) {
          avatar.ponytail.rotation.x = 0.35 + (foot.speed / 10) * 0.55 + Math.sin(foot.walkPhase * 2) * 0.1;
        }
      } else {
        const breath = Math.sin(timeSec * 2.2) * 0.02;
        avatar.legL.rotation.x *= 0.85;
        avatar.legR.rotation.x *= 0.85;
        avatar.armL.rotation.x = breath;
        avatar.armR.rotation.x = -breath;
        avatar.hipRoot.position.y = 0.88 + breath * 0.25;
        avatar.hipRoot.rotation.x *= 0.85;
      }

      // Pulse check-in holographic rings
      for (const r of stationRings) {
        const sc = 1 + Math.sin(timeSec * 3.2) * 0.08;
        r.scale.set(sc, sc, 1);
      }
    }

    function addItem(itemId, count = 1) {
      profile.bag[itemId] = (profile.bag[itemId] || 0) + count;
      saveProfile();
    }

    function useOrEquipItem(itemId) {
      const def = ITEM_CATALOG.find((x) => x.id === itemId);
      if (!def) return null;
      if (def.equipKey) {
        if ((profile.bag[itemId] || 0) <= 0) return { ok: false, msg: 'Buy item in Bag Shop first!' };
        profile.equipped[def.equipKey] = !profile.equipped[def.equipKey];
        saveProfile();
        rebuildAvatar();
        return { ok: true, msg: `${profile.equipped[def.equipKey] ? 'Equipped' : 'Removed'} ${def.name}` };
      }
      if (itemId === 'chai' || itemId === 'biryani') {
        if ((profile.bag[itemId] || 0) <= 0) return { ok: false, msg: `Out of ${def.name}! Buy in Bag Shop.` };
        profile.bag[itemId]--;
        foot.stamina = 100;
        foot.boostUntilSec = (window.__ptfsTimeSec || 0) + (itemId === 'biryani' ? 45 : 20);
        saveProfile();
        return { ok: true, msg: `${def.icon} Enjoyed ${def.name}! Super Stamina Boost!` };
      }
      if (itemId === 'carkeys') {
        callbacks?.summonCar?.();
        return { ok: true, msg: '🔑 Car Keys: Summoning vehicle right onto the street!' };
      }
      return { ok: false, msg: def.desc };
    }

    function issueBoardingPass(routeName, seat, gateCode, terminalName) {
      const code = `AI-${Math.floor(100 + Math.random() * 899)}`;
      profile.boardingPass = {
        passenger: profile.name,
        gender: profile.gender.toUpperCase(),
        flightNo: code,
        route: routeName,
        seat,
        gate: gateCode,
        terminal: terminalName,
        issuedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      profile.bag.boarding_pass = 1;
      saveProfile();
      return profile.boardingPass;
    }

    return {
      OUTFITS,
      ITEM_CATALOG,
      CHECKIN_STATIONS,
      profile,
      foot,
      getAvatarRoot: () => avatar.root,
      setVisible: (v) => { avatar.root.visible = v; },
      setProfileDetails(patch) {
        Object.assign(profile, patch);
        saveProfile();
        rebuildAvatar();
      },
      setParkedCar,
      clearParkedCar,
      getParkedCar: () => parkedCarState,
      getNearestContext,
      updateFoot,
      addItem,
      useOrEquipItem,
      issueBoardingPass,
      saveProfile,
      pulseStationRings(timeSec) {
        window.__ptfsTimeSec = timeSec;
        for (const r of stationRings) {
          const sc = 1 + Math.sin(timeSec * 3.2) * 0.08;
          r.scale.set(sc, sc, 1);
        }
      },
    };
  }

  return { createSystem, CHECKIN_STATIONS, ITEM_CATALOG, OUTFITS };
})();
