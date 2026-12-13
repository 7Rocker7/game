/**
 * Procedural Web Audio Aviation Sound Engine (zero external audio files).
 * Generates turbine/propeller thrust, airflow rush, gear/flap mechanics, and touchdown chirp.
 */
window.PTFSSound = (() => {
  let ctx = null;
  let master = null;
  let turbineOsc = null;
  let turbineGain = null;
  let rumbleGain = null;
  let windGain = null;
  let windFilter = null;
  let rainGain = null;
  let enabled = true;
  let started = false;

  function init() {
    if (started || !enabled) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0.22;
      master.connect(ctx.destination);

      // Turbine / Prop tone
      turbineOsc = ctx.createOscillator();
      turbineOsc.type = 'sawtooth';
      turbineOsc.frequency.value = 110;
      const turbFilter = ctx.createBiquadFilter();
      turbFilter.type = 'lowpass';
      turbFilter.frequency.value = 420;
      turbineGain = ctx.createGain();
      turbineGain.gain.value = 0.02;
      turbineOsc.connect(turbFilter);
      turbFilter.connect(turbineGain);
      turbineGain.connect(master);
      turbineOsc.start();

      // White noise buffer for jet rumble & wind rush
      const bufSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      const rumbleSrc = ctx.createBufferSource();
      rumbleSrc.buffer = noiseBuf;
      rumbleSrc.loop = true;
      const rumbleFilter = ctx.createBiquadFilter();
      rumbleFilter.type = 'lowpass';
      rumbleFilter.frequency.value = 180;
      rumbleGain = ctx.createGain();
      rumbleGain.gain.value = 0.03;
      rumbleSrc.connect(rumbleFilter);
      rumbleFilter.connect(rumbleGain);
      rumbleGain.connect(master);
      rumbleSrc.start();

      const windSrc = ctx.createBufferSource();
      windSrc.buffer = noiseBuf;
      windSrc.loop = true;
      windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 700;
      windFilter.Q.value = 0.9;
      windGain = ctx.createGain();
      windGain.gain.value = 0.01;
      windSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(master);
      windSrc.start();

      const rainSrc = ctx.createBufferSource();
      rainSrc.buffer = noiseBuf;
      rainSrc.loop = true;
      const rainFilter = ctx.createBiquadFilter();
      rainFilter.type = 'bandpass';
      rainFilter.frequency.value = 2400;
      rainFilter.Q.value = 0.65;
      rainGain = ctx.createGain();
      rainGain.gain.value = 0.0;
      rainSrc.connect(rainFilter);
      rainFilter.connect(rainGain);
      rainGain.connect(master);
      rainSrc.start();

      started = true;
    } catch {
      // ignore autoplay block
    }
  }

  function unlock() {
    if (!enabled) return;
    if (!started) init();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function setEnabled(on) {
    enabled = Boolean(on);
    if (master && ctx) {
      master.gain.setTargetAtTime(enabled ? 0.22 : 0.0, ctx.currentTime, 0.08);
    }
    if (enabled) unlock();
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  function update({ throttleFrac, speedKt, isProp, onGround, rainIntensity = 0 }) {
    if (!started || !ctx || !enabled) return;
    const now = ctx.currentTime;
    const thr = Math.max(0, Math.min(1.2, Math.abs(throttleFrac)));
    const spd = Math.max(0, Math.min(1, speedKt / 360));

    const baseFreq = isProp ? 46 + thr * 68 : 135 + thr * 240;
    turbineOsc.frequency.setTargetAtTime(baseFreq, now, 0.08);
    turbineGain.gain.setTargetAtTime(0.025 + thr * 0.14, now, 0.1);
    rumbleGain.gain.setTargetAtTime(0.04 + thr * 0.26 + (onGround && speedKt > 10 ? 0.08 : 0), now, 0.1);
    windFilter.frequency.setTargetAtTime(380 + spd * 1100, now, 0.1);
    windGain.gain.setTargetAtTime(spd * 0.22, now, 0.1);
    if (rainGain) {
      rainGain.gain.setTargetAtTime(Math.max(0, Math.min(1, rainIntensity)) * 0.14, now, 0.2);
    }
  }

  function playBeep(freq = 660, dur = 0.09, type = 'sine', vol = 0.18) {
    if (!started || !ctx || !enabled) return;
    try {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(vol, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(g);
      g.connect(master);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch {
      // ignore
    }
  }

  function playGear() {
    playBeep(140, 0.16, 'triangle', 0.25);
  }

  function playFlaps() {
    playBeep(320, 0.11, 'sine', 0.14);
  }

  function playTouchdown() {
    playBeep(190, 0.14, 'sawtooth', 0.22);
    setTimeout(() => playBeep(95, 0.18, 'triangle', 0.24), 45);
  }

  function playCoin() {
    playBeep(988, 0.08, 'sine', 0.18);
    setTimeout(() => playBeep(1319, 0.14, 'sine', 0.2), 65);
  }

  function playRing() {
    playBeep(659, 0.09, 'triangle', 0.16);
    setTimeout(() => playBeep(880, 0.15, 'triangle', 0.18), 75);
  }

  function playMissionComplete() {
    playBeep(523, 0.12, 'triangle', 0.2);
    setTimeout(() => playBeep(659, 0.12, 'triangle', 0.2), 110);
    setTimeout(() => playBeep(784, 0.14, 'triangle', 0.22), 220);
    setTimeout(() => playBeep(1047, 0.32, 'sine', 0.24), 340);
  }

  return {
    unlock,
    setEnabled,
    isEnabled,
    update,
    playGear,
    playFlaps,
    playTouchdown,
    playCoin,
    playRing,
    playMissionComplete,
  };
})();
