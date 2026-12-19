(() => {
  const IS_STATIC_SITE = document.querySelector('meta[name="ptfs-host-mode"]')?.content === 'static';
  const root = document.getElementById('canvas-root');

  // HUD elements
  const hudSpeed = document.getElementById('hud-speed');
  const hudThr = document.getElementById('hud-thr');
  const thrFill = document.getElementById('thr-fill');
  const thrSlider = document.getElementById('thr-slider');
  const hudAlt = document.getElementById('hud-alt');
  const hudAltM = document.getElementById('hud-alt-m');
  const hudVs = document.getElementById('hud-vs');
  const hudHdgReadout = document.getElementById('hud-hdg-readout');
  const hudViewReadout = document.getElementById('hud-view-readout');
  const hudAircraft = document.getElementById('hud-aircraft');
  const hudRegion = document.getElementById('hud-region');
  const hudLandmark = document.getElementById('hud-landmark');
  const hudAlert = document.getElementById('hud-alert');
  const hudToast = document.getElementById('hud-toast');
  const pillPitch = document.getElementById('pill-pitch');
  const pillRoll = document.getElementById('pill-roll');
  const pillState = document.getElementById('pill-state');
  const srcDot = document.getElementById('src-dot');
  const srcText = document.getElementById('src-text');

  const btnThrRev = document.getElementById('btn-thr-rev');
  const btnThrStop = document.getElementById('btn-thr-stop');
  const btnThrTaxi = document.getElementById('btn-thr-taxi');
  const btnThrCruise = document.getElementById('btn-thr-cruise');
  const btnThrMax = document.getElementById('btn-thr-max');
  const btnCarMode = document.getElementById('btn-car-mode');
  const btnSpawn = document.getElementById('btn-spawn');
  const btnAircraft = document.getElementById('btn-aircraft');
  const btnConnect = document.getElementById('btn-connect');
  const btnSound = document.getElementById('btn-sound');
  const btnTime = document.getElementById('btn-time');
  const btnWeather = document.getElementById('btn-weather');
  const btnStickPad = document.getElementById('btn-stick-pad');
  const btnKeysHelp = document.getElementById('btn-keys-help');
  const pillLocalWx = document.getElementById('pill-local-wx');
  const stickPad = document.getElementById('stick-pad');
  const stickZone = document.getElementById('stick-zone');
  const stickPuck = document.getElementById('stick-puck');
  const stickReadout = document.getElementById('stick-readout');
  const btnStickLevel = document.getElementById('btn-stick-level');
  const btnStickBrake = document.getElementById('btn-stick-brake');
  const keysPopover = document.getElementById('keys-popover');
  const btnCloseKeys = document.getElementById('btn-close-keys');
  const btnGear = document.getElementById('btn-gear');
  const btnFlaps = document.getElementById('btn-flaps');
  const btnPushback = document.getElementById('btn-pushback');
  const btnBrake = document.getElementById('btn-brake');
  const btnMouseYoke = document.getElementById('btn-mouse-yoke');
  const btnKbdDemo = document.getElementById('btn-kbd-demo');
  const btnView = document.getElementById('btn-view');
  const btnZero = document.getElementById('btn-zero');
  const btnReset = document.getElementById('btn-reset');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const flightKit = document.getElementById('flight-kit');
  const btnKitCollapse = document.getElementById('btn-kit-collapse');
  const hudCoins = document.getElementById('hud-coins');
  const btnMissions = document.getElementById('btn-missions');
  const missionsModal = document.getElementById('missions-modal');
  const btnCloseMissions = document.getElementById('btn-close-missions');
  const missionGrid = document.getElementById('mission-grid');
  const careerRank = document.getElementById('career-rank');
  const careerCoins = document.getElementById('career-coins');
  const careerStars = document.getElementById('career-stars');
  const missionHud = document.getElementById('mission-hud');
  const mhStep = document.getElementById('mh-step');
  const mhTitle = document.getElementById('mh-title');
  const mhMeta = document.getElementById('mh-meta');
  const btnMissionCancel = document.getElementById('btn-mission-cancel');
  const hangarCoins = document.getElementById('hangar-coins');
  const btnSandboxUnlock = document.getElementById('btn-sandbox-unlock');

  // GTA 5 Character, Airport Check-In & Bag DOM refs
  const btnFootMode = document.getElementById('btn-foot-mode');
  const btnInventory = document.getElementById('btn-inventory');
  const gtaPrompt = document.getElementById('gta-prompt');
  const gtaFootBar = document.getElementById('gta-foot-bar');
  const gtaFootLabel = document.getElementById('gta-foot-label');
  const gtaStaminaFill = document.getElementById('gta-stamina-fill');

  const avatarModal = document.getElementById('avatar-modal');
  const btnCloseAvatar = document.getElementById('btn-close-avatar');
  const pickMale = document.getElementById('pick-male');
  const pickFemale = document.getElementById('pick-female');
  const avatarNameInput = document.getElementById('avatar-name-input');
  const avatarOutfitPills = document.getElementById('avatar-outfit-pills');
  const btnStartFootSurya = document.getElementById('btn-start-foot-surya');
  const btnStartFootRgia = document.getElementById('btn-start-foot-rgia');
  const btnStartFlyNow = document.getElementById('btn-start-fly-now');

  const checkinModal = document.getElementById('checkin-modal');
  const btnCloseCheckin = document.getElementById('btn-close-checkin');
  const ciTitle = document.getElementById('ci-title');
  const ciSub = document.getElementById('ci-sub');
  const ciRoute = document.getElementById('ci-route');
  const ciSeat = document.getElementById('ci-seat');
  const bpCode = document.getElementById('bp-code');
  const bpPax = document.getElementById('bp-pax');
  const bpRoute = document.getElementById('bp-route');
  const bpSeat = document.getElementById('bp-seat');
  const btnIssuePass = document.getElementById('btn-issue-pass');
  const btnWalkToGate = document.getElementById('btn-walk-to-gate');
  const btnBoardFlight = document.getElementById('btn-board-flight');

  const inventoryModal = document.getElementById('inventory-modal');
  const btnCloseInv = document.getElementById('btn-close-inv');
  const btnOpenAvatarEdit = document.getElementById('btn-open-avatar-edit');
  const invCoins = document.getElementById('inv-coins');
  const invGrid = document.getElementById('inv-grid');

  const radarPanel = document.getElementById('radar-panel');
  const radarCanvas = document.getElementById('radar-canvas');
  const rctx = radarCanvas.getContext('2d');
  const btnRadarZoomIn = document.getElementById('btn-radar-zoom-in');
  const btnRadarZoomOut = document.getElementById('btn-radar-zoom-out');
  const btnRadarExpand = document.getElementById('btn-radar-expand');

  const compassCanvas = document.getElementById('compass-canvas');
  const cctx = compassCanvas.getContext('2d');
  const cockpitHudCanvas = document.getElementById('cockpit-hud');
  const chctx = cockpitHudCanvas.getContext('2d');
  const mouseYokeOverlay = document.getElementById('mouse-yoke-overlay');
  const yokeDot = document.getElementById('yoke-dot');

  const spawnModal = document.getElementById('spawn-modal');
  const btnCloseSpawn = document.getElementById('btn-close-spawn');
  const hangarTabs = document.getElementById('hangar-tabs');
  const hangarStrip = document.getElementById('hangar-strip');
  const spawnGrid = document.getElementById('spawn-grid');

  const connectModal = document.getElementById('connect-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const qrContainer = document.getElementById('qr-container');
  const qrSimContainer = document.getElementById('qr-sim-container');
  const wifiUrlText = document.getElementById('wifi-url-text');
  const wifiHttpUrlText = document.getElementById('wifi-http-url-text');
  const simLanUrlText = document.getElementById('sim-lan-url-text');
  const simHostUrlText = document.getElementById('sim-host-url-text');
  const usbUrlText = document.getElementById('usb-url-text');
  const btnUsbSetup = document.getElementById('btn-usb-setup');
  const usbStatusText = document.getElementById('usb-status-text');

  // --- THREE.JS SCENE SETUP ---
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x9bc4e8);
  scene.fog = new THREE.FogExp2(0xc7dff2, 0.00014);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.3, 36000);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  root.appendChild(renderer.domElement);

  const skyGeo = new THREE.SphereGeometry(32000, 28, 18);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(0x3a7ec7) },
      horizonColor: { value: new THREE.Color(0xd5e7f5) },
      bottomColor: { value: new THREE.Color(0x88b0d4) },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vWorldPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col = h >= 0.0
          ? mix(horizonColor, topColor, pow(h, 0.55))
          : mix(horizonColor, bottomColor, pow(-h, 0.6));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyMesh);

  // Starfield, Sun & Moon mounted cleanly on sky-dome anchor
  const skyCelestialGroup = new THREE.Group();
  const starCount = 1200;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(0.08 + Math.random() * 0.92);
    const r = 30000;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xf8fafc, size: 58, sizeAttenuation: true, transparent: true, opacity: 0.0, depthWrite: false, fog: false,
  });
  const starField = new THREE.Points(starGeo, starMat);

  const sunDiscMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.95, fog: false });
  const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(360, 14, 10), sunDiscMat);
  const moonDiscMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.0, fog: false });
  const moonDisc = new THREE.Mesh(new THREE.SphereGeometry(290, 14, 10), moonDiscMat);
  skyCelestialGroup.add(starField, sunDisc, moonDisc);
  scene.add(skyCelestialGroup);

  const hemiLight = new THREE.HemisphereLight(0xdbeeff, 0x627385, 0.85);
  scene.add(hemiLight);
  const sunLight = new THREE.DirectionalLight(0xfff4e0, 1.38);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 50;
  sunLight.shadow.camera.far = 2600;
  const shadowSpan = 760;
  sunLight.shadow.camera.left = -shadowSpan;
  sunLight.shadow.camera.right = shadowSpan;
  sunLight.shadow.camera.top = shadowSpan;
  sunLight.shadow.camera.bottom = -shadowSpan;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight, sunLight.target);
  const SUN_OFFSET = new THREE.Vector3(680, 950, 500);

  function createFacadeTextures(baseHex, windowHex, accentHex, cols = 8, rows = 12) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    const ec = document.createElement('canvas');
    ec.width = 256;
    ec.height = 256;
    const ectx = ec.getContext('2d');
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, 256, 256);

    const cellW = 256 / cols;
    const cellH = 256 / rows;
    for (let r = 0; r < rows; r++) {
      for (let k = 0; k < cols; k++) {
        const hash = (r * 17 + k * 31) % 11;
        ctx.fillStyle = hash < 2 ? accentHex : windowHex;
        ctx.fillRect(k * cellW + 3, r * cellH + 3, cellW - 6, cellH - 6);
        if (hash < 5) {
          ectx.fillStyle = hash === 0 ? '#bae6fd' : hash < 3 ? '#fef08a' : '#f59e0b';
          ectx.fillRect(k * cellW + 3, r * cellH + 3, cellW - 6, cellH - 6);
        }
      }
    }
    const map = new THREE.CanvasTexture(c);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.encoding = THREE.sRGBEncoding;
    map.anisotropy = 4;

    const emissiveMap = new THREE.CanvasTexture(ec);
    emissiveMap.wrapS = THREE.RepeatWrapping;
    emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.encoding = THREE.sRGBEncoding;
    return { map, emissiveMap };
  }

  function makeBuildingMat(baseHex, windowHex, accentHex, cols, rows, roughness, metalness) {
    const { map, emissiveMap } = createFacadeTextures(baseHex, windowHex, accentHex, cols, rows);
    return new THREE.MeshStandardMaterial({
      map,
      emissiveMap,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.0,
      roughness,
      metalness,
    });
  }

  const STYLE_MATS = {
    glass: makeBuildingMat('#6e8ea8', '#3c6180', '#b7d6ec', 10, 14, 0.28, 0.55),
    darkglass: makeBuildingMat('#2b3847', '#17202b', '#6d8ca8', 10, 14, 0.25, 0.6),
    artdeco: makeBuildingMat('#bcae99', '#3f4b57', '#d8c59e', 8, 14, 0.72, 0.1),
    limestone: makeBuildingMat('#c9c0b1', '#4b5563', '#e0d3b8', 8, 12, 0.82, 0.05),
    brick: makeBuildingMat('#9a6252', '#353e4a', '#cca67a', 7, 10, 0.88, 0.02),
    steel: makeBuildingMat('#b6c2ce', '#4e6073', '#e2ebf4', 10, 16, 0.35, 0.65),
  };
  const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x7b848f, roughness: 0.9, metalness: 0.05 });

  function mergeBufferGeoms(geoms) {
    if (geoms.length === 0) return null;
    let totalVerts = 0;
    const prepared = geoms.map((g) => {
      const nonIdx = g.index ? g.toNonIndexed() : g;
      totalVerts += nonIdx.attributes.position.count;
      return nonIdx;
    });
    const positions = new Float32Array(totalVerts * 3);
    const normals = new Float32Array(totalVerts * 3);
    const uvs = new Float32Array(totalVerts * 2);
    let offset = 0;
    for (const g of prepared) {
      positions.set(g.attributes.position.array, offset * 3);
      normals.set(g.attributes.normal.array, offset * 3);
      if (g.attributes.uv) uvs.set(g.attributes.uv.array, offset * 2);
      offset += g.attributes.position.count;
      g.dispose();
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    out.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    return out;
  }

  const worldState = window.PTFSWorld.buildWorld(scene, STYLE_MATS);
  const livingState = window.PTFSLivingWorld.buildLivingWorld(scene, worldState.runways);
  let missionEngine = null;

  function buildHeroOneWTC(wx, wz) {
    const group = new THREE.Group();
    group.position.set(wx, 0, wz);
    const podium = new THREE.Mesh(new THREE.BoxGeometry(62, 58, 62), STYLE_MATS.darkglass);
    podium.position.y = 29;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(22, 34, 359, 8), STYLE_MATS.glass);
    shaft.position.y = 58 + 359 / 2;
    shaft.rotation.y = Math.PI / 8;
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(23, 23, 6, 8), roofMaterial);
    ring.position.y = 417;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 2.6, 124, 8), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.7 }));
    spire.position.y = 417 + 62;
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(2.2, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff3b30 }));
    beacon.position.y = 541;
    group.add(podium, shaft, ring, spire, beacon);
    scene.add(group);
  }

  function buildHeroBurjKhalifa(wx, wz) {
    const group = new THREE.Group();
    group.position.set(wx, 0, wz);
    const tierCount = 16;
    const tierH = 620 / tierCount;
    const core = new THREE.Mesh(new THREE.CylinderGeometry(7, 26, 650, 6), STYLE_MATS.glass);
    core.position.y = 325;
    group.add(core);
    for (let arm = 0; arm < 3; arm++) {
      const armAngle = (arm * Math.PI * 2) / 3;
      const tiersForArm = tierCount - arm;
      for (let t = 0; t < tiersForArm; t++) {
        const frac = t / tierCount;
        const radius = 26 * (1 - frac * 0.72);
        const dist = 22 * (1 - frac * 0.78);
        const wing = new THREE.Mesh(
          new THREE.CylinderGeometry(radius * 0.65, radius * 0.8, (t + 1) * tierH, 6),
          t % 2 === 0 ? STYLE_MATS.steel : STYLE_MATS.glass
        );
        wing.position.set(Math.cos(armAngle) * dist, ((t + 1) * tierH) / 2, Math.sin(armAngle) * dist);
        group.add(wing);
      }
    }
    const spireBase = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 8.5, 110, 8), STYLE_MATS.steel);
    spireBase.position.y = 705;
    const spireNeedle = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 2.5, 78, 8), new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.8 }));
    spireNeedle.position.y = 799;
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(2.8, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff2222 }));
    beacon.position.y = 828;
    group.add(spireBase, spireNeedle, beacon);
    scene.add(group);
  }

  let namedLandmarks = [...worldState.worldLandmarks];
  let collidableBoxes = [];
  let hydStreetProps = null;

  async function loadAllCities() {
    const wallBuckets = { glass: [], darkglass: [], artdeco: [], limestone: [], brick: [], steel: [] };
    const roofBuckets = [];
    const lakeBuckets = [];
    const roadBuckets = [];
    let builtOneWTC = false;
    let builtBurj = false;
    const spiredNames = new Set();
    const bestByName = new Map();
    for (const lm of namedLandmarks) bestByName.set(lm.name, lm);

    const REGION_DATA_FILES = {
      nyc: 'lower_manhattan.json',
      dubai: 'dubai_downtown.json',
      india: 'india_mumbai.json',
      hyderabad: 'india_hyderabad.json',
    };
    const results = await Promise.all(
      worldState.REGIONS.map(async (region) => {
        try {
          const url = IS_STATIC_SITE
            ? `./data/${REGION_DATA_FILES[region.id]}`
            : `/api/region/${region.id}`;
          const res = await fetch(url);
          if (!res.ok) return { region, buildings: [], lakes: [], roads: [] };
          const data = await res.json();
          return {
            region,
            raw: data,
            buildings: data.buildings || [],
            lakes: data.lakes || [],
            roads: data.roads || [],
          };
        } catch {
          return { region, raw: null, buildings: [], lakes: [], roads: [] };
        }
      })
    );

    const INDIA_STYLE_CYCLE = ['limestone', 'artdeco', 'limestone', 'brick', 'artdeco'];

    for (const { region, raw, buildings, lakes, roads } of results) {
      const ox = region.offsetX;
      const oz = region.offsetZ;
      if (region.id === 'hyderabad' && raw) {
        hydStreetProps = window.PTFSHydProps?.buildStreetscape(scene, raw, ox, oz) || null;
        livingState.addDynamicHydTraffic?.(raw.roads, ox, oz);
      }

      // Render OSM lakes (e.g., Hyderabad Deccan lakes)
      for (const lk of lakes) {
        if (!lk.p || lk.p.length < 3) continue;
        try {
          const sh = new THREE.Shape();
          lk.p.forEach(([x, z], idx) => {
            if (idx === 0) sh.moveTo(x + ox, -(z + oz));
            else sh.lineTo(x + ox, -(z + oz));
          });
          sh.closePath();
          const g = new THREE.ShapeGeometry(sh);
          g.rotateX(-Math.PI / 2);
          g.translate(0, 0.28, 0);
          lakeBuckets.push(g);
        } catch {
          // ignore degenerate lake polygon
        }
      }

      // Render OSM street roadmap (every street + satellite lane texture, smart 5m vertex merge for 60 FPS)
      const roadSegmentsForRadar = [];
      for (const rd of roads) {
        if (!rd.p || rd.p.length < 2) continue;
        const rw = rd.w || 10;
        let prevX = rd.p[0][0];
        let prevZ = rd.p[0][1];
        for (let i = 1; i < rd.p.length; i++) {
          const [x2, z2] = rd.p[i];
          const dx = x2 - prevX;
          const dz = z2 - prevZ;
          const len = Math.hypot(dx, dz);
          if (len < 5.5 && i < rd.p.length - 1) continue;
          const mx = (prevX + x2) * 0.5;
          const mz = (prevZ + z2) * 0.5;
          prevX = x2;
          prevZ = z2;
          if (len < 2) continue;
          if (region.id === 'hyderabad') {
            if (mx > -7950 && mx < -3250 && mz > 6420 && mz < 7560) continue; // Keep 1:1 RGIA runways & apron clean
            if (mx > 7540 && mx < 8640 && mz > -1380 && mz < -1020) continue; // Keep 1:1 VNDG strip clean
          }
          const segGeo = new THREE.PlaneGeometry(rw, len + rw * 0.42);
          segGeo.rotateX(-Math.PI / 2);
          const uv = segGeo.attributes.uv;
          if (uv) {
            for (let k = 0; k < uv.count; k++) {
              uv.setXY(k, uv.getX(k), uv.getY(k) * Math.max(1, len / 18));
            }
          }
          segGeo.rotateY(Math.atan2(dx, dz));
          segGeo.translate(mx + ox, 0.16, mz + oz);
          roadBuckets.push(segGeo);
          if (rw >= 7.5 || len >= 18) {
            roadSegmentsForRadar.push({ x1: mx - dx * 0.5 + ox, z1: mz - dz * 0.5 + oz, x2: mx + dx * 0.5 + ox, z2: mz + dz * 0.5 + oz, w: rw });
          }
        }
      }
      if (roadSegmentsForRadar.length) {
        worldState.radarRoads = [...(worldState.radarRoads || []), ...roadSegmentsForRadar];
      }

      for (const b of buildings) {
        if (!b.p || b.p.length < 3) continue;
        const wcx = b.cx + ox;
        const wcz = b.cz + oz;

        // Skip generic OSM boxes replaced by high-detail sculpted 3D hero monuments
        if (region.id === 'india') {
          if (b.n === 'Gateway of India - गेटवे ऑफ इंडिया' || b.n === 'Taj Mahal Palace Hotel') continue;
          if (b.cx > 290 && b.cx < 400 && b.cz > -380 && b.cz < 80) continue; // Oval Maidan park
        }
        if (region.id === 'hyderabad') {
          if (b.n === 'Delhi Public School' || b.n === 'Charminar' || b.n === 'International Departures Terminal') continue;
          if (b.cx > -7950 && b.cx < -3250 && b.cz > 6420 && b.cz < 7560) continue; // RGIA 1:1 runways/apron clear
          if (b.cx > 7540 && b.cx < 8640 && b.cz > -1380 && b.cz < -1020) continue; // Nadergul Airfield 1:1 strip clear
        }

        if (b.n === 'One World Trade Center' && b.s === 'owtc') {
          if (!builtOneWTC) {
            buildHeroOneWTC(-327 + ox, -693 + oz);
            collidableBoxes.push({ cx: -327 + ox, cz: -693 + oz, h: 541, r: 34 });
            builtOneWTC = true;
          }
          continue;
        }
        if (b.n === 'Burj Khalifa' && b.s === 'burj') {
          if (!builtBurj) {
            buildHeroBurjKhalifa(42 + ox, -242 + oz);
            collidableBoxes.push({ cx: 42 + ox, cz: -242 + oz, h: 828, r: 42 });
            bestByName.set('Burj Khalifa', { name: 'Burj Khalifa', cx: 42 + ox, cz: -242 + oz, h: 828, region: region.name });
            builtBurj = true;
          }
          continue;
        }

        const shape = new THREE.Shape();
        b.p.forEach(([x, z], idx) => {
          const wx = x + ox;
          const wz = z + oz;
          if (idx === 0) shape.moveTo(wx, -wz);
          else shape.lineTo(wx, -wz);
        });
        shape.closePath();

        const bodyH = b.sp ? Math.max(20, b.h - b.sp) : b.h;
        const ext = new THREE.ExtrudeGeometry(shape, { depth: bodyH, bevelEnabled: false, steps: 1 });
        ext.rotateX(-Math.PI / 2);
        const nonIdx = ext.index ? ext.toNonIndexed() : ext;
        ext.dispose();

        const pos = nonIdx.attributes.position.array;
        const norm = nonIdx.attributes.normal.array;
        const uv = nonIdx.attributes.uv.array;
        const triCount = pos.length / 9;
        const wallPos = [], wallNorm = [], wallUv = [];
        const roofPos = [], roofNorm = [], roofUv = [];

        for (let t = 0; t < triCount; t++) {
          const i9 = t * 9;
          const i6 = t * 6;
          if (norm[i9 + 1] > 0.75) {
            for (let k = 0; k < 9; k++) { roofPos.push(pos[i9 + k]); roofNorm.push(norm[i9 + k]); }
            for (let k = 0; k < 6; k++) roofUv.push(uv[i6 + k] * 0.04);
          } else if (norm[i9 + 1] > -0.75) {
            for (let k = 0; k < 9; k++) { wallPos.push(pos[i9 + k]); wallNorm.push(norm[i9 + k]); }
            for (let k = 0; k < 6; k++) wallUv.push(uv[i6 + k] * 0.032);
          }
        }
        nonIdx.dispose();

        let styleKey = b.s;
        if ((region.id === 'india' || region.id === 'hyderabad') && styleKey === 'brick') {
          if (b.h > 78) styleKey = 'glass';
          else {
            const hash = Math.abs(Math.round(b.cx * 7 + b.cz * 13));
            styleKey = INDIA_STYLE_CYCLE[hash % INDIA_STYLE_CYCLE.length];
          }
        }
        const style = wallBuckets[styleKey] ? styleKey : 'limestone';
        if (wallPos.length > 0) {
          const wg = new THREE.BufferGeometry();
          wg.setAttribute('position', new THREE.Float32BufferAttribute(wallPos, 3));
          wg.setAttribute('normal', new THREE.Float32BufferAttribute(wallNorm, 3));
          wg.setAttribute('uv', new THREE.Float32BufferAttribute(wallUv, 2));
          wallBuckets[style].push(wg);
        }
        if (roofPos.length > 0) {
          const rg = new THREE.BufferGeometry();
          rg.setAttribute('position', new THREE.Float32BufferAttribute(roofPos, 3));
          rg.setAttribute('normal', new THREE.Float32BufferAttribute(roofNorm, 3));
          rg.setAttribute('uv', new THREE.Float32BufferAttribute(roofUv, 2));
          roofBuckets.push(rg);
        }
        if (b.sp && b.sp > 5 && (!b.n || !spiredNames.has(b.n))) {
          if (b.n) spiredNames.add(b.n);
          const spireGeo = new THREE.CylinderGeometry(0.4, 3.6, b.sp, 6);
          spireGeo.translate(wcx, bodyH + b.sp / 2, wcz);
          roofBuckets.push(spireGeo);
        }

        let maxR = 12;
        for (const [x, z] of b.p) {
          const r = Math.hypot(x - b.cx, z - b.cz);
          if (r > maxR) maxR = r;
        }
        collidableBoxes.push({ cx: wcx, cz: wcz, h: b.h, r: Math.min(maxR * 0.78, 45) });

        if (b.n && !b.n.includes('undefined') && b.h >= 30) {
          const key = `${region.id}:${b.n}`;
          const prev = bestByName.get(key);
          if (!prev || b.h > prev.h) {
            bestByName.set(key, { name: b.n, cx: wcx, cz: wcz, h: b.h, region: region.name });
          }
        }
      }
    }

    const mergedLakes = mergeBufferGeoms(lakeBuckets);
    if (mergedLakes) {
      const lakeMesh = new THREE.Mesh(
        mergedLakes,
        new THREE.MeshStandardMaterial({ color: 0x1d6896, roughness: 0.16, metalness: 0.25 })
      );
      lakeMesh.receiveShadow = true;
      scene.add(lakeMesh);
    }
    const mergedRoads = mergeBufferGeoms(roadBuckets);
    if (mergedRoads) {
      const rc = document.createElement('canvas');
      rc.width = 128; rc.height = 128;
      const rctx = rc.getContext('2d');
      rctx.fillStyle = '#2b323d';
      rctx.fillRect(0, 0, 128, 128);
      rctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
      rctx.fillRect(4, 0, 3, 128);
      rctx.fillRect(121, 0, 3, 128);
      rctx.fillStyle = '#facc15';
      rctx.fillRect(62, 10, 4, 46);
      rctx.fillRect(62, 74, 4, 46);
      const rtex = new THREE.CanvasTexture(rc);
      rtex.wrapS = THREE.ClampToEdgeWrapping;
      rtex.wrapT = THREE.RepeatWrapping;
      rtex.encoding = THREE.sRGBEncoding;
      const roadMesh = new THREE.Mesh(
        mergedRoads,
        new THREE.MeshStandardMaterial({ map: rtex, roughness: 0.9 })
      );
      roadMesh.receiveShadow = true;
      scene.add(roadMesh);
    }

    for (const [style, list] of Object.entries(wallBuckets)) {
      const merged = mergeBufferGeoms(list);
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, STYLE_MATS[style]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
    }
    const mergedRoofs = mergeBufferGeoms(roofBuckets);
    if (mergedRoofs) {
      const roofMesh = new THREE.Mesh(mergedRoofs, roofMaterial);
      roofMesh.castShadow = true;
      roofMesh.receiveShadow = true;
      scene.add(roofMesh);
    }
    namedLandmarks = Array.from(bestByName.values());
  }

  // --- AIRCRAFT RIG, LANDING HEADLIGHT BEAM & CONTRAILS ---
  const aircraftRoot = new THREE.Group();
  scene.add(aircraftRoot);

  // Subtle forward runway/taxiway landing light beam for Night & Storm visibility
  const landingLightGroup = new THREE.Group();
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfef3c7, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const beamCone = new THREE.Mesh(new THREE.ConeGeometry(4.2, 28, 16, 1, true), beamMat);
  beamCone.rotation.x = Math.PI / 2;
  beamCone.position.set(0, -1.1, -15.5);
  const headOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xfef9c3 })
  );
  headOrb.position.set(0, -0.35, -1.6);
  landingLightGroup.add(beamCone, headOrb);
  landingLightGroup.visible = false;
  aircraftRoot.add(landingLightGroup);

  // --- WEATHER PARTICLES (3D RAIN STREAKS & LOCALIZED SNOWFLAKES) ---
  function createSnowflakeSprite() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1.0)');
    grad.addColorStop(0.45, 'rgba(224,242,254,0.82)');
    grad.addColorStop(1, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const RAIN_COUNT = 540;
  const RAIN_W = 140;
  const RAIN_H = 80;
  const rainOffsets = new Float32Array(RAIN_COUNT * 3);
  const rainPos = new Float32Array(RAIN_COUNT * 2 * 3);
  for (let i = 0; i < RAIN_COUNT; i++) {
    rainOffsets[i * 3] = (Math.random() - 0.5) * RAIN_W;
    rainOffsets[i * 3 + 1] = (Math.random() - 0.5) * RAIN_H;
    rainOffsets[i * 3 + 2] = (Math.random() - 0.5) * RAIN_W;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.0, depthWrite: false });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  rainLines.visible = false;
  scene.add(rainLines);

  const SNOW_COUNT = 720;
  const SNOW_W = 160;
  const SNOW_H = 90;
  const snowOffsets = new Float32Array(SNOW_COUNT * 3);
  const snowPos = new Float32Array(SNOW_COUNT * 3);
  for (let i = 0; i < SNOW_COUNT; i++) {
    snowOffsets[i * 3] = (Math.random() - 0.5) * SNOW_W;
    snowOffsets[i * 3 + 1] = (Math.random() - 0.5) * SNOW_H;
    snowOffsets[i * 3 + 2] = (Math.random() - 0.5) * SNOW_W;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    map: createSnowflakeSprite(),
    color: 0xffffff,
    size: 0.92,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.frustumCulled = false;
  snowPoints.visible = false;
  scene.add(snowPoints);

  let prevCamPos = new THREE.Vector3();
  let prevCamInit = false;
  let aircraftIndex = 0;
  let activeRig = null;
  let carIndex = 0;
  let activeCarRig = null;
  let carSteerRad = 0;

  function selectAircraft(idx) {
    flight.vehicleMode = 'plane';
    aircraftIndex = (idx + window.PTFSAircraft.CATALOG.length) % window.PTFSAircraft.CATALOG.length;
    if (gta) {
      gta.foot.active = false;
      gta.setVisible(false);
    }
    if (gtaFootBar) gtaFootBar.hidden = true;
    if (btnFootMode) btnFootMode.textContent = 'Step Out [F]';
    if (activeCarRig) {
      aircraftRoot.remove(activeCarRig.group);
      activeCarRig = null;
    }
    if (activeRig) aircraftRoot.remove(activeRig.group);
    activeRig = window.PTFSAircraft.createAircraftRig(window.PTFSAircraft.CATALOG[aircraftIndex].id);
    if (activeRig.canopyMesh) activeRig.canopyMesh.visible = VIEWS[viewIndex] !== 'COCKPIT';
    aircraftRoot.add(activeRig.group);
    const scZ = activeRig.group.scale.z || 1.5;
    landingLightGroup.position.set(0, 0, activeRig.meta.cockpitEye[2] * scZ - 1.2);
    hudAircraft.textContent = activeRig.meta.name;
    if (btnCarMode) btnCarMode.textContent = 'Drive Car [K]';

    if (!flight.onGround) {
      flight.targetThrottlePct = 68;
      flight.speedKt = Math.max(flight.speedKt, activeRig.meta.cruiseKt);
    } else {
      const surf = findGroundSurface(flight.pos.x, flight.pos.z);
      const yBase = surf ? surf.yElev : 2.5;
      flight.pos.y = yBase + (activeRig.meta.gearOffset || 2.3);
    }
    showToast(`AIRCRAFT: ${activeRig.meta.name.toUpperCase()} (${activeRig.meta.badge})`);
  }

  function spawnCar(idx = carIndex, opts = {}) {
    if (!window.PTFSVehicles) return;
    const cat = window.PTFSVehicles.CAR_CATALOG;
    carIndex = (idx + cat.length) % cat.length;
    flight.vehicleMode = 'car';
    if (activeRig) {
      aircraftRoot.remove(activeRig.group);
    }
    if (activeCarRig) {
      aircraftRoot.remove(activeCarRig.group);
    }
    activeCarRig = window.PTFSVehicles.createVehicleRig(cat[carIndex].id);
    aircraftRoot.add(activeCarRig.group);
    landingLightGroup.position.set(0, 0.85, -2.5);

    if (opts.preset) {
      flight.pos.set(opts.preset.x, opts.preset.yElev ?? 0.28, opts.preset.z);
      flight.heading = ((opts.preset.hdgDeg || 0) * Math.PI) / 180;
    } else {
      const surf = findGroundSurface(flight.pos.x, flight.pos.z);
      flight.pos.y = surf ? surf.yElev : 0.28;
    }
    flight.pitch = 0;
    flight.gamma = 0;
    flight.roll = 0;
    flight.speedKt = 0;
    flight.targetThrottlePct = 0;
    flight.spoolPct = 0;
    flight.pushback = false;
    flight.onGround = true;
    flight.verticalSpeedMps = 0;
    carSteerRad = 0;

    hudAircraft.textContent = `${activeCarRig.meta.name} · CAR`;
    if (btnCarMode) btnCarMode.textContent = 'Respawn Car [K]';
    if (gta) {
      gta.foot.active = false;
      gta.setVisible(false);
      gta.clearParkedCar();
    }
    if (gtaFootBar) gtaFootBar.hidden = true;
    syncButtons();
    resetTrails(flight.pos);
    showToast(`RESPAWNED CAR: ${activeCarRig.meta.name.toUpperCase()} — [W/S] DRIVE · [A/D] STEER · [F] STEP OUT · [K] CAR · [X] FLY`);
  }

  // --- GTA 5 CHARACTER, AIRPORT CHECK-IN, BAG & GENDER AVATAR CONTROLLER ---
  let activeCheckinStation = null;
  let parkedPlaneState = null;

  const gta = window.PTFSPlayerGTA
    ? window.PTFSPlayerGTA.createSystem(scene, {
        summonCar() {
          if (flight.vehicleMode === 'foot') {
            spawnCar(carIndex, {
              preset: {
                x: gta.foot.pos.x + 3.5,
                yElev: findGroundSurface(gta.foot.pos.x + 3.5, gta.foot.pos.z)?.yElev ?? 0.28,
                z: gta.foot.pos.z,
                hdgDeg: (gta.foot.heading * 180) / Math.PI,
              },
            });
            inventoryModal.hidden = true;
          } else {
            spawnCar(carIndex, { dropHere: true });
          }
        },
      })
    : null;

  function enterFootMode(opts = {}) {
    if (!gta) return;
    if (flight.vehicleMode === 'plane' && !flight.onGround && !opts.preset) {
      showToast('LAND & SLOW BELOW 20 KT TO STEP OUT [F]');
      return;
    }
    if (flight.vehicleMode === 'car' && activeCarRig && !opts.preset) {
      gta.setParkedCar(activeCarRig.meta.id, flight.pos.x, flight.pos.y, flight.pos.z, flight.heading);
      aircraftRoot.remove(activeCarRig.group);
      activeCarRig = null;
    } else if (flight.vehicleMode === 'plane' && activeRig && flight.onGround && !opts.preset) {
      parkedPlaneState = {
        idx: aircraftIndex,
        x: flight.pos.x,
        y: flight.pos.y,
        z: flight.pos.z,
        heading: flight.heading,
      };
    }

    if (opts.preset) {
      const yG = findGroundSurface(opts.preset.x, opts.preset.z)?.yElev ?? opts.preset.y ?? 0.25;
      gta.foot.pos.set(opts.preset.x, yG, opts.preset.z);
      gta.foot.heading = ((opts.preset.hdgDeg || 0) * Math.PI) / 180;
      gta.foot.camYaw = gta.foot.heading;
      if (opts.withParkedCar) {
        const cx = opts.preset.x + 5.5;
        const cz = opts.preset.z + 2.5;
        const cy = findGroundSurface(cx, cz)?.yElev ?? 0.28;
        gta.setParkedCar(window.PTFSVehicles.CAR_CATALOG[carIndex].id, cx, cy, cz, gta.foot.heading);
      }
    } else {
      const lx = flight.pos.x - Math.cos(flight.heading) * 3.8;
      const lz = flight.pos.z + Math.sin(flight.heading) * 3.8;
      const yG = findGroundSurface(lx, lz)?.yElev ?? Math.max(0.25, flight.pos.y - 1.5);
      gta.foot.pos.set(lx, yG, lz);
      gta.foot.camYaw = flight.heading;
      gta.foot.heading = flight.heading;
    }

    gta.foot.active = true;
    gta.foot.velY = 0;
    gta.foot.onGround = true;
    gta.foot.speed = 0;
    gta.setVisible(true);

    flight.vehicleMode = 'foot';
    flight.pos.copy(gta.foot.pos);
    flight.speedKt = 0;
    flight.targetThrottlePct = 0;
    flight.spoolPct = 0;
    flight.onGround = true;

    if (gtaFootBar) gtaFootBar.hidden = false;
    if (gtaFootLabel) gtaFootLabel.textContent = `${gta.profile.name.toUpperCase()} · ON FOOT`;
    if (btnFootMode) btnFootMode.textContent = 'Enter Vehicle [F]';
    hudAircraft.textContent = `${gta.profile.name} · ON FOOT`;
    syncButtons();
    showToast(`${gta.profile.name.toUpperCase()} ON FOOT — [WASD] WALK · [SHIFT] RUN · [SPACE] JUMP · [F] CAR/PLANE`);
  }

  function boardParkedPlaneOrDefault() {
    if (gta) {
      gta.foot.active = false;
      gta.setVisible(false);
    }
    if (gtaFootBar) gtaFootBar.hidden = true;
    if (btnFootMode) btnFootMode.textContent = 'Step Out [F]';
    if (parkedPlaneState) {
      selectAircraft(parkedPlaneState.idx);
      flight.pos.set(parkedPlaneState.x, parkedPlaneState.y, parkedPlaneState.z);
      flight.heading = parkedPlaneState.heading;
      parkedPlaneState = null;
    } else {
      const vohsGateIdx = SPAWN_PRESETS.findIndex((p) => p.name.includes('VOHS'));
      selectAircraft(aircraftIndex);
      spawnAtPreset(vohsGateIdx >= 0 ? vohsGateIdx : 0);
    }
  }

  function openCheckInModal(st) {
    if (!gta || !checkinModal) return;
    activeCheckinStation = st || window.PTFSPlayerGTA.CHECKIN_STATIONS[0];
    if (ciTitle) ciTitle.textContent = activeCheckinStation.name;
    if (ciSub) ciSub.textContent = activeCheckinStation.sub;
    const bp = gta.profile.boardingPass;
    if (bpCode) bpCode.textContent = bp ? `${bp.flightNo} · CONFIRMED` : 'CHECK IN BELOW';
    if (bpPax) bpPax.textContent = `${gta.profile.name} (${gta.profile.gender.toUpperCase()})`;
    if (bpRoute) bpRoute.textContent = bp ? bp.route : 'Ready for Bag Drop';
    if (bpSeat) bpSeat.textContent = bp ? `${bp.seat} · GATE ${bp.gate}` : `Gate ${activeCheckinStation.code}`;
    checkinModal.hidden = false;
  }

  function renderInventoryModal() {
    if (!gta || !invGrid) return;
    const coins = missionEngine?.getCareer()?.coins ?? 0;
    if (invCoins) invCoins.textContent = `🪙 ${coins}`;
    invGrid.innerHTML = '';

    for (const item of gta.ITEM_CATALOG) {
      const ownedQty = gta.profile.bag[item.id] || 0;
      const isEquipped = item.equipKey ? gta.profile.equipped[item.equipKey] : false;
      const card = document.createElement('div');
      card.className = 'inv-card';
      card.innerHTML = `
        <div>
          <div class="inv-head">
            <span class="inv-name">${item.icon} ${item.name}</span>
            <span class="inv-qty">${item.category === 'gear' && ownedQty > 0 ? (isEquipped ? 'EQUIPPED' : 'OWNED') : `x${ownedQty}`}</span>
          </div>
          <p class="inv-desc">${item.desc}</p>
        </div>
        <button class="action-btn">${
          ownedQty > 0 && item.equipKey ? (isEquipped ? 'Remove' : 'Equip on Avatar')
          : ownedQty > 0 && item.category === 'consumable' ? 'Consume Boost'
          : item.id === 'carkeys' ? 'Summon Car Here'
          : item.price > 0 ? `Buy · 🪙 ${item.price}`
          : 'Active Item'
        }</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        if (ownedQty <= 0 && item.price > 0) {
          const curCoins = missionEngine?.getCareer()?.coins ?? 0;
          if (curCoins < item.price) {
            showToast(`NEED ${item.price - curCoins} MORE COINS — COMPLETE MISSIONS OR CHECK IN!`);
            return;
          }
          missionEngine.awardCoins(-item.price);
          gta.addItem(item.id, 1);
          if (item.equipKey) {
            gta.useOrEquipItem(item.id);
          }
          window.PTFSSound?.playCoin();
          showToast(`BOUGHT ${item.icon} ${item.name.toUpperCase()}!`);
          renderInventoryModal();
          return;
        }
        const res = gta.useOrEquipItem(item.id);
        if (res?.msg) showToast(res.msg);
        renderInventoryModal();
      });
      invGrid.appendChild(card);
    }

    if (gta.profile.boardingPass) {
      const bp = gta.profile.boardingPass;
      const bpCard = document.createElement('div');
      bpCard.className = 'inv-card';
      bpCard.innerHTML = `
        <div>
          <div class="inv-head">
            <span class="inv-name">🎫 Boarding Pass ${bp.flightNo}</span>
            <span class="inv-qty">ACTIVE</span>
          </div>
          <p class="inv-desc">${bp.route}<br>Passenger: ${bp.passenger} · Seat ${bp.seat}</p>
        </div>
        <button class="action-btn">Fast-Board Flight ✈️</button>
      `;
      bpCard.querySelector('button').addEventListener('click', () => {
        inventoryModal.hidden = true;
        boardParkedPlaneOrDefault();
      });
      invGrid.prepend(bpCard);
    }
  }

  function handleContextAction() {
    if (!gta) return;
    if (flight.vehicleMode === 'foot') {
      const ctx = gta.getNearestContext(gta.foot.pos);
      if (ctx?.type === 'checkin') {
        openCheckInModal(ctx.station);
        return;
      }
      if (ctx?.type === 'chai') {
        gta.foot.stamina = 100;
        gta.foot.boostUntilSec = clock.elapsedTime + 20;
        window.PTFSSound?.playCoin();
        showToast(`🍵 IRANI CHAI AT ${ctx.stall.name.toUpperCase()} — FULL STAMINA BOOST!`);
        return;
      }
      if (ctx?.type === 'car') {
        spawnCar(carIndex, {
          preset: {
            x: ctx.carState.x,
            yElev: ctx.carState.y,
            z: ctx.carState.z,
            hdgDeg: (ctx.carState.heading * 180) / Math.PI,
          },
        });
        return;
      }
      if (parkedPlaneState && Math.hypot(gta.foot.pos.x - parkedPlaneState.x, gta.foot.pos.z - parkedPlaneState.z) < 22) {
        boardParkedPlaneOrDefault();
        return;
      }
      showToast('WALK NEAR A CHECK-IN DESK, CAR OR PLANE — OR PRESS [K] FOR CAR');
    } else if (flight.vehicleMode === 'car') {
      enterFootMode();
    } else {
      if (flight.onGround && Math.abs(flight.speedKt) < 25) enterFootMode();
      else showToast('LAND & SLOW BELOW 25 KT FIRST TO STEP OUT [F]');
    }
  }

  function syncAvatarModalUI() {
    if (!gta) return;
    const g = gta.profile.gender;
    pickMale?.classList.toggle('active', g === 'male');
    pickFemale?.classList.toggle('active', g === 'female');
    if (avatarNameInput) avatarNameInput.value = gta.profile.name;
    avatarOutfitPills?.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.outfit === gta.profile.outfit);
    });
  }

  if (gta && avatarModal) {
    pickMale?.addEventListener('click', () => {
      const nextName = (!avatarNameInput.value || avatarNameInput.value === 'Capt. Diya') ? 'Capt. Aryan' : avatarNameInput.value;
      gta.setProfileDetails({ gender: 'male', name: nextName });
      syncAvatarModalUI();
    });
    pickFemale?.addEventListener('click', () => {
      const nextName = (!avatarNameInput.value || avatarNameInput.value === 'Capt. Aryan') ? 'Capt. Diya' : avatarNameInput.value;
      gta.setProfileDetails({ gender: 'female', name: nextName });
      syncAvatarModalUI();
    });
    avatarOutfitPills?.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        gta.setProfileDetails({ outfit: btn.dataset.outfit });
        syncAvatarModalUI();
      });
    });
    const commitAvatarForm = () => {
      const nm = avatarNameInput?.value.trim() || (gta.profile.gender === 'female' ? 'Capt. Diya' : 'Capt. Aryan');
      gta.setProfileDetails({ chosen: true, name: nm });
      window.PTFSSound?.unlock();
      if (gtaFootLabel) gtaFootLabel.textContent = `${nm.toUpperCase()} · ON FOOT`;
    };
    btnCloseAvatar?.addEventListener('click', () => { commitAvatarForm(); avatarModal.hidden = true; });
    btnStartFootSurya?.addEventListener('click', () => {
      commitAvatarForm();
      avatarModal.hidden = true;
      enterFootMode({ preset: { x: -26000 + 2850, y: 0.25, z: 2000 - 1350 + 130, hdgDeg: 0 }, withParkedCar: true });
    });
    btnStartFootRgia?.addEventListener('click', () => {
      commitAvatarForm();
      avatarModal.hidden = true;
      enterFootMode({ preset: { x: -26000 - 6124, y: 2.5, z: 2000 + 6514, hdgDeg: 180 }, withParkedCar: false });
    });
    btnStartFlyNow?.addEventListener('click', () => {
      commitAvatarForm();
      avatarModal.hidden = true;
      showToast(`WELCOME BACK, ${gta.profile.name.toUpperCase()}!`);
    });
  }

  btnFootMode?.addEventListener('click', handleContextAction);
  gtaPrompt?.addEventListener('click', handleContextAction);
  btnInventory?.addEventListener('click', () => {
    if (!inventoryModal) return;
    inventoryModal.hidden = !inventoryModal.hidden;
    if (!inventoryModal.hidden) renderInventoryModal();
  });
  btnCloseInv?.addEventListener('click', () => { inventoryModal.hidden = true; });
  btnOpenAvatarEdit?.addEventListener('click', () => {
    inventoryModal.hidden = true;
    syncAvatarModalUI();
    avatarModal.hidden = false;
  });
  btnCloseCheckin?.addEventListener('click', () => { checkinModal.hidden = true; });
  btnIssuePass?.addEventListener('click', () => {
    if (!gta) return;
    const bp = gta.issueBoardingPass(ciRoute.value, ciSeat.value, activeCheckinStation?.code || 'VOHS', activeCheckinStation?.name || 'RGIA');
    missionEngine?.awardCoins(50, 'Airport Check-In');
    window.PTFSSound?.playMissionComplete();
    if (bpCode) bpCode.textContent = `${bp.flightNo} · ISSUED`;
    if (bpPax) bpPax.textContent = `${bp.passenger} (${bp.gender})`;
    if (bpRoute) bpRoute.textContent = bp.route;
    if (bpSeat) bpSeat.textContent = `${bp.seat} · GATE D1`;
  });
  btnWalkToGate?.addEventListener('click', () => {
    checkinModal.hidden = true;
    const gp = activeCheckinStation?.gatePos || { x: -26000 - 6214, y: 2.5, z: 2000 + 6685, hdgDeg: 180 };
    enterFootMode({ preset: gp, withParkedCar: false });
    parkedPlaneState = { idx: aircraftIndex, x: gp.x + 12, y: 2.5 + (activeRig?.meta.gearOffset || 2.3), z: gp.z, heading: Math.PI };
    aircraftRoot.position.set(parkedPlaneState.x, parkedPlaneState.y, parkedPlaneState.z);
    aircraftRoot.rotation.set(0, -Math.PI, 0);
  });
  btnBoardFlight?.addEventListener('click', () => {
    checkinModal.hidden = true;
    boardParkedPlaneOrDefault();
  });

  const TRAIL_LEN = 80;
  function createTrail() {
    const pts = new Array(TRAIL_LEN).fill(0).map(() => new THREE.Vector3());
    const geom = new THREE.BufferGeometry();
    const arr = new Float32Array(TRAIL_LEN * 3);
    geom.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const mat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.42 });
    const line = new THREE.Line(geom, mat);
    line.frustumCulled = false;
    scene.add(line);
    return { pts, geom, arr, line };
  }
  const leftTrail = createTrail();
  const rightTrail = createTrail();

  function updateTrail(trail, worldPos) {
    trail.pts.pop();
    trail.pts.unshift(worldPos.clone());
    for (let i = 0; i < TRAIL_LEN; i++) {
      const p = trail.pts[i];
      trail.arr[i * 3] = p.x;
      trail.arr[i * 3 + 1] = p.y;
      trail.arr[i * 3 + 2] = p.z;
    }
    trail.geom.attributes.position.needsUpdate = true;
  }
  function resetTrails(pos) {
    for (const tr of [leftTrail, rightTrail]) {
      for (let i = 0; i < TRAIL_LEN; i++) tr.pts[i].copy(pos);
      updateTrail(tr, pos);
    }
  }

  // --- FLIGHT PHYSICS & PTFS STATE ---
  const VIEWS = ['PLANE', 'COCKPIT', 'CHASE', 'ORBIT'];
  const FLAP_STEPS = [
    { label: 'UP', drag: 1.0, liftBonus: 1.0 },
    { label: 'TO (15°)', drag: 0.92, liftBonus: 0.9 },
    { label: 'LDG (30°)', drag: 0.84, liftBonus: 0.8 },
  ];
  let viewIndex = 0;
  let radarRangeMeters = 3600;

  const flight = {
    pos: new THREE.Vector3(-40, 210, 560),
    heading: 0.16,
    pitch: 0,
    gamma: 0,
    roll: 0,
    speedKt: 0,
    targetThrottlePct: 0, // -30 (REV) to +100 (MAX)
    spoolPct: 0,
    vehicleMode: 'plane', // 'plane' | 'car'
    gearDown: true,
    flapStep: 0,
    pushback: false,
    onGround: true,
    verticalSpeedMps: 0,
  };

  let toastTimer = null;
  function showToast(msg) {
    hudToast.textContent = msg;
    hudToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      hudToast.hidden = true;
    }, 3200);
  }

  const SPAWN_PRESETS = [
    ...worldState.gates.map((g) => ({
      tag: `${g.airportCode} GATE`, isGate: true, isAir: false,
      name: g.name, desc: g.desc, x: g.x, yElev: g.yElev, z: g.z, hdgDeg: g.hdgDeg,
    })),
    ...worldState.runways.map((r) => ({
      tag: r.airportCode, isGate: false, isAir: false,
      name: r.label, desc: `Runway line-up · Length ${r.length} m · Hdg ${String(r.headingDeg).padStart(3, '0')}°`,
      x: r.spawnX, yElev: r.yElev, z: r.spawnZ, hdgDeg: r.headingDeg,
    })),
    {
      tag: 'AIRBORNE', isGate: false, isAir: true,
      name: 'New York City · FiDi Approach', desc: 'Airborne over Battery Park facing One WTC & Wall Street',
      x: -40, yElev: 210, z: 560, hdgDeg: 10,
    },
    {
      tag: 'SNOW ZONE', isGate: false, isAir: true,
      name: 'New York · North Winter Snow Zone', desc: 'Airborne inside the localized North NYC snowfall cell',
      x: -880, yElev: 175, z: -860, hdgDeg: 180,
    },
    {
      tag: 'AIRBORNE', isGate: false, isAir: true,
      name: 'Dubai · Burj Khalifa & Palm', desc: 'Airborne over Palm Jumeirah facing 828m Burj Khalifa',
      x: 4700, yElev: 310, z: -720, hdgDeg: 96,
    },
    {
      tag: 'AIRBORNE', isGate: false, isAir: true,
      name: 'India · Marine Drive & Taj Mahal', desc: 'Airborne off Mumbai coastline with Taj Mahal & Sea Link',
      x: -7150, yElev: 240, z: -550, hdgDeg: 78,
    },
    {
      tag: 'HYDERABAD', isGate: false, isAir: true,
      name: 'Hyderabad · RGIA, RCI, DRDO & DPS Nadergul', desc: 'Airborne over 1:1 RGIA Shamshabad facing RCI Township, DPS Nadergul & DRDO',
      x: -26000 - 7800, yElev: 185, z: 2000 + 7120, hdgDeg: 89,
    },
    {
      tag: 'HYDERABAD', isGate: false, isAir: true,
      name: 'Hyderabad · DPS Nadergul & Libra Ave Corridor', desc: 'Low pass directly over DPS Nadergul, Libra Avenue, Surya Township & RCI',
      x: -26000 + 7800, yElev: 120, z: 2000 + 2650, hdgDeg: 278,
    },
    {
      tag: 'HYDERABAD', isGate: false, isAir: true,
      name: 'Hyderabad · Charminar & Hussain Sagar', desc: 'Airborne between Hussain Sagar Buddha Statue, Durgam Bridge & Charminar',
      x: -26000 - 1150, yElev: 195, z: 2000 - 15100, hdgDeg: 178,
    },
  ];

  let activeSpawnIndex = 0;
  let activeHangarCat = 'ALL';

  function spawnAtPreset(idx) {
    activeSpawnIndex = idx;
    if (flight.vehicleMode !== 'plane') selectAircraft(aircraftIndex);
    const sp = SPAWN_PRESETS[idx] || SPAWN_PRESETS[0];
    const gOff = activeRig ? (activeRig.meta.gearOffset || 2.3) : 2.3;
    flight.pos.set(sp.x, sp.isAir ? sp.yElev : sp.yElev + gOff, sp.z);
    flight.heading = (sp.hdgDeg * Math.PI) / 180;
    flight.pitch = 0;
    flight.gamma = 0;
    flight.roll = 0;
    flight.pushback = false;
    flight.verticalSpeedMps = 0;
    input.kbdPitchDeg = 0;
    input.kbdRollDeg = 0;

    if (sp.isAir) {
      flight.onGround = false;
      flight.gearDown = false;
      flight.flapStep = 0;
      flight.targetThrottlePct = 68;
      flight.spoolPct = 68;
      flight.speedKt = activeRig ? activeRig.meta.cruiseKt : 225;
    } else {
      flight.onGround = true;
      flight.gearDown = true;
      flight.flapStep = sp.isGate ? 0 : 1;
      flight.speedKt = 0;
      flight.targetThrottlePct = 0;
      flight.spoolPct = 0;
    }
    syncButtons();
    resetTrails(flight.pos);
    showToast(
      sp.isAir
        ? `AIRBORNE: ${sp.name}`
        : sp.isGate
        ? `AT GATE: ${sp.name} — [P] PUSHBACK OR [W] THROTTLE UP`
        : `ON RUNWAY: ${sp.name} — HOLD [W] TO TAKEOFF`
    );
  }

  function cycleNextUnlockedAircraft() {
    const cat = window.PTFSAircraft.CATALOG;
    for (let step = 1; step <= cat.length; step++) {
      const idx = (aircraftIndex + step) % cat.length;
      if (!missionEngine || missionEngine.isPlaneUnlocked(cat[idx])) {
        selectAircraft(idx);
        return;
      }
    }
    selectAircraft(aircraftIndex + 1);
  }

  function refreshCareerUI() {
    if (!missionEngine) return;
    const c = missionEngine.getCareer();
    if (hudCoins) hudCoins.textContent = `🪙 ${c.coins}`;
    if (hangarCoins) hangarCoins.textContent = `🪙 ${c.coins}`;
    if (careerCoins) careerCoins.textContent = `🪙 ${c.coins} Coins`;
    if (careerStars) careerStars.textContent = `★ ${c.stars} Stars`;
    if (careerRank) careerRank.textContent = `Rank: ${missionEngine.getRank()}`;
    if (btnSandboxUnlock) {
      btnSandboxUnlock.textContent = `Sandbox All: ${c.sandboxAll ? 'ON' : 'OFF'}`;
      btnSandboxUnlock.classList.toggle('active', c.sandboxAll);
    }
  }

  function spawnForMission(m) {
    if (m.weatherMode) {
      const wIdx = WEATHER_MODES.indexOf(m.weatherMode);
      if (wIdx >= 0) weatherModeIdx = wIdx;
    }
    const gOff = activeRig ? (activeRig.meta.gearOffset || 2.3) : 2.3;
    if (m.spawn.airportCode) {
      const rwy = worldState.runways.find((r) => r.airportCode === m.spawn.airportCode);
      if (rwy) {
        flight.pos.set(rwy.spawnX, rwy.yElev + gOff, rwy.spawnZ);
        flight.heading = (rwy.headingDeg * Math.PI) / 180;
        flight.pitch = 0; flight.gamma = 0; flight.roll = 0;
        flight.onGround = true; flight.gearDown = true; flight.flapStep = 1;
        flight.speedKt = 0; flight.targetThrottlePct = 0; flight.spoolPct = 0;
        flight.pushback = false;
      }
    } else {
      flight.pos.set(m.spawn.x, m.spawn.y, m.spawn.z);
      flight.heading = ((m.spawn.hdgDeg || 0) * Math.PI) / 180;
      flight.pitch = 0; flight.gamma = 0; flight.roll = 0;
      flight.onGround = false; flight.gearDown = false; flight.flapStep = 0;
      flight.targetThrottlePct = 68; flight.spoolPct = 68;
      flight.speedKt = m.spawn.speedKt || (activeRig ? activeRig.meta.cruiseKt : 210);
      flight.pushback = false;
    }
    syncButtons();
    resetTrails(flight.pos);
    showToast(`MISSION STARTED: ${m.title.toUpperCase()}`);
  }

  if (window.PTFSMissions) {
    missionEngine = window.PTFSMissions.createEngine(scene, {
      onCareerChange: () => {
        refreshCareerUI();
        if (!spawnModal.hidden) renderSpawnModal();
        if (missionsModal && !missionsModal.hidden) renderMissionsModal();
      },
      onMissionStart: (m) => {
        spawnForMission(m);
        if (missionsModal) missionsModal.hidden = true;
      },
      onMissionUpdate: (info) => {
        if (!missionHud) return;
        if (!info) {
          missionHud.hidden = true;
          return;
        }
        missionHud.hidden = false;
        mhStep.textContent = `${info.step.type === 'land' ? 'LAND' : 'RING'} ${info.stepIndex + 1}/${info.totalSteps}`;
        mhTitle.textContent = info.step.name;
        mhMeta.textContent = `${info.distM} m · ${info.elapsedSec}s`;
      },
      onToast: (msg) => showToast(msg),
    });
  }

  function renderMissionsModal() {
    if (!missionGrid || !missionEngine) return;
    refreshCareerUI();
    const career = missionEngine.getCareer();
    missionGrid.innerHTML = '';
    for (const m of missionEngine.MISSIONS) {
      const done = career.completedMissions[m.id];
      const starsHtml = done
        ? `${'★'.repeat(done.stars)}${'☆'.repeat(3 - done.stars)} · Best ${done.bestTimeSec}s`
        : 'Not Completed';
      const card = document.createElement('div');
      card.className = 'mission-card';
      card.innerHTML = `
        <div>
          <div class="mc-top">
            <span class="mc-region">${m.region}</span>
            <span class="mc-reward">+${m.rewardCoins} 🪙</span>
          </div>
          <div class="mc-title">${m.title}</div>
          <div class="mc-desc">${m.desc}</div>
        </div>
        <div class="mc-foot">
          <span class="mc-stars">${starsHtml}</span>
          <button class="action-btn">START MISSION</button>
        </div>
      `;
      card.querySelector('button').onclick = () => missionEngine.startMission(m.id);
      missionGrid.appendChild(card);
    }
  }

  function renderSpawnModal() {
    refreshCareerUI();
    hangarStrip.innerHTML = '';

    if (activeHangarCat === 'CARS & GROUND' && window.PTFSVehicles) {
      window.PTFSVehicles.CAR_CATALOG.forEach((car, idx) => {
        const unlocked = !missionEngine || missionEngine.isPlaneUnlocked(car);
        const isCurrent = flight.vehicleMode === 'car' && idx === carIndex;
        const btn = document.createElement('button');
        btn.className = 'plane-chip' + (isCurrent ? ' active' : '') + (unlocked ? '' : ' locked');
        const statusText = isCurrent ? 'DRIVING' : unlocked ? (!car.price ? 'FREE' : 'OWNED') : `🔒 UNLOCK · ${car.price} 🪙`;
        btn.innerHTML = `<span class="cat">${car.badge}</span><span class="pname">${car.name}</span><span class="pstatus">${statusText}</span>`;
        btn.onclick = () => {
          if (!unlocked && missionEngine) {
            const res = missionEngine.unlockPlane(car);
            if (!res.ok) {
              showToast(`${res.reason} DRIVE / FLY RINGS TO EARN COINS`);
              return;
            }
            showToast(`UNLOCKED ${car.name.toUpperCase()}!`);
          }
          spawnCar(idx, { dropHere: true });
          renderSpawnModal();
        };
        hangarStrip.appendChild(btn);
      });

      spawnGrid.innerHTML = '';
      (worldState.carSpawns || []).forEach((cs) => {
        const card = document.createElement('button');
        card.className = 'spawn-card';
        card.innerHTML = `
          <span class="tag">${cs.tag}</span>
          <div class="name">${cs.name}</div>
          <div class="desc">${cs.desc}</div>
        `;
        card.onclick = () => {
          spawnCar(carIndex, { preset: cs });
          spawnModal.hidden = true;
        };
        spawnGrid.appendChild(card);
      });
      return;
    }

    window.PTFSAircraft.CATALOG.forEach((plane, idx) => {
      if (activeHangarCat !== 'ALL' && plane.category !== activeHangarCat) return;
      const unlocked = !missionEngine || missionEngine.isPlaneUnlocked(plane);
      const btn = document.createElement('button');
      btn.className = 'plane-chip' + (idx === aircraftIndex ? ' active' : '') + (unlocked ? '' : ' locked');
      const statusText = idx === aircraftIndex
        ? 'ACTIVE'
        : unlocked
        ? (!plane.price ? 'FREE' : 'OWNED')
        : `🔒 UNLOCK · ${plane.price} 🪙`;
      btn.innerHTML = `<span class="cat">${plane.badge}</span><span class="pname">${plane.name}</span><span class="pstatus">${statusText}</span>`;
      btn.onclick = () => {
        if (!unlocked && missionEngine) {
          const res = missionEngine.unlockPlane(plane);
          if (!res.ok) {
            showToast(`${res.reason} FLY MISSIONS [J] OR RINGS FOR COINS`);
            return;
          }
          showToast(`UNLOCKED ${plane.name.toUpperCase()}!`);
        }
        selectAircraft(idx);
        renderSpawnModal();
      };
      hangarStrip.appendChild(btn);
    });

    spawnGrid.innerHTML = '';
    SPAWN_PRESETS.forEach((sp, idx) => {
      const card = document.createElement('button');
      card.className = 'spawn-card';
      card.innerHTML = `
        <span class="tag ${sp.isAir ? 'air' : ''}">${sp.tag}</span>
        <div class="name">${sp.name}</div>
        <div class="desc">${sp.desc}</div>
      `;
      card.onclick = () => {
        spawnAtPreset(idx);
        spawnModal.hidden = true;
      };
      spawnGrid.appendChild(card);
    });
  }

  hangarTabs?.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      hangarTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeHangarCat = btn.dataset.cat || 'ALL';
      renderSpawnModal();
    });
  });

  // --- INPUT: PTFS KEYBOARD + MOUSE YOKE + SAMSUNG M36 ---
  const input = {
    phoneConnected: false,
    phoneTransport: 'wifi',
    phonePitchDeg: 0,
    phoneRollDeg: 0,
    phoneThrottlePct: 0,
    lastPhoneThrottlePct: null,
    phoneBrake: false,
    lastPhoneTime: 0,
    kbdEnabled: true,
    keys: new Set(),
    codes: new Set(),
    lastKbdTime: 0,
    kbdPitchDeg: 0,
    kbdRollDeg: 0,
    mouseYokeOn: false,
    mouseDrag: false,
    mouseNormX: 0,
    mouseNormY: 0,
    stickDrag: false,
    stickNormX: 0,
    stickNormY: 0,
    thrDragging: false,
    brakeHold: false,
  };

  let ws = null;
  function connectWS() {
    if (IS_STATIC_SITE) {
      if (btnZero) btnZero.hidden = true;
      if (btnConnect) btnConnect.textContent = 'Phone / GitHub';
      return;
    }
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${proto}//${location.host}/ws?role=sim`);
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === 'controller_status') {
          input.phoneConnected = Boolean(msg.connected);
          if (!input.phoneConnected) input.lastPhoneThrottlePct = null;
          if (msg.controllers && msg.controllers[0]) {
            input.phoneTransport = msg.controllers[0].transport || 'wifi';
          }
          updateSourceBadge();
        } else if (msg.type === 'imu') {
          input.phoneConnected = true;
          input.phoneTransport = msg.transport || 'wifi';
          input.phonePitchDeg = Number(msg.pitch) || 0;
          input.phoneRollDeg = Number(msg.roll) || 0;
          input.phoneBrake = Boolean(msg.brake);
          if (msg.throttlePct !== undefined) {
            const nextThr = Math.max(-30, Math.min(100, Number(msg.throttlePct) || 0));
            if (input.lastPhoneThrottlePct !== null && nextThr !== input.lastPhoneThrottlePct) {
              if (nextThr > 0) flight.pushback = false;
              flight.targetThrottlePct = flight.onGround ? nextThr : Math.max(0, nextThr);
              syncButtons();
            }
            input.lastPhoneThrottlePct = nextThr;
            input.phoneThrottlePct = nextThr;
          } else if (msg.throttle !== undefined) {
            input.phoneThrottlePct = (Number(msg.throttle) / 180) * 100;
            flight.targetThrottlePct = input.phoneThrottlePct;
          }
          input.lastPhoneTime = performance.now();
          updateSourceBadge();
        } else if (msg.type === 'cmd') {
          if (msg.action === 'view') cycleView();
          else if (msg.action === 'reset') spawnAtPreset(activeSpawnIndex);
          else if (msg.action === 'gear') toggleGear();
          else if (msg.action === 'flaps') stepFlaps(1);
          else if (msg.action === 'aircraft') selectAircraft(aircraftIndex + 1);
          else if (msg.action === 'pushback') {
            togglePushback();
            if (flight.pushback) {
              input.phoneThrottlePct = 0;
              input.lastPhoneThrottlePct = 0;
            }
          } else if (msg.action === 'time') cycleTimeMode();
          else if (msg.action === 'weather') cycleWeatherMode();
          else if (msg.action === 'throttle') {
            const nextThr = Math.max(-30, Math.min(100, Number(msg.value) || 0));
            input.phoneThrottlePct = nextThr;
            input.lastPhoneThrottlePct = nextThr;
            if (nextThr > 0) flight.pushback = false;
            flight.targetThrottlePct = flight.onGround ? nextThr : Math.max(0, nextThr);
            syncButtons();
          }
        }
      } catch {
        // ignore
      }
    };
    ws.onclose = () => setTimeout(connectWS, 1500);
  }

  function sendCommandToPhone(action) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'cmd', action }));
    }
  }

  function isPhoneControlling() {
    const connectedRecent = input.phoneConnected && performance.now() - input.lastPhoneTime < 3000;
    if (!connectedRecent) return false;
    const kbdActiveRecent =
      input.codes.size > 0 ||
      input.mouseDrag ||
      input.mouseYokeOn ||
      input.stickDrag ||
      (performance.now() - input.lastKbdTime < 2200);
    const phoneTilted = Math.abs(input.phonePitchDeg) > 3.5 || Math.abs(input.phoneRollDeg) > 3.5 || input.phoneBrake;
    if (kbdActiveRecent && !phoneTilted) return false;
    return true;
  }

  function updateSourceBadge() {
    if (isPhoneControlling()) {
      srcDot.className = 'status-dot phone';
      srcText.textContent = `M36 ${input.phoneTransport.toUpperCase()}`;
      if (btnZero && !IS_STATIC_SITE) btnZero.hidden = false;
    } else if (input.phoneConnected) {
      srcDot.className = 'status-dot phone';
      srcText.textContent = 'KB+M36';
      if (btnZero && !IS_STATIC_SITE) btnZero.hidden = false;
    } else {
      srcDot.className = 'status-dot';
      srcText.textContent = input.mouseYokeOn ? 'YOKE' : 'KB';
      if (btnZero) btnZero.hidden = true;
    }
  }

  // --- TIME OF DAY & LOCALIZED WEATHER STATE ---
  const TIME_MODES = ['DAY', 'SUNSET', 'NIGHT', 'AUTO'];
  const TIME_LABELS = { DAY: 'Day', SUNSET: 'Sunset', NIGHT: 'Night', AUTO: 'Auto Sky' };
  let timeModeIdx = 0;
  let autoCyclePhase = 0.25; // 0.0=Midnight, 0.25=Noon, 0.50=Sunset, 0.75=Midnight

  const WEATHER_MODES = ['ZONES', 'RAIN', 'SNOW', 'CLEAR'];
  const WEATHER_LABELS = { ZONES: 'Wx: Zones', RAIN: 'Wx: Rain', SNOW: 'Wx: Snow Areas', CLEAR: 'Wx: Clear' };
  let weatherModeIdx = 0;

  let currentRainIntensity = 0;
  let currentSnowIntensity = 0;
  let currentNightFactor = 0;

  function cycleTimeMode() {
    timeModeIdx = (timeModeIdx + 1) % TIME_MODES.length;
    const m = TIME_MODES[timeModeIdx];
    syncButtons();
    showToast(`TIME OF DAY: ${TIME_LABELS[m].toUpperCase()}`);
  }

  function cycleWeatherMode() {
    weatherModeIdx = (weatherModeIdx + 1) % WEATHER_MODES.length;
    const m = WEATHER_MODES[weatherModeIdx];
    syncButtons();
    const desc = m === 'ZONES'
      ? 'LOCALIZED SNOW & RAIN ZONES ACTIVE'
      : m === 'SNOW'
      ? 'WINTER SNOW IN NORTHERN / TAJ ZONES ONLY'
      : m === 'RAIN'
      ? 'RAINSTORM ACTIVE'
      : 'CLEAR SKIES EVERYWHERE';
    showToast(`${WEATHER_LABELS[m].toUpperCase()} — ${desc}`);
  }

  function evaluateLocalWeather(px, py, pz) {
    const mode = WEATHER_MODES[weatherModeIdx];
    if (mode === 'CLEAR') return { rain: 0, snow: 0, label: 'CLEAR' };

    const useExpanded = mode === 'SNOW';
    let snow = 0;
    for (const sz of worldState.snowZones || []) {
      const rad = useExpanded ? sz.expandedRadius : sz.radius;
      const dist = Math.hypot(px - sz.cx, pz - sz.cz);
      if (dist < rad) {
        const edge = Math.min(1, (rad - dist) / 160);
        if (edge > snow) snow = edge;
      }
    }
    if (useExpanded && py > 290 && px < 2900) {
      snow = Math.max(snow, Math.min(1, (py - 290) / 80));
    }

    if (mode === 'SNOW') {
      return { rain: 0, snow, label: snow > 0.15 ? 'SNOW (ZONE)' : 'CLEAR (DRY)' };
    }

    if (mode === 'RAIN') {
      if (snow > 0.25) return { rain: 0.35, snow: snow * 0.7, label: 'SLEET / SNOW' };
      return { rain: 0.95, snow: 0, label: 'RAIN' };
    }

    // Default ZONES mode: localized snow OR localized rain cells
    if (snow > 0.1) return { rain: 0, snow, label: 'SNOW (ZONE)' };

    let rain = 0;
    for (const rz of worldState.rainZones || []) {
      const dist = Math.hypot(px - rz.cx, pz - rz.cz);
      if (dist < rz.radius) {
        const edge = Math.min(1, (rz.radius - dist) / 160);
        if (edge > rain) rain = edge;
      }
    }
    if (rain > 0.1) return { rain, snow: 0, label: 'RAIN (CELL)' };
    return { rain: 0, snow: 0, label: 'CLEAR' };
  }

  function syncButtons() {
    btnGear.textContent = `GEAR: ${flight.gearDown ? 'DN' : 'UP'} [G]`;
    btnGear.classList.toggle('active', flight.gearDown);
    const flapShort = flight.flapStep === 0 ? 'UP' : flight.flapStep === 1 ? '15°' : '30°';
    btnFlaps.textContent = `FLAP: ${flapShort} [Y]`;
    btnFlaps.classList.toggle('active', flight.flapStep > 0);
    btnPushback.textContent = `PUSH${flight.pushback ? ':ON' : ''} [P]`;
    btnPushback.classList.toggle('warn', flight.pushback);
    btnMouseYoke.textContent = `YOKE${input.mouseYokeOn ? ':ON' : ''} [T]`;
    btnMouseYoke.classList.toggle('active', input.mouseYokeOn);
    mouseYokeOverlay.hidden = !(input.mouseYokeOn || input.mouseDrag);
    if (btnTime) {
      const tm = TIME_MODES[timeModeIdx];
      btnTime.textContent = `${TIME_LABELS[tm]} [O]`;
      btnTime.classList.toggle('active', tm !== 'DAY');
    }
    if (btnWeather) {
      const wm = WEATHER_MODES[weatherModeIdx];
      btnWeather.textContent = `${WEATHER_LABELS[wm]} [U]`;
      btnWeather.classList.toggle('active', wm !== 'CLEAR');
    }
  }

  function toggleGear() {
    flight.gearDown = !flight.gearDown;
    window.PTFSSound?.playGear();
    syncButtons();
  }

  function stepFlaps(delta) {
    flight.flapStep = Math.max(0, Math.min(FLAP_STEPS.length - 1, flight.flapStep + delta));
    window.PTFSSound?.playFlaps();
    syncButtons();
  }

  function togglePushback() {
    if (!flight.onGround || Math.abs(flight.speedKt) > 15) {
      showToast('PUSHBACK ONLY WORKS WHEN PARKED ON GROUND');
      return;
    }
    flight.pushback = !flight.pushback;
    if (flight.pushback) {
      flight.targetThrottlePct = 0;
      showToast('PUSHBACK ACTIVE — STEER WITH [A/D], [P] TO STOP');
    } else {
      flight.speedKt = 0;
      showToast('PUSHBACK COMPLETE — HOLD [W] TO TAXI');
    }
    syncButtons();
  }

  function cycleView() {
    viewIndex = (viewIndex + 1) % VIEWS.length;
    const v = VIEWS[viewIndex];
    hudViewReadout.textContent = `VIEW: ${v}`;
    btnView.textContent = `VIEW:${v.slice(0, 3)} [V]`;
    cockpitHudCanvas.hidden = v !== 'COCKPIT';
    if (activeRig && activeRig.canopyMesh) {
      activeRig.canopyMesh.visible = v !== 'COCKPIT';
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      btnFullscreen.textContent = 'Exit Fullscreen';
    } else {
      document.exitFullscreen?.().catch(() => {});
      btnFullscreen.textContent = 'Fullscreen [F]';
    }
  }

  // Blur buttons on click so Space/Enter never re-triggers them
  document.addEventListener('click', (e) => {
    window.PTFSSound?.unlock();
    const btn = e.target.closest('button');
    if (btn) btn.blur();
  });

  function hasKey(keyLower, code) {
    return input.keys.has(keyLower) || input.codes.has(code);
  }

  document.addEventListener('keydown', (e) => {
    window.PTFSSound?.unlock();
    if (document.activeElement && ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    const k = (e.key || '').toLowerCase();
    const code = e.code || '';
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'tab'].includes(k) ||
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'Tab'].includes(code)) {
      e.preventDefault();
    }
    input.keys.add(k);
    if (code) input.codes.add(code);
    input.lastKbdTime = performance.now();

    if (e.repeat) return;
    if (code === 'KeyV' || k === 'v') cycleView();
    else if (code === 'KeyR' || k === 'r') {
      if (flight.vehicleMode === 'car') spawnCar(carIndex, { dropHere: true });
      else if (flight.vehicleMode === 'foot') enterFootMode({ preset: { x: gta.foot.pos.x, y: 0.25, z: gta.foot.pos.z, hdgDeg: 0 } });
      else spawnAtPreset(activeSpawnIndex);
    } else if (code === 'KeyK' || k === 'k') {
      spawnCar(carIndex, { dropHere: true });
    }
    else if (code === 'KeyZ' || k === 'z') sendCommandToPhone('zero');
    else if (code === 'KeyF' || k === 'f') handleContextAction();
    else if ((code === 'KeyE' || k === 'e') && flight.vehicleMode === 'foot') handleContextAction();
    else if (code === 'Tab' || k === 'tab') {
      if (inventoryModal) {
        inventoryModal.hidden = !inventoryModal.hidden;
        if (!inventoryModal.hidden) renderInventoryModal();
      }
    }
    else if (code === 'KeyG' || k === 'g') toggleGear();
    else if (code === 'KeyY' || k === 'y') stepFlaps(1);
    else if (code === 'KeyH' || k === 'h') stepFlaps(-1);
    else if (code === 'KeyC' || k === 'c') stepFlaps(flight.flapStep >= 2 ? -2 : 1);
    else if (code === 'KeyP' || k === 'p') togglePushback();
    else if (code === 'KeyX' || k === 'x') cycleNextUnlockedAircraft();
    else if (code === 'KeyO' || k === 'o') cycleTimeMode();
    else if (code === 'KeyU' || k === 'u') cycleWeatherMode();
    else if (code === 'KeyJ' || k === 'j') {
      if (missionsModal) {
        missionsModal.hidden = !missionsModal.hidden;
        if (!missionsModal.hidden) renderMissionsModal();
      }
    }
    else if (code === 'KeyT' || k === 't') {
      input.mouseYokeOn = !input.mouseYokeOn;
      syncButtons();
    } else if (code === 'KeyN' || k === 'n') {
      const on = window.PTFSSound?.setEnabled(!window.PTFSSound.isEnabled());
      btnSound.textContent = `Sound: ${on ? 'ON' : 'OFF'} [N]`;
      btnSound.classList.toggle('muted', !on);
    } else if (code === 'KeyM' || k === 'm') {
      spawnModal.hidden = !spawnModal.hidden;
      if (!spawnModal.hidden) renderSpawnModal();
    } else if (k === '?' || code === 'Slash') {
      if (keysPopover) keysPopover.hidden = !keysPopover.hidden;
    } else if (code === 'Space' || k === ' ') {
      input.kbdPitchDeg = 0;
      input.kbdRollDeg = 0;
      input.mouseNormX = 0;
      input.mouseNormY = 0;
      input.stickNormX = 0;
      input.stickNormY = 0;
      updateStickVisual(0, 0);
    }
  }, { capture: true });

  document.addEventListener('keyup', (e) => {
    input.keys.delete((e.key || '').toLowerCase());
    if (e.code) input.codes.delete(e.code);
  }, { capture: true });

  window.addEventListener('blur', () => {
    input.keys.clear();
    input.codes.clear();
    input.mouseDrag = false;
  });

  // Mouse Yoke steering (with center deadzone when [T] is ON or while dragging on sky)
  function applyDeadzone(val, dz = 0.06) {
    if (Math.abs(val) <= dz) return 0;
    return (Math.sign(val) * (Math.abs(val) - dz)) / (1 - dz);
  }

  function updateMouseCoords(e) {
    const nx = ((e.clientX / window.innerWidth) - 0.5) * 2;
    const ny = ((e.clientY / window.innerHeight) - 0.5) * 2;
    input.mouseNormX = applyDeadzone(Math.max(-1, Math.min(1, nx)));
    input.mouseNormY = applyDeadzone(Math.max(-1, Math.min(1, ny)));
    yokeDot.style.left = `calc(50% + ${Math.max(-1, Math.min(1, nx)) * 52}px)`;
    yokeDot.style.top = `calc(50% + ${Math.max(-1, Math.min(1, ny)) * 52}px)`;
  }

  function updateStickVisual(nx, ny) {
    if (!stickPuck) return;
    const r = 36;
    stickPuck.style.left = `calc(50% + ${nx * r}px)`;
    stickPuck.style.top = `calc(50% + ${ny * r}px)`;
    if (stickReadout) {
      const pDeg = Math.round(ny * 36);
      const rDeg = Math.round(nx * 52);
      stickReadout.textContent = `P ${pDeg >= 0 ? '+' : ''}${pDeg}° · R ${rDeg >= 0 ? '+' : ''}${rDeg}°`;
    }
  }

  function handleStickPointer(e) {
    if (!stickZone) return;
    const rect = stickZone.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ry = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const mag = Math.hypot(rx, ry);
    const nx = mag > 1 ? rx / mag : rx;
    const ny = mag > 1 ? ry / mag : ry;
    input.stickNormX = applyDeadzone(nx, 0.05);
    input.stickNormY = applyDeadzone(ny, 0.05);
    updateStickVisual(nx, ny);
  }

  if (stickZone) {
    stickZone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      stickZone.setPointerCapture?.(e.pointerId);
      input.stickDrag = true;
      handleStickPointer(e);
    });
    stickZone.addEventListener('pointermove', (e) => {
      if (input.stickDrag) handleStickPointer(e);
    });
    const endStick = () => {
      if (!input.stickDrag) return;
      input.stickDrag = false;
      input.stickNormX = 0;
      input.stickNormY = 0;
      updateStickVisual(0, 0);
    };
    stickZone.addEventListener('pointerup', endStick);
    stickZone.addEventListener('pointercancel', endStick);
  }

  root.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, input, .modal-card, .flight-kit, .radar-panel, .stick-pad, .keys-popover')) return;
    input.mouseDrag = true;
    updateMouseCoords(e);
    syncButtons();
  });
  window.addEventListener('pointermove', (e) => {
    if (input.mouseDrag || (input.mouseYokeOn && !e.target.closest('button, input, .modal-card, .flight-kit, .radar-panel, .stick-pad, .keys-popover'))) {
      updateMouseCoords(e);
    }
  });
  window.addEventListener('pointerup', () => {
    if (input.mouseDrag) {
      input.mouseDrag = false;
      if (!input.mouseYokeOn) {
        input.mouseNormX = 0;
        input.mouseNormY = 0;
      }
      syncButtons();
    }
  });

  // Draggable Throttle Slider & Detents
  if (thrSlider) {
    thrSlider.addEventListener('pointerdown', () => { input.thrDragging = true; });
    thrSlider.addEventListener('pointerup', () => { input.thrDragging = false; });
    thrSlider.addEventListener('input', () => {
      let val = Number(thrSlider.value) || 0;
      if (!flight.onGround && val < 0) val = 0;
      if (val > 0) flight.pushback = false;
      flight.targetThrottlePct = val;
      syncButtons();
    });
  }

  btnThrRev.addEventListener('click', () => {
    if (flight.onGround) flight.targetThrottlePct = -30;
  });
  btnThrStop.addEventListener('click', () => { flight.targetThrottlePct = 0; });
  btnThrTaxi.addEventListener('click', () => { flight.pushback = false; flight.targetThrottlePct = 22; syncButtons(); });
  if (btnThrCruise) btnThrCruise.addEventListener('click', () => { flight.pushback = false; flight.targetThrottlePct = 70; syncButtons(); });
  btnThrMax.addEventListener('click', () => { flight.pushback = false; flight.targetThrottlePct = 100; syncButtons(); });

  if (btnStickPad && stickPad) {
    btnStickPad.addEventListener('click', () => {
      stickPad.hidden = !stickPad.hidden;
      btnStickPad.classList.toggle('active', !stickPad.hidden);
    });
  }
  if (btnKeysHelp && keysPopover) {
    btnKeysHelp.addEventListener('click', () => {
      keysPopover.hidden = !keysPopover.hidden;
      btnKeysHelp.classList.toggle('active', !keysPopover.hidden);
    });
  }
  if (btnCloseKeys && keysPopover) {
    btnCloseKeys.addEventListener('click', () => {
      keysPopover.hidden = true;
      btnKeysHelp?.classList.remove('active');
    });
  }
  if (btnStickLevel) {
    btnStickLevel.addEventListener('click', () => {
      input.kbdPitchDeg = 0;
      input.kbdRollDeg = 0;
      input.mouseNormX = 0;
      input.mouseNormY = 0;
      input.stickNormX = 0;
      input.stickNormY = 0;
      flight.pitch = 0;
      flight.roll = 0;
      updateStickVisual(0, 0);
      showToast('WINGS LEVELED');
    });
  }
  if (btnStickBrake) {
    btnStickBrake.addEventListener('pointerdown', () => { input.brakeHold = true; btnStickBrake.classList.add('warn'); });
    const clearStickBrk = () => { input.brakeHold = false; btnStickBrake.classList.remove('warn'); };
    btnStickBrake.addEventListener('pointerup', clearStickBrk);
    btnStickBrake.addEventListener('pointerleave', clearStickBrk);
    btnStickBrake.addEventListener('pointercancel', clearStickBrk);
  }

  btnGear.addEventListener('click', toggleGear);
  btnFlaps.addEventListener('click', () => stepFlaps(flight.flapStep >= 2 ? -2 : 1));
  btnPushback.addEventListener('click', togglePushback);
  btnBrake.addEventListener('pointerdown', () => { input.brakeHold = true; btnBrake.classList.add('warn'); });
  const clearBrake = () => { input.brakeHold = false; btnBrake.classList.remove('warn'); };
  btnBrake.addEventListener('pointerup', clearBrake);
  btnBrake.addEventListener('pointerleave', clearBrake);
  btnMouseYoke.addEventListener('click', () => { input.mouseYokeOn = !input.mouseYokeOn; syncButtons(); });
  btnView.addEventListener('click', cycleView);
  btnAircraft.addEventListener('click', cycleNextUnlockedAircraft);
  btnZero.addEventListener('click', () => sendCommandToPhone('zero'));
  btnReset.addEventListener('click', () => {
    if (flight.vehicleMode === 'car') spawnCar(carIndex, { dropHere: true });
    else spawnAtPreset(activeSpawnIndex);
  });
  btnCarMode?.addEventListener('click', () => spawnCar(carIndex, { dropHere: true }));
  btnFullscreen.addEventListener('click', toggleFullscreen);
  btnSound.addEventListener('click', () => {
    const on = window.PTFSSound?.setEnabled(!window.PTFSSound.isEnabled());
    btnSound.textContent = `Sound: ${on ? 'ON' : 'OFF'} [N]`;
    btnSound.classList.toggle('muted', !on);
  });
  if (btnTime) btnTime.addEventListener('click', cycleTimeMode);
  if (btnWeather) btnWeather.addEventListener('click', cycleWeatherMode);
  if (btnKitCollapse && flightKit) {
    btnKitCollapse.addEventListener('click', () => {
      const collapsed = flightKit.classList.toggle('collapsed');
      btnKitCollapse.textContent = collapsed ? '+' : '–';
    });
  }
  btnKbdDemo.addEventListener('click', () => {
    input.kbdEnabled = !input.kbdEnabled;
    btnKbdDemo.classList.toggle('active', input.kbdEnabled);
    btnKbdDemo.textContent = input.kbdEnabled ? 'Keys ON' : 'Keys OFF';
  });

  btnRadarZoomIn.addEventListener('click', () => { radarRangeMeters = Math.max(1200, radarRangeMeters * 0.72); });
  btnRadarZoomOut.addEventListener('click', () => { radarRangeMeters = Math.min(9500, radarRangeMeters * 1.38); });
  btnRadarExpand.addEventListener('click', () => radarPanel.classList.toggle('expanded'));

  btnSpawn.addEventListener('click', () => { spawnModal.hidden = false; renderSpawnModal(); });
  btnCloseSpawn.addEventListener('click', () => { spawnModal.hidden = true; });
  spawnModal.addEventListener('click', (e) => { if (e.target === spawnModal) spawnModal.hidden = true; });
  if (btnMissions && missionsModal) {
    btnMissions.addEventListener('click', () => { missionsModal.hidden = false; renderMissionsModal(); });
  }
  if (btnCloseMissions && missionsModal) {
    btnCloseMissions.addEventListener('click', () => { missionsModal.hidden = true; });
  }
  missionsModal?.addEventListener('click', (e) => { if (e.target === missionsModal) missionsModal.hidden = true; });
  btnMissionCancel?.addEventListener('click', () => missionEngine?.cancelMission());
  btnSandboxUnlock?.addEventListener('click', () => {
    const on = missionEngine?.toggleSandboxUnlockAll();
    showToast(on ? 'SANDBOX MODE ON — ALL 15 AIRCRAFT UNLOCKED!' : 'SANDBOX MODE OFF — EARN COINS TO UNLOCK');
  });

  async function refreshConnectionInfo() {
    if (IS_STATIC_SITE) {
      wifiUrlText.textContent = 'Static Website Mode — run local Node server (`npm start`) for M36 Wi-Fi gyro';
      if (wifiHttpUrlText) wifiHttpUrlText.textContent = location.href;
      if (simLanUrlText) simLanUrlText.textContent = location.href;
      if (simHostUrlText) simHostUrlText.textContent = location.origin;
      if (usbStatusText) usbStatusText.textContent = 'Static web build: use Keyboard, Mouse Yoke [T], or the Flight Stick Pad';
      return;
    }
    try {
      const res = await fetch('/api/status');
      const status = await res.json();
      wifiUrlText.textContent = status.wifiControllerUrl;
      if (wifiHttpUrlText) wifiHttpUrlText.textContent = status.wifiControllerHttpUrl || status.wifiControllerUrl;
      if (simLanUrlText) simLanUrlText.textContent = status.wifiSimulatorUrl || `http://${status.primaryIp}:${status.httpPort}`;
      if (simHostUrlText) simHostUrlText.textContent = status.localHostnameUrl || `http://${status.hostname}:${status.httpPort}`;
      usbUrlText.textContent = status.usbControllerUrl;
      if (typeof qrcode === 'function') {
        const qr = qrcode(0, 'M');
        qr.addData(status.wifiControllerUrl);
        qr.make();
        qrContainer.innerHTML = qr.createImgTag(4, 2);
        if (qrSimContainer && status.wifiSimulatorUrl) {
          const qr2 = qrcode(0, 'M');
          qr2.addData(status.wifiSimulatorUrl);
          qr2.make();
          qrSimContainer.innerHTML = qr2.createImgTag(4, 2);
        }
      }
      if (status.adb && status.adb.devices && status.adb.devices.length > 0) {
        const dev = status.adb.devices[0];
        usbStatusText.textContent = `Detected: ${dev.serial} (${dev.state})`;
      } else {
        usbStatusText.textContent = 'No phone plugged in yet via ADB USB';
      }
    } catch {
      wifiUrlText.textContent = 'Unable to query server status';
    }
  }
  btnConnect.addEventListener('click', () => { connectModal.hidden = false; refreshConnectionInfo(); });
  btnCloseModal.addEventListener('click', () => { connectModal.hidden = true; });
  connectModal.addEventListener('click', (e) => { if (e.target === connectModal) connectModal.hidden = true; });
  connectModal.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      connectModal.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      document.getElementById('panel-wifi').hidden = tab !== 'wifi';
      document.getElementById('panel-devices').hidden = tab !== 'devices';
      document.getElementById('panel-usb').hidden = tab !== 'usb';
    });
  });
  btnUsbSetup.addEventListener('click', async () => {
    usbStatusText.textContent = 'Running adb reverse…';
    try {
      const res = await fetch('/api/usb-setup', { method: 'POST' });
      const data = await res.json();
      usbStatusText.textContent = data.ok ? `Ready! Open ${data.url} on M36` : `ADB error: ${data.error}`;
    } catch (err) {
      usbStatusText.textContent = err.message;
    }
  });

  // --- AIRPORT GROUND & LANDMARKS ---
  function findActiveRunwayUnderPlane(x, z) {
    for (const r of worldState.runways) {
      const dx = x - r.cx;
      const dz = z - r.cz;
      const cosR = Math.cos(r.rad);
      const sinR = Math.sin(r.rad);
      const localRight = dx * cosR + dz * sinR;
      const localFwd = dx * sinR - dz * cosR;
      if (Math.abs(localRight) <= r.width / 2 + 18 && Math.abs(localFwd) <= r.length / 2 + 25) return r;
    }
    return null;
  }

  function findGroundSurface(x, z) {
    const rwy = findActiveRunwayUnderPlane(x, z);
    if (rwy) return { kind: 'runway', yElev: rwy.yElev, code: rwy.airportCode, runway: rwy };
    for (const d of worldState.airportDecks) {
      if (x >= d.minX && x <= d.maxX && z >= d.minZ && z <= d.maxZ) {
        return { kind: 'apron', yElev: d.yElev, code: d.code, runway: null };
      }
    }
    return null;
  }

  function detectCurrentRegion() {
    if (flight.pos.x > 2900) return worldState.REGIONS[1];
    if (flight.pos.x < -11800) return worldState.REGIONS[3];
    if (flight.pos.x < -3000) return worldState.REGIONS[2];
    return worldState.REGIONS[0];
  }

  function compassCardinal(deg) {
    const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return dirs[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
  }

  function findNearestLandmark() {
    if (namedLandmarks.length === 0) return null;
    const fx = Math.sin(flight.heading);
    const fz = -Math.cos(flight.heading);
    let best = null;
    let bestScore = Infinity;
    for (const lm of namedLandmarks) {
      const dx = lm.cx - flight.pos.x;
      const dz = lm.cz - flight.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 5200) continue;
      const dot = dist > 1 ? (dx * fx + dz * fz) / dist : 1;
      const score = dist * (dot > 0.2 ? 0.72 : 1.15) * (lm.h > 200 ? 0.72 : 1.0);
      if (score < bestScore) { bestScore = score; best = { ...lm, dist: Math.round(dist) }; }
    }
    return best;
  }

  // --- PTFS SLIDING COMPASS TAPE ---
  function drawCompass(hdgDeg) {
    const w = compassCanvas.width;
    const h = compassCanvas.height;
    cctx.clearRect(0, 0, w, h);

    const pxPerDeg = 4.2;
    const center = w / 2;
    const labels = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };

    cctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
    cctx.fillStyle = '#f8fafc';
    cctx.font = 'bold 11px sans-serif';
    cctx.textAlign = 'center';

    for (let off = -45; off <= 45; off += 5) {
      const deg = ((Math.round(hdgDeg / 5) * 5 + off) % 360 + 360) % 360;
      const diff = ((deg - hdgDeg + 540) % 360) - 180;
      const x = center + diff * pxPerDeg;
      const isMajor = deg % 15 === 0;
      cctx.lineWidth = isMajor ? 2 : 1;
      cctx.beginPath();
      cctx.moveTo(x, h - 2);
      cctx.lineTo(x, h - (isMajor ? 13 : 8));
      cctx.stroke();

      if (isMajor) {
        const txt = labels[deg] || String(deg).padStart(3, '0');
        cctx.fillStyle = labels[deg] ? '#fde047' : '#cbd5e1';
        cctx.fillText(txt, x, 16);
      }
    }

    // Center lubber triangle
    cctx.fillStyle = '#38bdf8';
    cctx.beginPath();
    cctx.moveTo(center, h - 14);
    cctx.lineTo(center - 5, h - 22);
    cctx.lineTo(center + 5, h - 22);
    cctx.closePath();
    cctx.fill();
  }

  // --- PTFS GROUND CHART & RADAR ---
  function drawRadar() {
    const w = radarCanvas.width;
    const h = radarCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const rMax = cx - 6;

    rctx.clearRect(0, 0, w, h);
    rctx.fillStyle = 'rgba(8, 17, 32, 0.94)';
    rctx.fillRect(0, 0, w, h);

    rctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    rctx.lineWidth = 1;
    for (const f of [0.33, 0.66, 1.0]) {
      rctx.beginPath();
      rctx.arc(cx, cy, rMax * f, 0, Math.PI * 2);
      rctx.stroke();
    }

    rctx.save();
    rctx.translate(cx, cy);
    rctx.rotate(-flight.heading);

    // Localized Rain Cells & Winter Snow Zones on PTFS Weather Radar
    const activeWxMode = WEATHER_MODES[weatherModeIdx];
    if (activeWxMode !== 'CLEAR') {
      if (activeWxMode === 'ZONES' || activeWxMode === 'RAIN') {
        for (const rz of worldState.rainZones || []) {
          const dx = ((rz.cx - flight.pos.x) / radarRangeMeters) * rMax;
          const dz = ((rz.cz - flight.pos.z) / radarRangeMeters) * rMax;
          const rr = (rz.radius / radarRangeMeters) * rMax;
          if (Math.hypot(dx, dz) - rr > rMax) continue;
          rctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
          rctx.strokeStyle = 'rgba(96, 165, 250, 0.55)';
          rctx.lineWidth = 1.2;
          rctx.beginPath();
          rctx.arc(dx, dz, rr, 0, Math.PI * 2);
          rctx.fill();
          rctx.stroke();
        }
      }
      const expandSnow = activeWxMode === 'SNOW';
      for (const sz of worldState.snowZones || []) {
        const dx = ((sz.cx - flight.pos.x) / radarRangeMeters) * rMax;
        const dz = ((sz.cz - flight.pos.z) / radarRangeMeters) * rMax;
        const sr = ((expandSnow ? sz.expandedRadius : sz.radius) / radarRangeMeters) * rMax;
        if (Math.hypot(dx, dz) - sr > rMax) continue;
        rctx.fillStyle = 'rgba(224, 242, 254, 0.16)';
        rctx.strokeStyle = 'rgba(186, 230, 253, 0.72)';
        rctx.lineWidth = 1.3;
        rctx.setLineDash([4, 3]);
        rctx.beginPath();
        rctx.arc(dx, dz, sr, 0, Math.PI * 2);
        rctx.fill();
        rctx.stroke();
        rctx.setLineDash([]);
      }
    }

    // Satellite Street Roadmap Overlay on Minimap GPS
    if (worldState.radarRoads) {
      rctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
      rctx.lineWidth = 1.1;
      rctx.beginPath();
      for (let i = 0; i < worldState.radarRoads.length; i++) {
        const rd = worldState.radarRoads[i];
        const x1 = ((rd.x1 - flight.pos.x) / radarRangeMeters) * rMax;
        const z1 = ((rd.z1 - flight.pos.z) / radarRangeMeters) * rMax;
        if (Math.abs(x1) > rMax + 25 || Math.abs(z1) > rMax + 25) continue;
        const x2 = ((rd.x2 - flight.pos.x) / radarRangeMeters) * rMax;
        const z2 = ((rd.z2 - flight.pos.z) / radarRangeMeters) * rMax;
        rctx.moveTo(x1, z1);
        rctx.lineTo(x2, z2);
      }
      rctx.stroke();
    }

    // Yellow taxiway lines on PTFS ground chart
    rctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
    rctx.lineWidth = 1.6;
    for (const tw of worldState.taxiways) {
      const dx = ((tw.cx - flight.pos.x) / radarRangeMeters) * rMax;
      const dz = ((tw.cz - flight.pos.z) / radarRangeMeters) * rMax;
      if (Math.hypot(dx, dz) > rMax + 30) continue;
      const rad = (tw.headingDeg * Math.PI) / 180;
      const halfL = Math.max(2, (tw.length / 2 / radarRangeMeters) * rMax);
      rctx.save();
      rctx.translate(dx, dz);
      rctx.rotate(rad);
      rctx.beginPath();
      rctx.moveTo(0, -halfL);
      rctx.lineTo(0, halfL);
      rctx.stroke();
      rctx.restore();
    }

    // White runways
    for (const rwy of worldState.runways) {
      const dx = ((rwy.cx - flight.pos.x) / radarRangeMeters) * rMax;
      const dz = ((rwy.cz - flight.pos.z) / radarRangeMeters) * rMax;
      if (Math.hypot(dx, dz) > rMax + 30) continue;
      rctx.save();
      rctx.translate(dx, dz);
      rctx.rotate(rwy.rad);
      const halfL = Math.max(6, (rwy.length / 2 / radarRangeMeters) * rMax);
      rctx.strokeStyle = '#f8fafc';
      rctx.lineWidth = 3.5;
      rctx.beginPath();
      rctx.moveTo(0, -halfL);
      rctx.lineTo(0, halfL);
      rctx.stroke();
      rctx.restore();
    }

    // Blue landmarks
    for (const lm of namedLandmarks) {
      const keepHero = lm.h >= 220 || /Taj|Burj|Statue|Gateway|DPS|Charminar|RGIA|RCI|DRDO|Hussain|Durgam|Nadergul/i.test(lm.name);
      if (!keepHero) continue;
      const dx = ((lm.cx - flight.pos.x) / radarRangeMeters) * rMax;
      const dz = ((lm.cz - flight.pos.z) / radarRangeMeters) * rMax;
      if (Math.hypot(dx, dz) > rMax - 4) continue;
      rctx.fillStyle = '#38bdf8';
      rctx.fillRect(dx - 2, dz - 2, 4, 4);
    }

    // Active Mission Waypoint Beacon & Dashed Route Line
    const mTarget = missionEngine?.getActiveTarget();
    if (mTarget) {
      let mdx = ((mTarget.x - flight.pos.x) / radarRangeMeters) * rMax;
      let mdz = ((mTarget.z - flight.pos.z) / radarRangeMeters) * rMax;
      const md = Math.hypot(mdx, mdz);
      if (md > rMax - 6) {
        mdx = (mdx / md) * (rMax - 6);
        mdz = (mdz / md) * (rMax - 6);
      }
      rctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
      rctx.lineWidth = 1.4;
      rctx.setLineDash([4, 3]);
      rctx.beginPath();
      rctx.moveTo(0, 0);
      rctx.lineTo(mdx, mdz);
      rctx.stroke();
      rctx.setLineDash([]);
      rctx.fillStyle = mTarget.type === 'land' ? '#22c55e' : '#facc15';
      rctx.beginPath();
      rctx.arc(mdx, mdz, 4.2, 0, Math.PI * 2);
      rctx.fill();
    }

    // Red/Orange AI traffic
    for (const t of livingState.trafficPositions) {
      const dx = ((t.x - flight.pos.x) / radarRangeMeters) * rMax;
      const dz = ((t.z - flight.pos.z) / radarRangeMeters) * rMax;
      if (Math.hypot(dx, dz) > rMax - 4) continue;
      rctx.fillStyle = t.kind === 'fighter' ? '#f97316' : '#ef4444';
      rctx.beginPath();
      rctx.arc(dx, dz, 2.6, 0, Math.PI * 2);
      rctx.fill();
    }

    rctx.restore();

    // Green PTFS player arrow
    rctx.fillStyle = '#22c55e';
    rctx.beginPath();
    rctx.moveTo(cx, cy - 7);
    rctx.lineTo(cx - 5, cy + 5);
    rctx.lineTo(cx + 5, cy + 5);
    rctx.closePath();
    rctx.fill();
  }

  // --- 1ST-PERSON COCKPIT PITCH LADDER / HUD ---
  function drawCockpitHUD() {
    if (cockpitHudCanvas.hidden) return;
    if (cockpitHudCanvas.width !== window.innerWidth || cockpitHudCanvas.height !== window.innerHeight) {
      cockpitHudCanvas.width = window.innerWidth;
      cockpitHudCanvas.height = window.innerHeight;
    }
    const w = cockpitHudCanvas.width;
    const h = cockpitHudCanvas.height;
    const cx = w / 2;
    const cy = h / 2;
    chctx.clearRect(0, 0, w, h);

    // Subtle cockpit windshield framing beams
    chctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
    chctx.lineWidth = 10;
    chctx.beginPath();
    chctx.moveTo(0, h * 0.25);
    chctx.lineTo(w * 0.14, 0);
    chctx.moveTo(w, h * 0.25);
    chctx.lineTo(w * 0.86, 0);
    chctx.stroke();

    // Glowing green aviation pitch ladder & flight path marker
    chctx.save();
    chctx.translate(cx, cy);
    chctx.rotate(-flight.roll);
    const pitchPx = ((flight.pitch * 180) / Math.PI) * 5.5;
    chctx.strokeStyle = 'rgba(74, 222, 128, 0.82)';
    chctx.fillStyle = 'rgba(74, 222, 128, 0.9)';
    chctx.font = 'bold 12px monospace';
    chctx.lineWidth = 2;

    // Horizon line
    chctx.beginPath();
    chctx.moveTo(-140, pitchPx);
    chctx.lineTo(-40, pitchPx);
    chctx.moveTo(40, pitchPx);
    chctx.lineTo(140, pitchPx);
    chctx.stroke();

    for (const deg of [-20, -10, 10, 20]) {
      const y = pitchPx - deg * 5.5;
      chctx.beginPath();
      chctx.moveTo(-75, y);
      chctx.lineTo(-32, y);
      chctx.moveTo(32, y);
      chctx.lineTo(75, y);
      chctx.stroke();
      chctx.fillText(`${deg > 0 ? '+' : ''}${deg}`, -106, y + 4);
    }
    chctx.restore();

    // Fixed boresight reticle
    chctx.strokeStyle = '#4ade80';
    chctx.lineWidth = 2;
    chctx.beginPath();
    chctx.arc(cx, cy, 10, 0, Math.PI * 2);
    chctx.moveTo(cx - 24, cy);
    chctx.lineTo(cx - 10, cy);
    chctx.moveTo(cx + 10, cy);
    chctx.lineTo(cx + 24, cy);
    chctx.moveTo(cx, cy - 10);
    chctx.lineTo(cx, cy - 20);
    chctx.stroke();
  }

  // --- MAIN ANIMATION & PHYSICS LOOP ---
  const clock = new THREE.Clock();
  const camPosTarget = new THREE.Vector3();
  const camLookTarget = new THREE.Vector3();
  let hudTick = 0;

  // Hoisted palette colors so atmosphere transitions allocate zero objects per frame
  const COL = {
    topDay: new THREE.Color(0x3a7ec7), topSun: new THREE.Color(0x1f2b5e), topNight: new THREE.Color(0x030712), topStorm: new THREE.Color(0x475569),
    horDay: new THREE.Color(0xd5e7f5), horSun: new THREE.Color(0xf97316), horNight: new THREE.Color(0x0f1f40), horRain: new THREE.Color(0x64748b), horSnow: new THREE.Color(0xcbd5e1),
    botDay: new THREE.Color(0x88b0d4), botSun: new THREE.Color(0x8a514d), botNight: new THREE.Color(0x050b1a),
    sunDay: new THREE.Color(0xfff4e0), sunSet: new THREE.Color(0xff9f5a), moonCol: new THREE.Color(0x93c5fd),
    hemiDay: new THREE.Color(0xdbeeff), hemiSun: new THREE.Color(0xfdba74), hemiNight: new THREE.Color(0x3b4d70),
    gndDay: new THREE.Color(0x627385), gndNight: new THREE.Color(0x0f172a),
    seaDay: new THREE.Color(0x265c84), seaSun: new THREE.Color(0x1f3554), seaNight: new THREE.Color(0x071529),
    workTop: new THREE.Color(), workHor: new THREE.Color(), workBot: new THREE.Color(), workStormHor: new THREE.Color(),
  };

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const timeSec = clock.elapsedTime;
    const meta = activeRig ? activeRig.meta : window.PTFSAircraft.CATALOG[0];
    const flapCfg = FLAP_STEPS[flight.flapStep];

    const isFootMode = flight.vehicleMode === 'foot' && Boolean(gta);
    const activePhone = isPhoneControlling();

    // 1) Read PTFS Controls (Phone OR Keyboard + Mouse Yoke)
    let cmdPitchDeg = 0;
    let cmdRollDeg = 0;
    let braking = input.brakeHold;

    if (activePhone) {
      cmdPitchDeg = input.phonePitchDeg;
      cmdRollDeg = input.phoneRollDeg;
      if (input.phoneBrake) braking = true;
    } else if (input.kbdEnabled && !isFootMode) {
      // PTFS Standard: W / E / + = Throttle Up; S / Q / - = Throttle Down / Reverse Thrust
      if (hasKey('w', 'KeyW') || hasKey('e', 'KeyE') || hasKey('=', 'Equal')) {
        flight.pushback = false;
        flight.targetThrottlePct = Math.min(100, flight.targetThrottlePct + 48 * dt);
      }
      if (hasKey('s', 'KeyS') || hasKey('q', 'KeyQ') || hasKey('-', 'Minus')) {
        const minThr = flight.onGround ? -30 : 0;
        flight.targetThrottlePct = Math.max(minThr, flight.targetThrottlePct - 52 * dt);
      }
      if (hasKey('b', 'KeyB')) {
        braking = true;
      }

      const pitchInput =
        (hasKey('arrowdown', 'ArrowDown') || hasKey('k', 'KeyK') ? 1 : 0) -
        (hasKey('arrowup', 'ArrowUp') || hasKey('i', 'KeyI') ? 1 : 0);
      const rollInput =
        (hasKey('d', 'KeyD') || hasKey('arrowright', 'ArrowRight') || hasKey('l', 'KeyL') ? 1 : 0) -
        (hasKey('a', 'KeyA') || hasKey('arrowleft', 'ArrowLeft') || hasKey('j', 'KeyJ') ? 1 : 0);

      if (pitchInput !== 0) {
        input.kbdPitchDeg = Math.max(-38, Math.min(38, input.kbdPitchDeg + pitchInput * 135 * dt));
      } else {
        input.kbdPitchDeg *= Math.pow(0.12, dt);
      }

      if (rollInput !== 0) {
        input.kbdRollDeg = Math.max(-55, Math.min(55, input.kbdRollDeg + rollInput * 195 * dt));
      } else {
        input.kbdRollDeg *= Math.pow(0.1, dt);
      }

      if (input.stickDrag) {
        cmdPitchDeg = input.stickNormY * 38 + input.kbdPitchDeg;
        cmdRollDeg = input.stickNormX * 54 + input.kbdRollDeg;
      } else if (input.mouseYokeOn || input.mouseDrag) {
        cmdPitchDeg = input.mouseNormY * 36 + input.kbdPitchDeg;
        cmdRollDeg = input.mouseNormX * 52 + input.kbdRollDeg;
      } else {
        cmdPitchDeg = input.kbdPitchDeg;
        cmdRollDeg = input.kbdRollDeg;
      }
    }

    // 2) Vehicle Physics: Detailed Car Mode vs Aerodynamic Flight Mode
    const isCarMode = flight.vehicleMode === 'car' && Boolean(activeCarRig);
    const carMeta = isCarMode ? activeCarRig.meta : null;
    const groundSurf = findGroundSurface(flight.pos.x, flight.pos.z);
    const runwayUnder = groundSurf?.runway || null;
    const gearOff = meta.gearOffset || 2.3;
    const groundDeckElev = groundSurf ? groundSurf.yElev + (isCarMode ? 0 : gearOff) : (isCarMode ? 0.28 : 3.5);
    const liftoffSpeedKt = meta.minKt * flapCfg.liftBonus;
    const isFighter = meta.category === 'FIGHTER & MILITARY';
    const spoolRate = isCarMode ? 6.0 : isFighter ? 3.2 : 1.75;
    flight.spoolPct += (flight.targetThrottlePct - flight.spoolPct) * Math.min(1, spoolRate * dt);
    const desiredGroundKt = isCarMode ? 0 : (flight.spoolPct / 100) * meta.maxKt;
    const yawCmd = (cmdRollDeg / 45) * 0.5;
    const stallKt = liftoffSpeedKt * 0.84;

    if (isFootMode) {
      flight.onGround = true;
      flight.pushback = false;
      flight.pitch = 0;
      flight.gamma = 0;
      flight.roll = 0;
      const moveFwd =
        (hasKey('w', 'KeyW') || hasKey('arrowup', 'ArrowUp') ? 1 : 0) -
        (hasKey('s', 'KeyS') || hasKey('arrowdown', 'ArrowDown') ? 1 : 0);
      const moveRight =
        (hasKey('d', 'KeyD') || hasKey('arrowright', 'ArrowRight') ? 1 : 0) -
        (hasKey('a', 'KeyA') || hasKey('arrowleft', 'ArrowLeft') ? 1 : 0);
      const wantsSprint = hasKey('shift', 'ShiftLeft') || hasKey('shift', 'ShiftRight');
      const wantsJump = hasKey(' ', 'Space');
      if (input.mouseDrag) {
        gta.foot.camYaw -= input.mouseNormX * 2.4 * dt;
      }
      gta.updateFoot(dt, timeSec, moveFwd, moveRight, wantsSprint, wantsJump, (x, z) => {
        const sf = findGroundSurface(x, z);
        return sf ? sf.yElev : 0.25;
      });
      flight.pos.copy(gta.foot.pos);
      flight.heading = gta.foot.heading;
      flight.speedKt = gta.foot.speed * 1.94384;
      flight.verticalSpeedMps = gta.foot.velY;

      if (gtaStaminaFill) gtaStaminaFill.style.width = `${Math.round(gta.foot.stamina)}%`;
      const nearCtx = gta.getNearestContext(gta.foot.pos);
      const nearPlane = parkedPlaneState && Math.hypot(gta.foot.pos.x - parkedPlaneState.x, gta.foot.pos.z - parkedPlaneState.z) < 22;
      if (gtaPrompt) {
        if (nearCtx) {
          gtaPrompt.hidden = false;
          gtaPrompt.textContent = nearCtx.label;
        } else if (nearPlane) {
          gtaPrompt.hidden = false;
          gtaPrompt.textContent = 'Press [F] — Board Parked Aircraft';
        } else {
          gtaPrompt.hidden = true;
        }
      }
    } else if (isCarMode) {
      if (gtaPrompt) gtaPrompt.hidden = true;
      flight.onGround = true;
      flight.pushback = false;
      flight.pitch = 0;
      flight.gamma = 0;
      flight.roll = 0;
      if (hasKey(' ', 'Space')) braking = true;

      const targetDriveKt = braking
        ? 0
        : flight.targetThrottlePct >= 0
        ? (flight.targetThrottlePct / 100) * carMeta.maxKt
        : (flight.targetThrottlePct / 30) * carMeta.revMaxKt;
      const dv = targetDriveKt - flight.speedKt;
      const carRate = braking ? 72 : Math.abs(dv) > 2 ? carMeta.accel * 1.4 : carMeta.accel;
      const stepV = Math.max(-carRate * dt, Math.min(carRate * dt, dv));
      flight.speedKt += stepV;
      if (braking && Math.abs(flight.speedKt) < 1.0) {
        flight.speedKt = 0;
        flight.targetThrottlePct = 0;
      }

      const steerTarget = -(cmdRollDeg / 50) * 0.56;
      carSteerRad += (steerTarget - carSteerRad) * Math.min(1, 10 * dt);
      if (Math.abs(flight.speedKt) > 0.35) {
        const revSign = flight.speedKt >= 0 ? 1 : -1;
        const speedTurnGrip = Math.min(1, Math.abs(flight.speedKt) / 14) * (1 - 0.35 * Math.min(1, Math.abs(flight.speedKt) / carMeta.maxKt));
        flight.heading -= revSign * carSteerRad * carMeta.turnRate * speedTurnGrip * dt;
      }
      flight.pos.y = groundDeckElev;
    } else if (flight.onGround) {
      flight.roll += (0 - flight.roll) * Math.min(1, 10 * dt);
      flight.gamma += (0 - flight.gamma) * Math.min(1, 10 * dt);
      const surfGrip = groundSurf ? 1.0 : 0.72;

      if (flight.pushback) {
        flight.speedKt += (-9.5 - flight.speedKt) * Math.min(1, 2.2 * dt);
      } else {
        const revGain = flight.spoolPct < 0 ? 1.45 : 1.0;
        const thrustTargetKt = desiredGroundKt * surfGrip * revGain;
        const accelRate = braking
          ? (groundSurf ? 3.8 : 4.2)
          : (flight.spoolPct < 0 ? 1.9 : isFighter ? 1.25 : 0.72) * surfGrip;
        const targetKt = braking ? 0 : thrustTargetKt;
        const maxAccelStep = (braking ? 75 : (isFighter ? 56 : 28)) * dt;
        const rawDelta = (targetKt - flight.speedKt) * Math.min(1, accelRate * dt);
        flight.speedKt += Math.max(-maxAccelStep, Math.min(maxAccelStep, rawDelta));
        if (Math.abs(flight.speedKt) < 0.35 && Math.abs(targetKt) < 1) flight.speedKt = 0;
      }

      if (Math.abs(flight.speedKt) > 0.4) {
        const dirSign = flight.speedKt >= 0 ? 1 : -1;
        const steerEff = Math.min(1, Math.abs(flight.speedKt) / 14) * (1 - 0.32 * Math.min(1, Math.abs(flight.speedKt) / 150));
        flight.heading += dirSign * (cmdRollDeg / 45) * 0.78 * steerEff * dt;
      }

      const vrKt = liftoffSpeedKt * 0.78;
      if (flight.speedKt >= vrKt) {
        const rotFrac = Math.min(1, (flight.speedKt - vrKt) / Math.max(10, liftoffSpeedKt - vrKt));
        const maxGroundPitchRad = ((10 + 4 * rotFrac) * Math.PI) / 180;
        const reqPitchRad = Math.max(0, Math.min(maxGroundPitchRad, (cmdPitchDeg * Math.PI) / 180 * 0.6));
        flight.pitch += (reqPitchRad - flight.pitch) * Math.min(1, 5.5 * dt);
      } else {
        flight.pitch += (0 - flight.pitch) * Math.min(1, 6.0 * dt);
      }

      if (flight.speedKt >= liftoffSpeedKt && flight.pitch > 0.055 && cmdPitchDeg > 2) {
        flight.onGround = false;
        flight.pushback = false;
        flight.gamma = flight.pitch * 0.65;
        flight.pos.y = groundDeckElev + 0.35;
        showToast('AIRBORNE! PRESS [G] TO RETRACT GEAR');
      } else {
        flight.pos.y = groundDeckElev;
      }

      if (!groundSurf && flight.pos.y > 4.2 && flight.speedKt < liftoffSpeedKt) {
        flight.onGround = false;
      }
    } else {
      const stallSeverity = flight.speedKt < stallKt
        ? Math.min(1, (stallKt - flight.speedKt) / Math.max(15, stallKt * 0.45))
        : 0;
      const speedAuthority = Math.max(0.24, Math.min(1.08, flight.speedKt / Math.max(30, stallKt * 0.95)));
      const pitchCtrlRate = (isFighter ? 7.8 : 4.8) * (0.45 + 0.55 * speedAuthority);
      const rollCtrlRate = (isFighter ? 9.6 : 5.4) * (0.45 + 0.55 * speedAuthority);

      const targetPitchRad = ((cmdPitchDeg - stallSeverity * 12) * Math.PI) / 180;
      const targetRollRad = (cmdRollDeg * Math.PI) / 180;
      flight.pitch += (targetPitchRad - flight.pitch) * Math.min(1, pitchCtrlRate * dt);
      flight.roll += (targetRollRad - flight.roll) * Math.min(1, rollCtrlRate * dt);

      const agl = flight.pos.y - groundDeckElev;
      const bankCos = Math.max(0.28, Math.cos(flight.roll));
      const bankSinkRad = (1 - bankCos) * 0.14;
      const liftAuthority = stallSeverity > 0 ? Math.max(0.22, 1 - stallSeverity * 0.85) : 1.0;
      let desiredGamma = flight.pitch * liftAuthority - bankSinkRad - stallSeverity * 0.34;
      if (agl > 0 && agl < 16 && desiredGamma < 0) {
        desiredGamma *= (1 - 0.28 * (1 - agl / 16)); // Ground effect landing flare cushion
      }
      desiredGamma = Math.max(-0.95, Math.min(0.95, desiredGamma));
      flight.gamma += (desiredGamma - flight.gamma) * Math.min(1, (isFighter ? 4.4 : 2.8) * dt);

      const speedTurnScale = Math.max(0.65, Math.min(1.45, meta.cruiseKt / Math.max(45, flight.speedKt)));
      const turnRate = Math.sin(flight.roll) * meta.turnFactor * (0.55 + 0.45 * speedTurnScale);
      flight.heading += turnRate * dt;

      const gearDrag = flight.gearDown ? 0.86 : 1.0;
      const brakeDrag = braking ? 0.62 : 1.0; // Airbrake in flight
      const bankDrag = 1 - Math.abs(Math.sin(flight.roll)) * 0.14;
      const thrKt = Math.max(0, flight.spoolPct / 100) * meta.maxKt * flapCfg.drag * gearDrag * brakeDrag * bankDrag;
      const glideBaseKt = stallKt * 0.72 * gearDrag * brakeDrag;
      const climbDrainKt = Math.sin(flight.gamma) * (isFighter ? 46 : 36);
      const equilibriumKt = Math.max(32, Math.max(glideBaseKt, thrKt) - climbDrainKt);
      const aeroRate = flight.speedKt > equilibriumKt ? (braking ? 1.55 : 0.75) : (isFighter ? 1.45 : 0.95);
      flight.speedKt += (equilibriumKt - flight.speedKt) * Math.min(1, aeroRate * dt);
    }

    const speedMps = flight.speedKt * 0.514444;
    const pathPitch = flight.onGround ? 0 : flight.gamma;
    const cosG = Math.cos(pathPitch);
    const vx = Math.sin(flight.heading) * cosG * speedMps;
    const vz = -Math.cos(flight.heading) * cosG * speedMps;
    const vy = flight.onGround ? 0 : Math.sin(pathPitch) * speedMps;
    flight.verticalSpeedMps = vy;

    const prevY = flight.pos.y;
    flight.pos.x += vx * dt;
    flight.pos.y += vy * dt;
    flight.pos.z += vz * dt;

    // Touchdown & Flare / Hard-Landing Bounce check (only when descending onto surface)
    if (!flight.onGround && flight.verticalSpeedMps < -0.25 && (runwayUnder || groundSurf) && flight.pos.y <= groundDeckElev + 1.2 && prevY >= groundDeckElev - 2.0) {
      if (flight.gearDown) {
        const sinkFpm = Math.round(-flight.verticalSpeedMps * 196.85);
        if (sinkFpm > 720) {
          flight.pos.y = groundDeckElev + 1.35;
          flight.gamma = Math.min(0.14, Math.abs(flight.gamma) * 0.35 + 0.04);
          flight.speedKt *= 0.92;
          window.PTFSSound?.playTouchdown();
          showToast(`HARD LANDING (${-sinkFpm} fpm) — FLARE NOSE UP!`);
        } else {
          flight.onGround = true;
          flight.pos.y = groundDeckElev;
          flight.gamma = 0;
          window.PTFSSound?.playTouchdown();
          const loc = runwayUnder ? runwayUnder.airportCode : `${groundSurf.code} APRON`;
          showToast(`TOUCHDOWN · ${loc} · ${-sinkFpm} fpm (${sinkFpm < 240 ? 'GREASED!' : 'SOLID!'})`);
        }
      } else {
        hudAlert.textContent = 'GEAR UP! PRESS [G] TO LAND';
        hudAlert.hidden = false;
      }
    }

    let lowWarn = !flight.onGround && !runwayUnder && flight.pos.y < 32;
    if (!flight.gearDown && runwayUnder && flight.pos.y < groundDeckElev + 18) {
      lowWarn = true;
      hudAlert.textContent = 'GEAR UP! PRESS [G] TO LAND';
    } else if (!flight.onGround && flight.speedKt < stallKt && (flight.pos.y - groundDeckElev) > 15) {
      lowWarn = true;
      hudAlert.textContent = 'STALL — NOSE DOWN / ADD POWER';
    } else if (lowWarn) {
      hudAlert.textContent = 'PULL UP — LOW ALTITUDE';
    }

    if (!isFootMode && flight.pos.y < (groundSurf ? groundDeckElev : (isCarMode ? 0.28 : 6))) {
      flight.pos.y = groundSurf ? groundDeckElev : (isCarMode ? 0.28 : 6);
      if (flight.pitch < 0) flight.pitch *= 0.4;
      if (flight.gamma < 0) flight.gamma = 0;
    }

    for (let i = 0; i < collidableBoxes.length; i++) {
      const b = collidableBoxes[i];
      const dx = flight.pos.x - b.cx;
      const dz = flight.pos.z - b.cz;
      const dist = Math.hypot(dx, dz);
      const safeR = b.r + (isFootMode ? 1.2 : isCarMode ? 2.5 : 8);
      if (dist < safeR && flight.pos.y < b.h + 6) {
        if (!isCarMode && !isFootMode) {
          lowWarn = true;
          hudAlert.textContent = 'BUILDING PROXIMITY — CLIMB!';
        }
        if (dist > 0.1) {
          const push = safeR - dist;
          flight.pos.x += (dx / dist) * push;
          flight.pos.z += (dz / dist) * push;
          if (isFootMode && gta) {
            gta.foot.pos.x = flight.pos.x;
            gta.foot.pos.z = flight.pos.z;
          } else if (isCarMode) {
            flight.speedKt *= 0.5;
          }
        } else if (!isCarMode && !isFootMode) {
          flight.pos.y = b.h + 12;
        }
      }
    }
    hudAlert.hidden = isCarMode || isFootMode || !lowWarn;

    // 3) Update Aircraft OR Car Rig & Contrails & Sound
    if (isFootMode && parkedPlaneState) {
      aircraftRoot.position.set(parkedPlaneState.x, parkedPlaneState.y, parkedPlaneState.z);
      aircraftRoot.rotation.order = 'YXZ';
      aircraftRoot.rotation.set(0, -parkedPlaneState.heading, 0);
      aircraftRoot.updateMatrixWorld(true);
    } else if (!isFootMode) {
      aircraftRoot.position.copy(flight.pos);
      aircraftRoot.rotation.order = 'YXZ';
      aircraftRoot.rotation.set(flight.pitch, -flight.heading, -flight.roll);
      aircraftRoot.updateMatrixWorld(true);
    }

    if (isCarMode && activeCarRig) {
      activeCarRig.update({
        dt,
        speedKt: flight.speedKt,
        steerRad: carSteerRad,
        braking,
        reversing: flight.speedKt < -0.5,
        timeSec,
      });
    } else if (activeRig) {
      activeRig.update({
        dt,
        speedKt: Math.abs(flight.speedKt),
        throttleKt: Math.abs(desiredGroundKt),
        pitchCmd: cmdPitchDeg,
        rollCmd: cmdRollDeg,
        yawCmd,
        flapsDown: flight.flapStep > 0,
        gearDown: flight.gearDown,
        timeSec,
      });
    }

    window.PTFSSound?.update({
      throttleFrac: isFootMode ? 0 : isCarMode ? Math.min(0.6, Math.abs(flight.speedKt / 110) * 0.45) : flight.targetThrottlePct / 100,
      speedKt: Math.abs(flight.speedKt),
      isProp: isCarMode || meta.id === 'skyhawk',
      onGround: flight.onGround,
      rainIntensity: currentRainIntensity,
    });

    const showTrails = !isCarMode && !isFootMode && !flight.onGround && flight.speedKt > 65;
    leftTrail.line.visible = showTrails;
    rightTrail.line.visible = showTrails;
    if (showTrails) {
      const [lo, ro] = meta.trailOffsets;
      updateTrail(leftTrail, new THREE.Vector3(lo[0], lo[1], lo[2]).applyMatrix4(aircraftRoot.matrixWorld));
      updateTrail(rightTrail, new THREE.Vector3(ro[0], ro[1], ro[2]).applyMatrix4(aircraftRoot.matrixWorld));
    }

    // 4) Update World, Living World, Missions, Hyderabad Props, GTA Rings & Sky
    worldState.update(timeSec, dt);
    livingState.update(timeSec, dt);
    hydStreetProps?.update(timeSec);
    gta?.pulseStationRings(timeSec);
    missionEngine?.update({ dt, timeSec, flight, runwayUnder });
    skyMesh.position.copy(flight.pos);
    skyCelestialGroup.position.copy(flight.pos);
    if (worldState.ocean) worldState.ocean.position.set(flight.pos.x, -0.8, flight.pos.z);

    // Time-of-Day Phase & Lighting
    const tm = TIME_MODES[timeModeIdx];
    const targetPhase = tm === 'DAY' ? 0.25 : tm === 'SUNSET' ? 0.495 : tm === 'NIGHT' ? 0.8 : autoCyclePhase;
    if (tm === 'AUTO') {
      autoCyclePhase = (autoCyclePhase + dt / 90) % 1;
    } else {
      let diffP = targetPhase - autoCyclePhase;
      if (diffP > 0.5) diffP -= 1;
      if (diffP < -0.5) diffP += 1;
      autoCyclePhase = (autoCyclePhase + diffP * Math.min(1, 3.2 * dt) + 1) % 1;
    }

    const cycleAng = autoCyclePhase * Math.PI * 2;
    const sunSin = Math.sin(cycleAng);
    const sunCos = Math.cos(cycleAng);
    const smoothstep = (e0, e1, x) => {
      const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };
    const sunsetAmt = Math.exp(-Math.pow(sunSin / 0.22, 2));
    const nightAmt = smoothstep(0.1, -0.22, sunSin);
    currentNightFactor = nightAmt;

    // Local Weather evaluation (localized snow zones & rain cells)
    const localWx = evaluateLocalWeather(flight.pos.x, flight.pos.y, flight.pos.z);
    currentRainIntensity += (localWx.rain - currentRainIntensity) * Math.min(1, 2.5 * dt);
    currentSnowIntensity += (localWx.snow - currentSnowIntensity) * Math.min(1, 2.5 * dt);

    const stormDim = Math.min(0.62, currentRainIntensity * 0.52 + currentSnowIntensity * 0.34);
    const snowShare = currentSnowIntensity + currentRainIntensity > 0.01
      ? currentSnowIntensity / (currentSnowIntensity + currentRainIntensity)
      : 0;
    COL.workStormHor.copy(COL.horRain).lerp(COL.horSnow, snowShare);

    COL.workTop.copy(COL.topDay).lerp(COL.topSun, sunsetAmt).lerp(COL.topNight, nightAmt).lerp(COL.topStorm, stormDim * (1 - nightAmt * 0.7));
    COL.workHor.copy(COL.horDay).lerp(COL.horSun, sunsetAmt).lerp(COL.horNight, nightAmt).lerp(COL.workStormHor, stormDim * (1 - nightAmt * 0.7));
    COL.workBot.copy(COL.botDay).lerp(COL.botSun, sunsetAmt).lerp(COL.botNight, nightAmt).lerp(COL.workStormHor, stormDim * 0.6);

    skyMat.uniforms.topColor.value.copy(COL.workTop);
    skyMat.uniforms.horizonColor.value.copy(COL.workHor);
    skyMat.uniforms.bottomColor.value.copy(COL.workBot);
    scene.background.copy(COL.workHor);
    scene.fog.color.copy(COL.workHor);
    scene.fog.density = 0.00014 + currentRainIntensity * 0.00028 + currentSnowIntensity * 0.00024 + nightAmt * 0.00004;

    sunDisc.position.set(sunCos * 14500, sunSin * 11500, -4500);
    moonDisc.position.set(-sunCos * 14500, -sunSin * 11500, 4500);
    sunDiscMat.opacity = Math.max(0, 1 - nightAmt * 1.4 - stormDim);
    moonDiscMat.opacity = Math.max(0, nightAmt * 0.92 * (1 - currentRainIntensity * 0.7));
    starMat.opacity = Math.max(0, nightAmt * 0.95 * (1 - stormDim * 1.2));

    // Directional Sunlight & Moon Fill + Hemisphere Ambient
    const lightY = Math.max(280, Math.abs(sunSin) * 950 + 220);
    const snapX = Math.round(flight.pos.x / 10) * 10;
    const snapZ = Math.round(flight.pos.z / 10) * 10;
    sunLight.target.position.set(snapX, 0, snapZ);
    sunLight.position.set(snapX + (sunSin >= 0 ? sunCos : -sunCos) * 760, lightY, snapZ + SUN_OFFSET.z);
    sunLight.color.copy(COL.sunDay).lerp(COL.sunSet, sunsetAmt).lerp(COL.moonCol, nightAmt);
    sunLight.intensity = (1.38 * (1 - nightAmt) + 0.44 * nightAmt) * (1 - stormDim * 0.55);

    hemiLight.color.copy(COL.hemiDay).lerp(COL.hemiSun, sunsetAmt * 0.6).lerp(COL.hemiNight, nightAmt);
    hemiLight.groundColor.copy(COL.gndDay).lerp(COL.gndNight, nightAmt);
    hemiLight.intensity = (0.85 * (1 - nightAmt) + 0.5 * nightAmt) * (1 - stormDim * 0.25);

    // Night Ocean & Lit City Skyscraper Windows
    if (worldState.ocean?.material) {
      worldState.ocean.material.color.copy(COL.seaDay).lerp(COL.seaSun, sunsetAmt).lerp(COL.seaNight, nightAmt);
    }
    const cityGlow = Math.min(1.25, nightAmt * 1.15 + sunsetAmt * 0.42 + currentRainIntensity * 0.2);
    for (const mat of Object.values(STYLE_MATS)) {
      mat.emissiveIntensity = cityGlow;
    }

    // Aircraft Landing Headlight Beam in Dusk / Night / Storm
    landingLightGroup.visible = (nightAmt > 0.22 || currentRainIntensity > 0.3 || currentSnowIntensity > 0.3) && (flight.onGround || flight.gearDown);
    beamMat.opacity = 0.08 + nightAmt * 0.14 + Math.max(currentRainIntensity, currentSnowIntensity) * 0.08;

    // 5) Update Camera + Dynamic Speed FOV + Ground Roll Shake
    const mode = VIEWS[viewIndex];
    const fwdX = Math.sin(flight.heading);
    const fwdZ = -Math.cos(flight.heading);
    const targetFov = mode === 'COCKPIT' ? 68 : 60 + Math.min(13, (Math.max(0, flight.speedKt) / 500) * 13);
    if (Math.abs(camera.fov - targetFov) > 0.1) {
      camera.fov += (targetFov - camera.fov) * Math.min(1, 4 * dt);
      camera.updateProjectionMatrix();
    }

    const groundShake = flight.onGround && Math.abs(flight.speedKt) > 15
      ? Math.sin(timeSec * 45) * 0.08 * Math.min(1, Math.abs(flight.speedKt) / 100)
      : 0;

    if (isFootMode) {
      const cYaw = gta.foot.camYaw;
      const dist = mode === 'COCKPIT' ? 0.15 : mode === 'CHASE' ? 4.4 : 6.4;
      const ch = mode === 'COCKPIT' ? 1.62 : 2.35;
      if (mode === 'COCKPIT') {
        camPosTarget.set(flight.pos.x + Math.sin(flight.heading) * 0.12, flight.pos.y + 1.62, flight.pos.z - Math.cos(flight.heading) * 0.12);
        camLookTarget.set(flight.pos.x + Math.sin(flight.heading) * 14, flight.pos.y + 1.5, flight.pos.z - Math.cos(flight.heading) * 14);
        camera.position.copy(camPosTarget);
        camera.lookAt(camLookTarget);
        gta.setVisible(false);
      } else {
        gta.setVisible(true);
        camPosTarget.set(
          flight.pos.x - Math.sin(cYaw) * dist,
          flight.pos.y + ch,
          flight.pos.z + Math.cos(cYaw) * dist
        );
        camLookTarget.set(
          flight.pos.x + Math.sin(cYaw) * 8,
          flight.pos.y + 1.35,
          flight.pos.z - Math.cos(cYaw) * 8
        );
        camera.position.lerp(camPosTarget, Math.min(1, 14 * dt));
        camera.lookAt(camLookTarget);
      }
      aircraftRoot.visible = Boolean(parkedPlaneState);
    } else if (mode === 'PLANE') {
      const dist = isCarMode ? carMeta.camDist : (meta.camDist || 30);
      const ch = isCarMode ? carMeta.camHeight : (meta.camHeight || 9.2);
      camPosTarget.set(
        flight.pos.x - fwdX * dist,
        flight.pos.y + ch - Math.sin(flight.pitch) * 6 + groundShake,
        flight.pos.z - fwdZ * dist
      );
      camLookTarget.set(
        flight.pos.x + fwdX * (isCarMode ? 18 : dist * 1.4),
        flight.pos.y + (isCarMode ? 1.4 : Math.sin(flight.pitch) * 16),
        flight.pos.z + fwdZ * (isCarMode ? 18 : dist * 1.4)
      );
      camera.position.lerp(camPosTarget, Math.min(1, 9 * dt));
      camera.lookAt(camLookTarget);
      aircraftRoot.visible = true;
    } else if (mode === 'CHASE') {
      const dist = isCarMode ? carMeta.camDist * 0.72 : (meta.camDist || 30) * 0.62;
      camPosTarget.set(flight.pos.x - fwdX * dist, flight.pos.y + (isCarMode ? 2.8 : 5.6) + groundShake, flight.pos.z - fwdZ * dist);
      camLookTarget.set(flight.pos.x + fwdX * (isCarMode ? 20 : 52), flight.pos.y + (isCarMode ? 1.2 : Math.sin(flight.pitch) * 20), flight.pos.z + fwdZ * (isCarMode ? 20 : 52));
      camera.position.lerp(camPosTarget, Math.min(1, 12 * dt));
      camera.lookAt(camLookTarget);
      aircraftRoot.visible = true;
    } else if (mode === 'COCKPIT') {
      const [ex, ey, ez] = isCarMode ? carMeta.hoodEye : meta.cockpitEye;
      const sc = isCarMode ? 1.0 : (activeRig ? activeRig.group.scale.y : 1.5);
      const eye = new THREE.Vector3(ex, (ey + 0.08) * sc, (ez + (isCarMode ? 0 : 0.55)) * sc).applyMatrix4(aircraftRoot.matrixWorld);
      const ahead = new THREE.Vector3(ex, (ey - (isCarMode ? 0.05 : 0.14)) * sc - (isCarMode ? 0.2 : 2.2), (ez - 45) * sc).applyMatrix4(aircraftRoot.matrixWorld);
      camera.position.copy(eye);
      camera.lookAt(ahead);
      aircraftRoot.visible = true;
    } else {
      const orbitR = isCarMode ? 20 : 58;
      const orbitY = isCarMode ? 8 : 22;
      const t = timeSec * 0.25;
      camera.position.set(flight.pos.x + Math.cos(t) * orbitR, flight.pos.y + orbitY, flight.pos.z + Math.sin(t) * orbitR);
      camera.lookAt(flight.pos);
      aircraftRoot.visible = true;
    }

    drawCockpitHUD();

    // Update 3D Rain Streaks & Localized Snowflakes in camera-wrapping volume
    if (!prevCamInit) {
      prevCamPos.copy(camera.position);
      prevCamInit = true;
    }
    const dCamX = camera.position.x - prevCamPos.x;
    const dCamY = camera.position.y - prevCamPos.y;
    const dCamZ = camera.position.z - prevCamPos.z;
    prevCamPos.copy(camera.position);

    const wrapCoord = (val, span) => {
      const half = span * 0.5;
      return ((((val + half) % span) + span) % span) - half;
    };

    if (currentRainIntensity > 0.03) {
      rainLines.visible = true;
      rainMat.opacity = currentRainIntensity * 0.65;
      const slantX = -vx * 0.055;
      const slantZ = -vz * 0.055;
      const fallStep = (52 + 16 * currentRainIntensity) * dt;
      for (let i = 0; i < RAIN_COUNT; i++) {
        const i3 = i * 3;
        const rx = wrapCoord(rainOffsets[i3] - dCamX, RAIN_W);
        const ry = wrapCoord(rainOffsets[i3 + 1] - dCamY - fallStep, RAIN_H);
        const rz = wrapCoord(rainOffsets[i3 + 2] - dCamZ, RAIN_W);
        rainOffsets[i3] = rx;
        rainOffsets[i3 + 1] = ry;
        rainOffsets[i3 + 2] = rz;
        const x = camera.position.x + rx;
        const y = camera.position.y + ry;
        const z = camera.position.z + rz;
        const i6 = i * 6;
        rainPos[i6] = x;
        rainPos[i6 + 1] = y;
        rainPos[i6 + 2] = z;
        rainPos[i6 + 3] = x + slantX;
        rainPos[i6 + 4] = y - 2.6;
        rainPos[i6 + 5] = z + slantZ;
      }
      rainGeo.attributes.position.needsUpdate = true;
    } else {
      rainLines.visible = false;
    }

    if (currentSnowIntensity > 0.03) {
      snowPoints.visible = true;
      snowMat.opacity = Math.min(0.92, currentSnowIntensity * 0.9);
      const fallStep = 9.0 * dt;
      for (let i = 0; i < SNOW_COUNT; i++) {
        const i3 = i * 3;
        const driftX = Math.sin(timeSec * 1.6 + i * 0.7) * 4.2 * dt;
        const driftZ = Math.cos(timeSec * 1.4 + i * 0.5) * 4.2 * dt;
        const rx = wrapCoord(snowOffsets[i3] - dCamX + driftX, SNOW_W);
        const ry = wrapCoord(snowOffsets[i3 + 1] - dCamY - fallStep, SNOW_H);
        const rz = wrapCoord(snowOffsets[i3 + 2] - dCamZ + driftZ, SNOW_W);
        snowOffsets[i3] = rx;
        snowOffsets[i3 + 1] = ry;
        snowOffsets[i3 + 2] = rz;
        snowPos[i3] = camera.position.x + rx;
        snowPos[i3 + 1] = camera.position.y + ry;
        snowPos[i3 + 2] = camera.position.z + rz;
      }
      snowGeo.attributes.position.needsUpdate = true;
    } else {
      snowPoints.visible = false;
    }

    // 6) Update PTFS Flight Kit HUD (~15 Hz)
    hudTick += dt;
    if (hudTick > 0.065) {
      hudTick = 0;
      const hdgDeg = ((Math.round((flight.heading * 180) / Math.PI) % 360) + 360) % 360;
      const altM = Math.round(flight.pos.y);
      const altFt = Math.round(flight.pos.y * 3.28084);
      const vsFpm = Math.round(flight.verticalSpeedMps * 196.85);
      const thrPct = Math.round(flight.targetThrottlePct);

      hudSpeed.textContent = `${Math.round(flight.speedKt)} kt`;
      hudAlt.textContent = `${altFt} ft`;
      hudAltM.textContent = `${altM} m`;
      hudVs.textContent = `${vsFpm >= 0 ? '+' : ''}${vsFpm}`;
      hudHdgReadout.textContent = `HDG ${String(hdgDeg).padStart(3, '0')}° ${compassCardinal(hdgDeg)}`;

      if (thrPct < 0) {
        hudThr.textContent = `REV ${Math.abs(thrPct)}%`;
        hudThr.classList.add('rev');
        thrFill.classList.add('rev');
        const revW = (Math.abs(thrPct) / 130) * 100;
        thrFill.style.left = `${((30 + thrPct) / 130) * 100}%`;
        thrFill.style.width = `${revW}%`;
      } else {
        hudThr.textContent = `${thrPct}%`;
        hudThr.classList.remove('rev');
        thrFill.classList.remove('rev');
        thrFill.style.left = '23.08%';
        thrFill.style.width = `${(thrPct / 130) * 100}%`;
      }
      if (thrSlider && !input.thrDragging) {
        thrSlider.value = String(thrPct);
      }

      const pDeg = Math.round((flight.pitch * 180) / Math.PI);
      const rDeg = Math.round((flight.roll * 180) / Math.PI);
      pillPitch.textContent = `P ${pDeg >= 0 ? '+' : ''}${pDeg}°`;
      pillRoll.textContent = `R ${rDeg >= 0 ? '+' : ''}${rDeg}°`;
      pillState.textContent = isFootMode
        ? 'ON FOOT · GTA'
        : isCarMode
        ? `DRIVE · ${carMeta.badge}`
        : flight.pushback
        ? 'PUSHBACK'
        : flight.onGround
        ? (runwayUnder ? `ON ${runwayUnder.airportCode} RWY` : groundSurf ? `AT ${groundSurf.code} GATE` : 'ON GROUND')
        : 'AIRBORNE';

      if (pillLocalWx) {
        const phaseTxt = currentNightFactor > 0.55 ? 'NIGHT' : sunsetAmt > 0.45 ? 'SUNSET' : 'DAY';
        pillLocalWx.textContent = `${phaseTxt} · ${localWx.label}`;
        pillLocalWx.className = 'ctrl-pill mono wx-badge'
          + (localWx.snow > 0.15 ? ' snow' : localWx.rain > 0.15 ? ' rain' : currentNightFactor > 0.55 ? ' night' : sunsetAmt > 0.45 ? ' sunset' : '');
      }

      const reg = detectCurrentRegion();
      hudRegion.textContent = reg.name.toUpperCase();

      const lm = findNearestLandmark();
      if (lm) {
        hudLandmark.innerHTML = '';
        const bdi = document.createElement('bdi');
        bdi.textContent = lm.name;
        hudLandmark.appendChild(bdi);
        hudLandmark.appendChild(document.createTextNode(` · ${lm.dist} m away (${lm.h} m tall)`));
      } else {
        hudLandmark.textContent = `${reg.name} · Over Open Ocean — Check Minimap`;
      }

      drawCompass(hdgDeg);
      drawRadar();
      updateSourceBadge();
    }

    renderer.render(scene, camera);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Boot at RGIA Gate / First-Launch GTA 6 Gender Selection
  selectAircraft(0);
  const vohsGateStart = SPAWN_PRESETS.findIndex((p) => p.name.includes('VOHS'));
  spawnAtPreset(vohsGateStart >= 0 ? vohsGateStart : 0);
  syncButtons();
  refreshCareerUI();
  loadAllCities();
  connectWS();
  updateSourceBadge();
  if (gta && !gta.profile.chosen && avatarModal) {
    syncAvatarModalUI();
    avatarModal.hidden = false;
  }
  animate();
})();
