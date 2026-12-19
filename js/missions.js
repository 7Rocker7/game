/**
 * PTFS Career Missions, Collectible Sky Rings, Coin Economy & Plane Unlock Engine.
 * Inspired by CrazyGames Airplane Flight Pilot Simulator.
 */
window.PTFSMissions = (() => {
  const STORAGE_KEY = 'ptfs_career_v1';
  const HX = -26000, HZ = 2000;
  const IX = -6000, IZ = -800;
  const DX = 6200, DZ = -800;

  const FREE_ROAM_RINGS = [
    // NYC
    { id: 'fr_nyc_1', x: -327, y: 175, z: -480, label: 'Manhattan Towers' },
    { id: 'fr_nyc_2', x: -1620, y: 95, z: 1620, label: 'Liberty Harbor' },
    { id: 'fr_nyc_3', x: 720, y: 120, z: -40, label: 'Brooklyn Span' },
    // Dubai
    { id: 'fr_dxb_1', x: DX - 2080, y: 155, z: DZ + 1080, label: 'Burj Al Arab Heli' },
    { id: 'fr_dxb_2', x: DX + 42, y: 310, z: DZ - 242, label: 'Burj Khalifa Spire' },
    { id: 'fr_dxb_3', x: DX - 2200, y: 95, z: DZ + 150, label: 'Palm Jumeirah' },
    // Mumbai / India
    { id: 'fr_bom_1', x: IX - 1250, y: 115, z: IZ - 2000, label: 'Bandra-Worli Sea Link' },
    { id: 'fr_bom_2', x: IX - 360, y: 88, z: IZ - 450, label: 'Marine Drive Necklace' },
    { id: 'fr_bom_3', x: IX + 902, y: 78, z: IZ + 670, label: 'Gateway of India' },
    { id: 'fr_bom_4', x: IX + 1850, y: 135, z: IZ - 1120, label: 'Taj Mahal Crown' },
    // Unified 1:1 Hyderabad Corridor
    { id: 'fr_hyd_1', x: HX - 5546, y: 125, z: HZ + 7346, label: 'RGIA Shamshabad' },
    { id: 'fr_hyd_2', x: HX + 920, y: 105, z: HZ + 3513, label: 'RCI Township' },
    { id: 'fr_hyd_3', x: HX + 6357, y: 92, z: HZ + 2967, label: 'DPS Nadergul' },
    { id: 'fr_hyd_4', x: HX + 8086, y: 95, z: HZ - 1202, label: 'Nadergul Airfield' },
    { id: 'fr_hyd_5', x: HX + 2651, y: 115, z: HZ - 5019, label: 'DRDO Kanchanbagh' },
    { id: 'fr_hyd_6', x: HX - 1100, y: 125, z: HZ - 7396, label: 'Charminar Old City' },
    { id: 'fr_hyd_7', x: HX - 1240, y: 115, z: HZ - 14320, label: 'Hussain Sagar Buddha' },
    { id: 'fr_hyd_8', x: HX - 9580, y: 125, z: HZ - 15050, label: 'Durgam Cable Bridge' },
    // Ground Street Coins (collectible while driving Cars through 1:1 Hyderabad Colonies!)
    { id: 'rd_hyd_surya', x: HX + 2850, y: 2.5, z: HZ - 1350, label: 'Surya Township Park' },
    { id: 'rd_hyd_libra', x: HX + 6532, y: 2.5, z: HZ + 1620, label: 'Libra Avenue Plaza' },
    { id: 'rd_hyd_naksh', x: HX + 1224, y: 2.5, z: HZ - 1891, label: 'Nakshatra Colony' },
    { id: 'rd_hyd_dps', x: HX + 6357, y: 2.5, z: HZ + 3055, label: 'DPS Nadergul Gate' },
    { id: 'rd_hyd_drdo', x: HX + 2651, y: 2.5, z: HZ - 4720, label: 'DRDO Township Lawn' },
  ];

  const MISSIONS = [
    {
      id: 'hyd_corridor_rings',
      region: 'Hyderabad, India',
      title: 'Hyderabad Tour: RGIA → DPS Nadergul → DRDO',
      desc: 'Depart VOHS and fly through sky rings over RCI Township, DPS Nadergul, DRDO Kanchanbagh, Charminar & Hussain Sagar!',
      rewardCoins: 240,
      parSec: 230,
      spawn: { x: HX - 8200, y: 145, z: HZ + 7346, hdgDeg: 89, airborne: true, speedKt: 245 },
      steps: [
        { type: 'ring', name: 'RGIA Wave Terminal', x: HX - 6124, y: 110, z: HZ + 6547, r: 72 },
        { type: 'ring', name: 'RCI Township Vignyanakancha', x: HX + 920, y: 110, z: HZ + 3513, r: 70 },
        { type: 'ring', name: 'DPS Nadergul Campus', x: HX + 6357, y: 98, z: HZ + 2967, r: 70 },
        { type: 'ring', name: 'DRDO Township Kanchanbagh', x: HX + 2651, y: 118, z: HZ - 5019, r: 70 },
        { type: 'ring', name: 'Charminar Historic Arch', x: HX - 1100, y: 120, z: HZ - 7396, r: 70 },
        { type: 'ring', name: 'Hussain Sagar Buddha', x: HX - 1240, y: 115, z: HZ - 14320, r: 76 },
      ],
    },
    {
      id: 'hyd_rgia_to_nadergul',
      region: 'Hyderabad, India',
      title: 'Airport Hopper: RGIA (VOHS) → Nadergul',
      desc: 'Take off from RGIA Shamshabad, overfly RCI & DPS Nadergul, and land cleanly at Nadergul Aviation Academy!',
      rewardCoins: 280,
      parSec: 210,
      spawn: { airportCode: 'VOHS', onGroundRunway: true },
      steps: [
        { type: 'ring', name: 'Climb Out Over VOHS', x: HX - 2200, y: 115, z: HZ + 6200, r: 75 },
        { type: 'ring', name: 'RCI Township Waypoint', x: HX + 920, y: 110, z: HZ + 3513, r: 70 },
        { type: 'ring', name: 'DPS Nadergul Flyby', x: HX + 6357, y: 95, z: HZ + 2967, r: 70 },
        { type: 'ring', name: 'Final Approach Nadergul', x: HX + 7200, y: 55, z: HZ - 1280, r: 68 },
        { type: 'land', name: 'Land at Nadergul Airfield (VNDG)', airportCode: 'VNDG', x: HX + 8086, y: 3, z: HZ - 1202, r: 340 },
      ],
    },
    {
      id: 'hyd_vip_charminar',
      region: 'Hyderabad, India',
      title: 'VIP City Sweep & RGIA Touchdown',
      desc: 'Escort past Durgam Cheruvu Cable Bridge, Charminar & DRDO Kanchanbagh, then land at Hyderabad RGIA (VOHS)!',
      rewardCoins: 340,
      parSec: 260,
      spawn: { x: HX - 11200, y: 210, z: HZ - 15400, hdgDeg: 105, airborne: true, speedKt: 260 },
      steps: [
        { type: 'ring', name: 'Durgam Cheruvu Bridge', x: HX - 9580, y: 125, z: HZ - 15050, r: 72 },
        { type: 'ring', name: 'Hussain Sagar Waterfront', x: HX - 1240, y: 125, z: HZ - 14320, r: 72 },
        { type: 'ring', name: 'Charminar & Old City', x: HX - 1100, y: 120, z: HZ - 7396, r: 70 },
        { type: 'ring', name: 'DRDO Kanchanbagh Checkpoint', x: HX + 2651, y: 118, z: HZ - 5019, r: 70 },
        { type: 'ring', name: 'VOHS RWY 27L Final', x: HX - 2200, y: 58, z: HZ + 7300, r: 74 },
        { type: 'land', name: 'Land on RGIA Runway (VOHS)', airportCode: 'VOHS', x: HX - 5546, y: 3, z: HZ + 7346, r: 650 },
      ],
    },
    {
      id: 'ind_marine_rings',
      region: 'Mumbai, India',
      title: 'Queen’s Necklace & Gateway Dash',
      desc: 'Thread Sea Link towers, Marine Drive palms, Taj Mahal Palace Hotel & Gateway of India in crisp coastal flight.',
      rewardCoins: 200,
      parSec: 115,
      spawn: { x: IX - 1650, y: 135, z: IZ - 2350, hdgDeg: 145, airborne: true, speedKt: 215 },
      steps: [
        { type: 'ring', name: 'Bandra-Worli Sea Link', x: IX - 1150, y: 110, z: IZ - 1900, r: 62 },
        { type: 'ring', name: 'Chowpatty & Marine Drive', x: IX - 360, y: 85, z: IZ - 850, r: 60 },
        { type: 'ring', name: 'Nariman Point Curve', x: IX - 340, y: 78, z: IZ + 120, r: 60 },
        { type: 'ring', name: 'Gateway & Taj Palace', x: IX + 902, y: 78, z: IZ + 670, r: 64 },
        { type: 'ring', name: 'CSMT Heritage Spire', x: IX + 1100, y: 105, z: IZ - 1200, r: 66 },
      ],
    },
    {
      id: 'ind_monsoon_rescue',
      region: 'Mumbai, India',
      title: 'Monsoon Emergency Landing (VABB)',
      desc: 'Fly through heavy Mumbai monsoon rain over Apollo Bunder and execute a safe emergency touchdown at VABB.',
      rewardCoins: 300,
      parSec: 135,
      weatherMode: 'RAIN',
      spawn: { x: IX + 1350, y: 155, z: IZ + 250, hdgDeg: 225, airborne: true, speedKt: 195 },
      steps: [
        { type: 'ring', name: 'Apollo Bunder Beacon', x: IX + 902, y: 86, z: IZ + 670, r: 64 },
        { type: 'ring', name: 'VABB Harbor Final', x: IX + 950, y: 42, z: IZ + 1650, r: 62 },
        { type: 'land', name: 'Land at Mumbai VABB', airportCode: 'VABB', x: IX + 120, y: 3, z: IZ + 1650, r: 420 },
      ],
    },
    {
      id: 'ind_taj_relief',
      region: 'Mumbai / India',
      title: 'Taj Snow Zone Winter Drop',
      desc: 'Fly low over the Taj Mahal snow gardens to deliver winter supplies, then land at Taj Heritage Airfield (VIDP).',
      rewardCoins: 270,
      parSec: 120,
      weatherMode: 'ZONES',
      spawn: { x: IX + 1050, y: 150, z: IZ - 1120, hdgDeg: 90, airborne: true, speedKt: 180 },
      steps: [
        { type: 'ring', name: 'Taj Charbagh Drop (<115m)', x: IX + 1850, y: 82, z: IZ - 1120, r: 66 },
        { type: 'ring', name: 'India Gate Supply Pass', x: IX + 1850, y: 74, z: IZ - 540, r: 66 },
        { type: 'ring', name: 'Turn Base for VIDP', x: IX + 2680, y: 52, z: IZ + 280, r: 62 },
        { type: 'land', name: 'Land at Taj Heritage (VIDP)', airportCode: 'VIDP', x: IX + 2680, y: 3, z: IZ - 650, r: 360 },
      ],
    },
    {
      id: 'nyc_carrier_landing',
      region: 'New York City',
      title: 'USS Liberty Aircraft Carrier Landing',
      desc: 'Classic CrazyGames Carrier Ops! Line up past Statue of Liberty and catch the short deck of USS Liberty (CVN-36).',
      rewardCoins: 360,
      parSec: 120,
      spawn: { x: -1620, y: 120, z: 2450, hdgDeg: 22, airborne: true, speedKt: 138 },
      steps: [
        { type: 'ring', name: 'Statue of Liberty Approach', x: -1580, y: 65, z: 2050, r: 60 },
        { type: 'ring', name: 'Carrier Groove Final', x: -1360, y: 30, z: 1780, r: 54 },
        { type: 'land', name: 'Touchdown USS Liberty Deck', airportCode: 'CVN36', x: -1250, y: 13, z: 1550, r: 190 },
      ],
    },
    {
      id: 'dxb_burj_chal',
      region: 'Dubai, UAE',
      title: 'Burj Khalifa Spire & OMDB Arrival',
      desc: 'Fly over Palm Jumeirah crescent, bank past Burj Al Arab & Burj Khalifa, and land smoothly at Dubai Intl.',
      rewardCoins: 290,
      parSec: 145,
      spawn: { x: DX - 2550, y: 145, z: DZ + 150, hdgDeg: 105, airborne: true, speedKt: 225 },
      steps: [
        { type: 'ring', name: 'Palm Jumeirah Fronds', x: DX - 2100, y: 105, z: DZ + 380, r: 64 },
        { type: 'ring', name: 'Burj Al Arab Sail', x: DX - 2080, y: 175, z: DZ + 1080, r: 64 },
        { type: 'ring', name: 'Burj Khalifa Mid-Tower', x: DX + 42, y: 340, z: DZ - 242, r: 72 },
        { type: 'ring', name: 'OMDB Runway 09L Final', x: DX - 1080, y: 52, z: DZ + 1880, r: 68 },
        { type: 'land', name: 'Land at Dubai Intl (OMDB)', airportCode: 'OMDB', x: DX, y: 3, z: DZ + 1880, r: 420 },
      ],
    },
  ];

  function loadCareer() {
    const def = {
      coins: 120,
      stars: 0,
      unlockedPlanes: ['skyhawk', 'twinjet', 'indigo', 'supercar', 'suv'],
      sandboxAll: false,
      completedMissions: {},
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        coins: Number.isFinite(parsed.coins) ? Math.max(0, parsed.coins) : def.coins,
        stars: Number.isFinite(parsed.stars) ? Math.max(0, parsed.stars) : 0,
        unlockedPlanes: Array.isArray(parsed.unlockedPlanes) ? [...new Set([...def.unlockedPlanes, ...parsed.unlockedPlanes])] : def.unlockedPlanes,
        sandboxAll: Boolean(parsed.sandboxAll),
        completedMissions: parsed.completedMissions && typeof parsed.completedMissions === 'object' ? parsed.completedMissions : {},
      };
    } catch {
      return def;
    }
  }

  function saveCareer(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota
    }
  }

  function getRank(state) {
    const score = state.coins + state.stars * 120;
    if (score >= 2800) return 'Wing Commander';
    if (score >= 1600) return 'Senior Captain';
    if (score >= 900) return 'Line Captain';
    if (score >= 420) return 'First Officer';
    return 'Flight Cadet';
  }

  function createEngine(scene, callbacks = {}) {
    const career = loadCareer();
    let activeMission = null;
    let stepIndex = 0;
    let elapsedSec = 0;
    const freeRoamCooldowns = new Map();

    // Group holding free-roam spinning gold rings & active mission ring/beacon
    const group = new THREE.Group();
    scene.add(group);

    // Build Free-Roam Collectible Rings
    const frGeo = new THREE.TorusGeometry(20, 1.5, 10, 28);
    const frMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.72 });
    const frMeshes = FREE_ROAM_RINGS.map((r) => {
      const m = new THREE.Mesh(frGeo, frMat);
      m.position.set(r.x, r.y, r.z);
      group.add(m);
      return { data: r, mesh: m };
    });

    // Mission Target Gate Mesh + Ground Beam
    const targetRingGroup = new THREE.Group();
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(28, 2.2, 12, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.92 })
    );
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(22, 1.1, 10, 32),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.85 })
    );
    const beaconBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 14, 180, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false })
    );
    beaconBeam.position.y = 90;
    targetRingGroup.add(outerRing, innerRing, beaconBeam);
    targetRingGroup.visible = false;
    group.add(targetRingGroup);

    const nextRingMesh = new THREE.Mesh(
      new THREE.TorusGeometry(24, 1.6, 10, 28),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.42 })
    );
    nextRingMesh.visible = false;
    group.add(nextRingMesh);

    function isPlaneUnlocked(plane) {
      if (!plane || !plane.price || plane.price <= 0) return true;
      if (career.sandboxAll) return true;
      return career.unlockedPlanes.includes(plane.id);
    }

    function unlockPlane(plane) {
      if (!plane || isPlaneUnlocked(plane)) return { ok: true };
      if (career.coins < plane.price) {
        return { ok: false, reason: `Need ${plane.price - career.coins} more coins!` };
      }
      career.coins -= plane.price;
      career.unlockedPlanes.push(plane.id);
      saveCareer(career);
      window.PTFSSound?.playMissionComplete();
      callbacks.onCareerChange?.(career);
      return { ok: true };
    }

    function toggleSandboxUnlockAll() {
      career.sandboxAll = !career.sandboxAll;
      saveCareer(career);
      callbacks.onCareerChange?.(career);
      return career.sandboxAll;
    }

    function awardCoins(amount, reason = '') {
      career.coins += amount;
      saveCareer(career);
      callbacks.onCareerChange?.(career);
      if (reason) callbacks.onToast?.(`+${amount} COINS · ${reason}`);
    }

    function startMission(missionId) {
      const m = MISSIONS.find((x) => x.id === missionId);
      if (!m) return false;
      activeMission = m;
      stepIndex = 0;
      elapsedSec = 0;
      callbacks.onMissionStart?.(m);
      syncVisuals();
      return true;
    }

    function cancelMission() {
      if (!activeMission) return;
      activeMission = null;
      stepIndex = 0;
      targetRingGroup.visible = false;
      nextRingMesh.visible = false;
      callbacks.onMissionUpdate?.(null);
    }

    function syncVisuals() {
      if (!activeMission || stepIndex >= activeMission.steps.length) {
        targetRingGroup.visible = false;
        nextRingMesh.visible = false;
        return;
      }
      const step = activeMission.steps[stepIndex];
      targetRingGroup.visible = true;
      targetRingGroup.position.set(step.x, step.type === 'land' ? step.y + 8 : step.y, step.z);
      beaconBeam.visible = step.type === 'land';
      outerRing.material.color.setHex(step.type === 'land' ? 0x22c55e : 0x38bdf8);

      const nxt = activeMission.steps[stepIndex + 1];
      if (nxt) {
        nextRingMesh.visible = true;
        nextRingMesh.position.set(nxt.x, nxt.type === 'land' ? nxt.y + 8 : nxt.y, nxt.z);
        targetRingGroup.lookAt(nxt.x, step.y, nxt.z);
      } else {
        nextRingMesh.visible = false;
      }
    }

    function completeMission() {
      const m = activeMission;
      const fast = elapsedSec <= m.parSec;
      const starsEarned = fast ? 3 : elapsedSec <= m.parSec * 1.45 ? 2 : 1;
      const bonus = starsEarned === 3 ? 60 : starsEarned === 2 ? 25 : 0;
      const total = m.rewardCoins + bonus;

      const prev = career.completedMissions[m.id];
      if (!prev || starsEarned > prev.stars) {
        career.stars += starsEarned - (prev?.stars || 0);
      }
      career.completedMissions[m.id] = {
        stars: Math.max(prev?.stars || 0, starsEarned),
        bestTimeSec: prev ? Math.min(prev.bestTimeSec, Math.round(elapsedSec)) : Math.round(elapsedSec),
      };
      career.coins += total;
      saveCareer(career);

      activeMission = null;
      stepIndex = 0;
      targetRingGroup.visible = false;
      nextRingMesh.visible = false;

      window.PTFSSound?.playMissionComplete();
      callbacks.onCareerChange?.(career);
      callbacks.onMissionUpdate?.(null);
      callbacks.onToast?.(`MISSION COMPLETE! +${total} COINS (${starsEarned}★) — ${m.title}`);
    }

    function update({ dt, timeSec, flight, runwayUnder }) {
      const nowMs = performance.now();

      // Rotate free-roam golden rings & detect pickups
      for (const fr of frMeshes) {
        const coolingUntil = freeRoamCooldowns.get(fr.data.id) || 0;
        const ready = nowMs >= coolingUntil;
        fr.mesh.visible = ready;
        if (!ready) continue;
        fr.mesh.rotation.y = timeSec * 1.6;
        const d = Math.hypot(flight.pos.x - fr.data.x, flight.pos.y - fr.data.y, flight.pos.z - fr.data.z);
        if (d < 46) {
          freeRoamCooldowns.set(fr.data.id, nowMs + 45000);
          window.PTFSSound?.playCoin();
          awardCoins(20, fr.data.label);
        }
      }

      if (!activeMission) return;
      elapsedSec += dt;
      const step = activeMission.steps[stepIndex];
      if (!step) return;

      outerRing.rotation.z = timeSec * 1.4;
      innerRing.rotation.z = -timeSec * 2.1;
      beaconBeam.material.opacity = 0.16 + Math.sin(timeSec * 4) * 0.08;
      nextRingMesh.rotation.y = timeSec * 1.1;

      const dist = Math.hypot(flight.pos.x - step.x, flight.pos.y - step.y, flight.pos.z - step.z);
      const horizDist = Math.hypot(flight.pos.x - step.x, flight.pos.z - step.z);

      let cleared = false;
      if (step.type === 'ring') {
        cleared = dist < (step.r || 60);
        if (cleared) {
          window.PTFSSound?.playRing();
          awardCoins(15);
          callbacks.onToast?.(`RING ${stepIndex + 1}/${activeMission.steps.length}: ${step.name} (+15 COINS)`);
        }
      } else if (step.type === 'land') {
        const onRightAirport = runwayUnder && runwayUnder.airportCode === step.airportCode;
        cleared = flight.onGround && (onRightAirport || horizDist < (step.r || 260));
      }

      if (cleared) {
        stepIndex++;
        if (stepIndex >= activeMission.steps.length) {
          completeMission();
          return;
        }
        syncVisuals();
      }

      const curStep = activeMission.steps[stepIndex];
      callbacks.onMissionUpdate?.({
        mission: activeMission,
        step: curStep,
        stepIndex,
        totalSteps: activeMission.steps.length,
        distM: Math.round(Math.hypot(flight.pos.x - curStep.x, flight.pos.z - curStep.z)),
        elapsedSec: Math.round(elapsedSec),
      });
    }

    function getActiveTarget() {
      if (!activeMission || stepIndex >= activeMission.steps.length) return null;
      return activeMission.steps[stepIndex];
    }

    return {
      MISSIONS,
      getCareer: () => career,
      getRank: () => getRank(career),
      isPlaneUnlocked,
      unlockPlane,
      toggleSandboxUnlockAll,
      awardCoins,
      startMission,
      cancelMission,
      getActiveTarget,
      getActiveMission: () => activeMission,
      update,
    };
  }

  return { MISSIONS, FREE_ROAM_RINGS, createEngine };
})();
