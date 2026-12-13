/**
 * Highly Detailed Driveable & Respawnable 3D Vehicles (Cars, SUV, Follow-Me, DPS Coach).
 * Features sculpted ExtrudeGeometry silhouettes, recessed dark windshields, wheel arches,
 * rotating multi-spoke alloy wheels, pivoting front-wheel Ackermann steering,
 * dynamic LED headlights & brake/reverse taillights.
 */
window.PTFSVehicles = (() => {
  const CAR_CATALOG = [
    {
      id: 'supercar',
      name: 'Bharat GT-R Coupe',
      category: 'CARS & GROUND',
      badge: 'SPORTS CAR',
      price: 0,
      maxKt: 132, // ~245 km/h
      revMaxKt: 34,
      accel: 38,
      turnRate: 2.3,
      wheelRadius: 0.42,
      bodyColor: 0xdc2626,
      accentColor: 0x1e293b,
      camDist: 12.5,
      camHeight: 3.8,
      hoodEye: [0, 1.35, -0.45],
    },
    {
      id: 'suv',
      name: 'Deccan Safari 4x4 SUV',
      category: 'CARS & GROUND',
      badge: 'LUXURY SUV',
      price: 0,
      maxKt: 98, // ~181 km/h
      revMaxKt: 28,
      accel: 28,
      turnRate: 2.1,
      wheelRadius: 0.48,
      bodyColor: 0xf8fafc,
      accentColor: 0x0f172a,
      camDist: 13.5,
      camHeight: 4.4,
      hoodEye: [0, 1.72, -0.35],
    },
    {
      id: 'marshal',
      name: 'RGIA Follow-Me Marshal',
      category: 'CARS & GROUND',
      badge: 'AIRPORT OPS',
      price: 90,
      maxKt: 105,
      revMaxKt: 30,
      accel: 31,
      turnRate: 2.25,
      wheelRadius: 0.46,
      bodyColor: 0xfacc15,
      accentColor: 0x111827,
      camDist: 13.2,
      camHeight: 4.3,
      hoodEye: [0, 1.68, -0.35],
    },
    {
      id: 'bus',
      name: 'DPS Nadergul Yellow Coach',
      category: 'CARS & GROUND',
      badge: 'SCHOOL BUS',
      price: 110,
      maxKt: 68, // ~125 km/h
      revMaxKt: 20,
      accel: 18,
      turnRate: 1.65,
      wheelRadius: 0.56,
      bodyColor: 0xf59e0b,
      accentColor: 0x14532d,
      camDist: 17.5,
      camHeight: 5.8,
      hoodEye: [0, 2.35, -2.9],
    },
  ];

  function createDetailedWheel(radius, width, rimHex = 0xdbeafe) {
    const steerGroup = new THREE.Group();
    const spinGroup = new THREE.Group();

    const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.92, metalness: 0.05 });
    const rimMat = new THREE.MeshStandardMaterial({ color: rimHex, roughness: 0.25, metalness: 0.85 });
    const discMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4, metalness: 0.6 });

    const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 18), tireMat);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.64, radius * 0.64, width + 0.02, 14), rimMat);
    rim.rotation.z = Math.PI / 2;

    // 5-spoke star inset so rotation is clearly visible!
    for (let i = 0; i < 5; i++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(width + 0.05, radius * 1.18, radius * 0.14), rimMat);
      spoke.rotation.x = (i * Math.PI) / 5;
      spinGroup.add(spoke);
    }

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.22, radius * 0.22, width + 0.06, 10), discMat);
    hub.rotation.z = Math.PI / 2;

    spinGroup.add(tire, rim, hub);
    steerGroup.add(spinGroup);
    return { steerGroup, spinGroup };
  }

  function createVehicleRig(carId) {
    const meta = CAR_CATALOG.find((c) => c.id === carId) || CAR_CATALOG[0];
    const g = new THREE.Group();
    const bodyGroup = new THREE.Group();
    g.add(bodyGroup);

    const paint = new THREE.MeshStandardMaterial({ color: meta.bodyColor, roughness: 0.22, metalness: 0.45 });
    const darkTrim = new THREE.MeshStandardMaterial({ color: meta.accentColor, roughness: 0.55, metalness: 0.35 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.08, metalness: 0.88 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.92 });
    const headLightMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3 });
    const tailLightMat = new THREE.MeshBasicMaterial({ color: 0x991b1b });
    const revLightMat = new THREE.MeshBasicMaterial({ color: 0x334155 });

    const wheels = [];
    const frontWheels = [];
    let beaconMesh = null;

    if (meta.id === 'bus') {
      // Sculpted School Bus / Coach (length ~9.6m, width ~2.5m)
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.45, 9.4), darkTrim);
      chassis.position.y = 0.65;
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.48, 2.05, 9.2), paint);
      body.position.set(0, 1.85, 0);
      body.castShadow = true;
      const nose = new THREE.Mesh(new THREE.BoxGeometry(2.38, 1.05, 1.3), paint);
      nose.position.set(0, 1.35, -4.75);
      nose.castShadow = true;
      const band = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.24, 9.25), darkTrim);
      band.position.set(0, 1.45, 0);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.18, 8.8), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 }));
      roof.position.set(0, 2.94, 0);
      const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.85, 0.14), glass);
      windshield.position.set(0, 2.3, -4.55);
      windshield.rotation.x = -0.15;
      const sideGlassL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.72, 7.6), glass);
      sideGlassL.position.set(-1.22, 2.28, 0.2);
      const sideGlassR = sideGlassL.clone();
      sideGlassR.position.x = 1.22;
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.55, 0.12), chrome);
      grille.position.set(0, 1.15, -5.42);
      bodyGroup.add(chassis, body, nose, band, roof, windshield, sideGlassL, sideGlassR, grille);

      for (const sx of [-0.95, 0.95]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.12), headLightMat);
        hl.position.set(sx, 1.15, -5.42);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.28, 0.12), tailLightMat);
        tl.position.set(sx, 1.25, 4.62);
        bodyGroup.add(hl, tl);
      }

      for (const [wx, wz, isFront] of [[-1.18, -3.1, true], [1.18, -3.1, true], [-1.18, 2.6, false], [1.18, 2.6, false]]) {
        const w = createDetailedWheel(meta.wheelRadius, 0.42);
        w.steerGroup.position.set(wx, meta.wheelRadius, wz);
        g.add(w.steerGroup);
        wheels.push(w);
        if (isFront) frontWheels.push(w);
      }
    } else if (meta.id === 'suv' || meta.id === 'marshal') {
      // Sculpted Modern SUV Silhouette
      const lower = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.72, 4.85), paint);
      lower.position.y = 0.88;
      lower.castShadow = true;
      const bumperF = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.34, 0.45), darkTrim);
      bumperF.position.set(0, 0.58, -2.35);
      const bumperR = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.34, 0.4), darkTrim);
      bumperR.position.set(0, 0.58, 2.35);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.72, 2.65), paint);
      cabin.position.set(0, 1.56, 0.35);
      cabin.castShadow = true;
      const windF = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.65, 0.12), glass);
      windF.position.set(0, 1.52, -0.95);
      windF.rotation.x = 0.52;
      const windR = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.56, 0.12), glass);
      windR.position.set(0, 1.54, 1.66);
      windR.rotation.x = -0.38;
      const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.52, 2.32), glass);
      sideGlass.position.set(0, 1.54, 0.35);
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.35, 0.12), chrome);
      grille.position.set(0, 0.88, -2.44);
      const roofRailsL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 2.3), chrome);
      roofRailsL.position.set(-0.76, 1.96, 0.35);
      const roofRailsR = roofRailsL.clone();
      roofRailsR.position.x = 0.76;
      bodyGroup.add(lower, bumperF, bumperR, cabin, windF, windR, sideGlass, grille, roofRailsL, roofRailsR);

      if (meta.id === 'marshal') {
        beaconMesh = new THREE.Mesh(
          new THREE.BoxGeometry(1.15, 0.22, 0.35),
          new THREE.MeshBasicMaterial({ color: 0xf97316 })
        );
        beaconMesh.position.set(0, 2.04, 0.1);
        const checker = new THREE.Mesh(new THREE.BoxGeometry(2.19, 0.22, 2.6), darkTrim);
        checker.position.set(0, 0.9, 0.2);
        bodyGroup.add(beaconMesh, checker);
      }

      for (const sx of [-0.78, 0.78]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.12), headLightMat);
        hl.position.set(sx, 0.95, -2.44);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.12), tailLightMat);
        tl.position.set(sx, 0.98, 2.44);
        const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.18), darkTrim);
        mirror.position.set(sx > 0 ? 1.08 : -1.08, 1.28, -0.78);
        bodyGroup.add(hl, tl, mirror);
      }

      for (const [wx, wz, isFront] of [[-1.02, -1.52, true], [1.02, -1.52, true], [-1.02, 1.48, false], [1.02, 1.48, false]]) {
        const w = createDetailedWheel(meta.wheelRadius, 0.36);
        w.steerGroup.position.set(wx, meta.wheelRadius, wz);
        g.add(w.steerGroup);
        wheels.push(w);
        if (isFront) frontWheels.push(w);
      }
    } else {
      // Sculpted Bharat GT-R Sports Coupe via ExtrudeGeometry Side Profile!
      const sideProfile = new THREE.Shape();
      sideProfile.moveTo(-2.45, 0.26);
      sideProfile.lineTo(2.42, 0.26);
      sideProfile.lineTo(2.42, 0.85);
      sideProfile.lineTo(1.75, 0.95);
      sideProfile.lineTo(0.82, 1.38);
      sideProfile.lineTo(-0.42, 1.38);
      sideProfile.lineTo(-1.35, 0.94);
      sideProfile.lineTo(-2.38, 0.72);
      sideProfile.closePath();

      const bodyGeo = new THREE.ExtrudeGeometry(sideProfile, { depth: 2.02, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 });
      bodyGeo.rotateY(-Math.PI / 2);
      bodyGeo.translate(1.01, 0, 0);
      const hull = new THREE.Mesh(bodyGeo, paint);
      hull.castShadow = true;

      // Dark tinted wraparound canopy & side windows
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.44, 1.95), glass);
      canopy.position.set(0, 1.14, -0.05);
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.14, 0.55), darkTrim);
      splitter.position.set(0, 0.24, -2.25);
      const diffuser = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.22, 0.4), darkTrim);
      diffuser.position.set(0, 0.28, 2.32);

      // Rear GT Carbon Wing Spoiler + Twin Exhaust Pipes
      const spoilerBar = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.08, 0.38), darkTrim);
      spoilerBar.position.set(0, 1.24, 2.22);
      const strutL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.24), darkTrim);
      strutL.position.set(-0.62, 1.04, 2.22);
      const strutR = strutL.clone();
      strutR.position.x = 0.62;
      const grille = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.28, 0.12), darkTrim);
      grille.position.set(0, 0.48, -2.44);

      bodyGroup.add(hull, canopy, splitter, diffuser, spoilerBar, strutL, strutR, grille);

      for (const sx of [-0.75, 0.75]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.14), headLightMat);
        hl.position.set(sx, 0.58, -2.44);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.14), tailLightMat);
        tl.position.set(sx, 0.78, 2.44);
        const rl = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 0.14), revLightMat);
        rl.position.set(sx * 0.5, 0.78, 2.44);
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 8), chrome);
        pipe.rotation.x = Math.PI / 2;
        pipe.position.set(sx * 0.7, 0.32, 2.48);
        const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.18), darkTrim);
        mirror.position.set(sx > 0 ? 1.08 : -1.08, 0.96, -0.7);
        bodyGroup.add(hl, tl, rl, pipe, mirror);
      }

      for (const [wx, wz, isFront] of [[-0.98, -1.52, true], [0.98, -1.52, true], [-0.98, 1.48, false], [0.98, 1.48, false]]) {
        const w = createDetailedWheel(meta.wheelRadius, 0.34, 0xe2e8f0);
        w.steerGroup.position.set(wx, meta.wheelRadius, wz);
        g.add(w.steerGroup);
        wheels.push(w);
        if (isFront) frontWheels.push(w);
      }
    }

    function update({ dt, speedKt, steerRad, braking, reversing, timeSec }) {
      const speedMps = speedKt * 0.514444;
      const wheelSpin = (speedMps / Math.max(0.25, meta.wheelRadius)) * dt;
      for (const w of wheels) w.spinGroup.rotation.x -= wheelSpin;
      for (const fw of frontWheels) fw.steerGroup.rotation.y = steerRad;

      // Subtle suspension body roll on high-speed corners & nose dive under braking
      const targetBodyRoll = -steerRad * Math.min(1, Math.abs(speedKt) / 45) * 0.11;
      const targetBodyPitch = braking ? -0.035 : reversing ? 0.025 : 0;
      bodyGroup.rotation.z += (targetBodyRoll - bodyGroup.rotation.z) * Math.min(1, 10 * dt);
      bodyGroup.rotation.x += (targetBodyPitch - bodyGroup.rotation.x) * Math.min(1, 10 * dt);

      tailLightMat.color.setHex(braking ? 0xff2b2b : 0x991b1b);
      revLightMat.color.setHex(reversing ? 0xf8fafc : 0x334155);
      if (beaconMesh) {
        beaconMesh.material.color.setHex(Math.floor(timeSec * 6) % 2 === 0 ? 0xf97316 : 0xfef08a);
      }
    }

    return { group: g, meta, update };
  }

  return { CAR_CATALOG, createVehicleRig };
})();
