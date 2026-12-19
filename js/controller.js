(() => {
  const params = new URLSearchParams(location.search);
  const transport = params.get('transport') || (location.hostname === 'localhost' ? 'usb' : 'wifi');
  const deviceName = params.get('device') || 'Samsung M36';

  const connDot = document.getElementById('conn-dot');
  const connStatus = document.getElementById('conn-status');
  const transportBadge = document.getElementById('transport-badge');
  const pingBadge = document.getElementById('ping-badge');
  const pitchEl = document.getElementById('pitch-val');
  const rollEl = document.getElementById('roll-val');
  const sensorModeEl = document.getElementById('sensor-mode');
  const throttleSlider = document.getElementById('throttle-slider');
  const throttleVal = document.getElementById('throttle-val');
  const sensVal = document.getElementById('sens-val');
  const yokeHint = document.getElementById('yoke-hint');

  const modeTiltBtn = document.getElementById('mode-tilt');
  const modeStickBtn = document.getElementById('mode-stick');
  const btnZero = document.getElementById('btn-zero');
  const btnBrake = document.getElementById('btn-brake');
  const btnPause = document.getElementById('btn-pause');
  const btnGrip = document.getElementById('btn-grip');
  const btnInvert = document.getElementById('btn-invert');
  const btnAircraft = document.getElementById('btn-aircraft');
  const btnPushback = document.getElementById('btn-pushback');
  const btnGear = document.getElementById('btn-gear');
  const btnFlaps = document.getElementById('btn-flaps');
  const btnTime = document.getElementById('btn-time');
  const btnWeather = document.getElementById('btn-weather');
  const btnView = document.getElementById('btn-view');
  const btnReset = document.getElementById('btn-reset');
  const sensorWarning = document.getElementById('sensor-warning');
  const sensorWarningMsg = document.getElementById('sensor-warning-msg');
  const btnPerm = document.getElementById('btn-perm');
  const horizonCanvas = document.getElementById('horizon-canvas');
  const hctx = horizonCanvas.getContext('2d');

  transportBadge.textContent = transport.toUpperCase();

  function qMultiply(a, b) {
    const [ax, ay, az, aw] = a;
    const [bx, by, bz, bw] = b;
    return [
      aw * bx + ax * bw + ay * bz - az * by,
      aw * by - ax * bz + ay * bw + az * bx,
      aw * bz + ax * by - ay * bx + az * bw,
      aw * bw - ax * bx - ay * by - az * bz,
    ];
  }
  function qConj(q) {
    return [-q[0], -q[1], -q[2], q[3]];
  }
  function qRotateVec(q, v) {
    const [qx, qy, qz, qw] = q;
    const [vx, vy, vz] = v;
    const tx = 2 * (qy * vz - qz * vy);
    const ty = 2 * (qz * vx - qx * vz);
    const tz = 2 * (qx * vy - qy * vx);
    return [
      vx + qw * tx + (qy * tz - qz * ty),
      vy + qw * ty + (qz * tx - qx * tz),
      vz + qw * tz + (qx * ty - qy * tx),
    ];
  }
  function eulerZXYToQuat(alphaDeg, betaDeg, gammaDeg) {
    const d = Math.PI / 180;
    const z = (alphaDeg || 0) * d;
    const x = (betaDeg || 0) * d;
    const y = (gammaDeg || 0) * d;
    const cX = Math.cos(x / 2), sX = Math.sin(x / 2);
    const cY = Math.cos(y / 2), sY = Math.sin(y / 2);
    const cZ = Math.cos(z / 2), sZ = Math.sin(z / 2);
    return [
      sX * cY * cZ - cX * sY * sZ,
      cX * sY * cZ + sX * cY * sZ,
      cX * cY * sZ + sX * sY * cZ,
      cX * cY * cZ - sX * sY * sZ,
    ];
  }
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  let qCurrent = [0, 0, 0, 1];
  let qZero = null;
  let hasSensorData = false;
  let controlMode = 'tilt'; // 'tilt' | 'stick'
  let paused = false;
  let braking = false;
  let invertPitch = false;
  let gripMode = 'portrait';
  let sensitivity = 1.0;
  let throttlePct = 0;
  let smoothPitch = 0;
  let smoothRoll = 0;

  // Touch stick state (-1..+1 normalized)
  let stickActive = false;
  let stickX = 0;
  let stickY = 0;

  let ws = null;
  let reconnectTimer = null;

  function setConnState(state, text) {
    connDot.className = 'dot' + (state === 'connected' ? ' connected' : state === 'error' ? ' error' : '');
    connStatus.textContent = text;
  }

  function setControlMode(mode) {
    controlMode = mode;
    modeTiltBtn.classList.toggle('active', mode === 'tilt');
    modeStickBtn.classList.toggle('active', mode === 'stick');
    yokeHint.textContent = mode === 'tilt'
      ? 'Tilt Forward = Dive · Tilt Back = Climb · Lean = Bank (Tap horizon to level)'
      : 'Drag thumb anywhere on the horizon pad to steer — release to level wings';
    if (mode === 'stick') {
      sensorModeEl.textContent = 'Touch Stick';
    }
  }

  modeTiltBtn.addEventListener('click', () => setControlMode('tilt'));
  modeStickBtn.addEventListener('click', () => setControlMode('stick'));

  function connectWS() {
    if (reconnectTimer) {
      clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${proto}//${location.host}/ws?role=controller&device=${encodeURIComponent(deviceName)}&transport=${encodeURIComponent(transport)}`;
    setConnState('connecting', 'Connecting to simulator…');

    ws = new WebSocket(wsUrl);
    ws.onopen = () => setConnState('connected', `Connected (${transport.toUpperCase()})`);
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.type === 'pong') {
          pingBadge.textContent = `${Math.max(1, Math.round(performance.now() - msg.t))} ms`;
        } else if (msg.type === 'cmd' && msg.action === 'zero') {
          calibrateZero();
        }
      } catch {
        // ignore
      }
    };
    ws.onclose = () => {
      setConnState('error', 'Disconnected — retrying…');
      reconnectTimer = setTimeout(connectWS, 1500);
    };
    ws.onerror = () => setConnState('error', 'Connection error');
  }

  function sendCommand(action, extra = {}) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'cmd', action, ...extra }));
    }
  }

  function calibrateZero() {
    if (hasSensorData) qZero = qConj(qCurrent);
    smoothPitch = 0;
    smoothRoll = 0;
    stickX = 0;
    stickY = 0;
    if (navigator.vibrate) navigator.vibrate(25);
  }

  function computeAngles() {
    if (controlMode === 'stick') {
      let targetP = (invertPitch ? -stickY : stickY) * 35 * sensitivity;
      let targetR = stickX * 50 * sensitivity;
      targetP = clamp(targetP, -42, 42);
      targetR = clamp(targetR, -60, 60);
      smoothPitch += (targetP - smoothPitch) * 0.35;
      smoothRoll += (targetR - smoothRoll) * 0.35;
      return;
    }

    if (!hasSensorData) return;
    if (!qZero) qZero = qConj(qCurrent);
    const qRel = qMultiply(qZero, qCurrent);

    let pitchDeg = 0;
    let rollDeg = 0;
    if (gripMode === 'portrait') {
      const fwd = qRotateVec(qRel, [0, 1, 0]);
      const right = qRotateVec(qRel, [1, 0, 0]);
      const up = qRotateVec(qRel, [0, 0, 1]);
      pitchDeg = Math.asin(clamp(fwd[2], -1, 1)) * (180 / Math.PI);
      rollDeg = Math.atan2(-right[2], up[2]) * (180 / Math.PI);
    } else {
      const fwd = qRotateVec(qRel, [-1, 0, 0]);
      const right = qRotateVec(qRel, [0, 1, 0]);
      const up = qRotateVec(qRel, [0, 0, 1]);
      pitchDeg = Math.asin(clamp(fwd[2], -1, 1)) * (180 / Math.PI);
      rollDeg = Math.atan2(-right[2], up[2]) * (180 / Math.PI);
    }

    if (invertPitch) pitchDeg = -pitchDeg;
    pitchDeg = clamp(pitchDeg * sensitivity, -45, 45);
    rollDeg = clamp(rollDeg * sensitivity, -65, 65);

    const dz = 2.0;
    const pTarget = Math.abs(pitchDeg) < dz ? 0 : pitchDeg - Math.sign(pitchDeg) * dz;
    const rTarget = Math.abs(rollDeg) < dz ? 0 : rollDeg - Math.sign(rollDeg) * dz;
    smoothPitch += (pTarget - smoothPitch) * 0.3;
    smoothRoll += (rTarget - smoothRoll) * 0.3;
  }

  function drawHorizon(pitch, roll) {
    const w = horizonCanvas.width;
    const h = horizonCanvas.height;
    const cx = w / 2;
    const cy = h / 2;

    hctx.clearRect(0, 0, w, h);
    hctx.save();
    hctx.translate(cx, cy);
    hctx.rotate((-roll * Math.PI) / 180);

    const pitchPx = pitch * 2.2;
    hctx.fillStyle = '#0284c7';
    hctx.fillRect(-w, -h * 1.5 + pitchPx, w * 2, h * 1.5);
    hctx.fillStyle = '#4a3525';
    hctx.fillRect(-w, pitchPx, w * 2, h * 1.5);
    hctx.strokeStyle = '#ffffff';
    hctx.lineWidth = 2.5;
    hctx.beginPath();
    hctx.moveTo(-w, pitchPx);
    hctx.lineTo(w, pitchPx);
    hctx.stroke();

    hctx.strokeStyle = 'rgba(255,255,255,0.65)';
    hctx.lineWidth = 1.5;
    for (const deg of [-20, -10, 10, 20]) {
      const y = pitchPx - deg * 2.2;
      hctx.beginPath();
      hctx.moveTo(-36, y);
      hctx.lineTo(36, y);
      hctx.stroke();
    }
    hctx.restore();

    // Aircraft wings reticle
    hctx.strokeStyle = '#facc15';
    hctx.lineWidth = 3;
    hctx.beginPath();
    hctx.moveTo(cx - 42, cy);
    hctx.lineTo(cx - 14, cy);
    hctx.lineTo(cx, cy + 8);
    hctx.lineTo(cx + 14, cy);
    hctx.lineTo(cx + 42, cy);
    hctx.stroke();

    if (controlMode === 'stick') {
      // Draw virtual thumbstick ring & knob
      hctx.strokeStyle = 'rgba(255,255,255,0.35)';
      hctx.lineWidth = 2;
      hctx.beginPath();
      hctx.arc(cx, cy, 72, 0, Math.PI * 2);
      hctx.stroke();

      const kx = cx + stickX * 68;
      const ky = cy + stickY * 68;
      hctx.fillStyle = stickActive ? 'rgba(56, 189, 248, 0.9)' : 'rgba(255, 255, 255, 0.45)';
      hctx.beginPath();
      hctx.arc(kx, ky, 22, 0, Math.PI * 2);
      hctx.fill();
      hctx.strokeStyle = '#ffffff';
      hctx.lineWidth = 2;
      hctx.stroke();
    }

    if (paused) {
      hctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      hctx.fillRect(0, 0, w, h);
      hctx.fillStyle = '#fbbf24';
      hctx.font = 'bold 20px sans-serif';
      hctx.textAlign = 'center';
      hctx.fillText('PAUSED (HOLDING LEVEL)', cx, cy + 7);
    }
  }

  // Horizon touch interactions (Touch Stick drag OR tap to zero in Tilt Mode)
  function updateStickFromPointer(ev) {
    const rect = horizonCanvas.getBoundingClientRect();
    const nx = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
    const len = Math.hypot(nx, ny);
    const scale = len > 1 ? 1 / len : 1;
    stickX = clamp(nx * scale, -1, 1);
    stickY = clamp(ny * scale, -1, 1);
  }

  horizonCanvas.addEventListener('pointerdown', (ev) => {
    if (controlMode === 'tilt') {
      calibrateZero();
      return;
    }
    stickActive = true;
    horizonCanvas.setPointerCapture(ev.pointerId);
    updateStickFromPointer(ev);
  });
  horizonCanvas.addEventListener('pointermove', (ev) => {
    if (stickActive && controlMode === 'stick') updateStickFromPointer(ev);
  });
  const releaseStick = () => {
    stickActive = false;
    stickX = 0;
    stickY = 0;
  };
  horizonCanvas.addEventListener('pointerup', releaseStick);
  horizonCanvas.addEventListener('pointercancel', releaseStick);

  function startSensors() {
    if ('RelativeOrientationSensor' in window) {
      try {
        const sensor = new RelativeOrientationSensor({ frequency: 60, referenceFrame: 'device' });
        sensor.addEventListener('reading', () => {
          qCurrent = sensor.quaternion;
          hasSensorData = true;
          if (controlMode === 'tilt') sensorModeEl.textContent = 'Gyro Active';
          sensorWarning.hidden = true;
        });
        sensor.addEventListener('error', startDeviceOrientationFallback);
        sensor.start();
        return;
      } catch {
        // fallback below
      }
    }
    startDeviceOrientationFallback();
  }

  function startDeviceOrientationFallback() {
    const attach = () => {
      window.addEventListener('deviceorientation', (ev) => {
        if (ev.beta === null && ev.gamma === null) return;
        qCurrent = eulerZXYToQuat(ev.alpha, ev.beta, ev.gamma);
        hasSensorData = true;
        if (controlMode === 'tilt') sensorModeEl.textContent = 'Gyro Active';
        sensorWarning.hidden = true;
      });
    };

    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      sensorWarning.hidden = false;
      sensorWarningMsg.textContent = 'Tap "Enable Motion Access" or use On-Screen Stick above.';
      btnPerm.onclick = async () => {
        try {
          const res = await DeviceOrientationEvent.requestPermission();
          if (res === 'granted') {
            sensorWarning.hidden = true;
            attach();
          }
        } catch (err) {
          sensorWarningMsg.textContent = err.message;
        }
      };
    } else if ('DeviceOrientationEvent' in window) {
      attach();
      setTimeout(() => {
        if (!hasSensorData) {
          setControlMode('stick');
          sensorModeEl.textContent = 'Touch Stick';
          sensorWarning.hidden = false;
          sensorWarningMsg.textContent = !window.isSecureContext
            ? 'For phone tilt, open via HTTPS (Wi-Fi) or http://localhost (USB). Touch Stick works everywhere!'
            : 'No hardware gyro detected on this device — On-Screen Stick enabled automatically.';
          btnPerm.hidden = true;
        }
      }, 1500);
    } else {
      setControlMode('stick');
      sensorModeEl.textContent = 'Touch Stick';
    }
  }

  // 50Hz telemetry loop
  setInterval(() => {
    computeAngles();
    const outPitch = paused ? 0 : Number(smoothPitch.toFixed(2));
    const outRoll = paused ? 0 : Number(smoothRoll.toFixed(2));

    pitchEl.textContent = `${outPitch >= 0 ? '+' : ''}${Math.round(outPitch)}°`;
    rollEl.textContent = `${outRoll >= 0 ? '+' : ''}${Math.round(outRoll)}°`;
    drawHorizon(outPitch, outRoll);

    const readyToSend = controlMode === 'stick' || hasSensorData;
    if (ws && ws.readyState === WebSocket.OPEN && readyToSend) {
      ws.send(
        JSON.stringify({
          type: 'imu',
          pitch: outPitch,
          roll: outRoll,
          throttlePct,
          brake: braking,
          transport,
          device: deviceName,
          paused,
        })
      );
    }
  }, 20);

  setInterval(() => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'ping', t: performance.now() }));
    }
  }, 1000);

  function setThrottle(pct, notify = true) {
    throttlePct = clamp(Math.round(pct), -30, 100);
    throttleSlider.value = String(throttlePct);
    throttleVal.textContent = throttlePct < 0
      ? `${throttlePct}% (Reverse)`
      : throttlePct === 0
      ? '0% (Stop)'
      : throttlePct === 22
      ? '22% (Taxi)'
      : throttlePct === 65
      ? '65% (Cruise)'
      : throttlePct === 100
      ? '100% (MAX)'
      : `${throttlePct}%`;
    document.querySelectorAll('.throttle-presets .preset-btn').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.t) === throttlePct);
    });
    if (notify) {
      sendCommand('throttle', { value: throttlePct });
    }
  }

  document.querySelectorAll('.throttle-presets .preset-btn').forEach((b) => {
    b.addEventListener('click', () => setThrottle(Number(b.dataset.t)));
  });
  throttleSlider.addEventListener('input', () => setThrottle(Number(throttleSlider.value)));

  document.querySelectorAll('.sens-presets .preset-btn').forEach((b) => {
    b.addEventListener('click', () => {
      sensitivity = Number(b.dataset.s);
      sensVal.textContent = `${b.dataset.label} (${sensitivity.toFixed(1)}×)`;
      document.querySelectorAll('.sens-presets .preset-btn').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
    });
  });

  btnZero.addEventListener('click', calibrateZero);
  btnBrake.addEventListener('pointerdown', () => {
    braking = true;
    btnBrake.classList.add('active');
  });
  const stopBrake = () => {
    braking = false;
    btnBrake.classList.remove('active');
  };
  btnBrake.addEventListener('pointerup', stopBrake);
  btnBrake.addEventListener('pointercancel', stopBrake);
  btnBrake.addEventListener('pointerleave', stopBrake);

  btnPause.addEventListener('click', () => {
    paused = !paused;
    btnPause.textContent = paused ? 'RESUME' : 'PAUSE';
    btnPause.classList.toggle('paused', paused);
  });

  btnGrip.addEventListener('click', () => {
    gripMode = gripMode === 'portrait' ? 'landscape' : 'portrait';
    btnGrip.textContent = `Grip: ${gripMode === 'portrait' ? 'Portrait' : 'Landscape'}`;
    calibrateZero();
  });

  btnInvert.addEventListener('click', () => {
    invertPitch = !invertPitch;
    btnInvert.textContent = `Invert: ${invertPitch ? 'On' : 'Off'}`;
    btnInvert.classList.toggle('active', invertPitch);
  });

  btnAircraft.addEventListener('click', () => sendCommand('aircraft'));
  btnPushback.addEventListener('click', () => {
    setThrottle(0, false);
    sendCommand('pushback');
  });
  btnGear.addEventListener('click', () => sendCommand('gear'));
  btnFlaps.addEventListener('click', () => sendCommand('flaps'));
  btnTime.addEventListener('click', () => sendCommand('time'));
  btnWeather.addEventListener('click', () => sendCommand('weather'));
  btnView.addEventListener('click', () => sendCommand('view'));
  btnReset.addEventListener('click', () => {
    setThrottle(0, false);
    sendCommand('reset');
  });

  async function requestWakeLock() {
    try {
      if ('wakeLock' in navigator) await navigator.wakeLock.request('screen');
    } catch {
      // ignore
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') requestWakeLock();
  });

  requestWakeLock();
  connectWS();
  startSensors();
})();
