"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Procedural ambient audio (rain + occasional typing) via Web Audio API.
 * Default off; no external audio files required.
 */
export function useAmbientAudio() {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ rainGain: GainNode; typingTimer: ReturnType<typeof setInterval> | null } | null>(null);

  const stop = useCallback(() => {
    if (nodesRef.current?.typingTimer) {
      clearInterval(nodesRef.current.typingTimer);
    }
    nodesRef.current = null;
    if (ctxRef.current) {
      void ctxRef.current.close();
      ctxRef.current = null;
    }
  }, []);

  const start = useCallback(async () => {
    stop();

    const ctx = new AudioContext();
    await ctx.resume();
    ctxRef.current = ctx;

    // Rain: filtered noise loop
    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    }

    const rainSource = ctx.createBufferSource();
    rainSource.buffer = buffer;
    rainSource.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = "bandpass";
    rainFilter.frequency.value = 800;
    rainFilter.Q.value = 0.4;

    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.08;

    rainSource.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(ctx.destination);
    rainSource.start();

    // Typing: occasional short clicks
    const playKey = () => {
      const osc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = 800 + Math.random() * 400;
      clickGain.gain.setValueAtTime(0.015, ctx.currentTime);
      clickGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      osc.connect(clickGain);
      clickGain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    };

    const typingTimer = setInterval(() => {
      const bursts = 1 + Math.floor(Math.random() * 4);
      for (let i = 0; i < bursts; i++) {
        setTimeout(playKey, i * (40 + Math.random() * 80));
      }
    }, 2000 + Math.random() * 3000);

    nodesRef.current = { rainGain, typingTimer };
  }, [stop]);

  const toggle = useCallback(() => {
    setEnabled((prev) => !prev);
  }, []);

  useEffect(() => {
    if (enabled) {
      void start();
    } else {
      stop();
    }
    return stop;
  }, [enabled, start, stop]);

  return { enabled, toggle, setEnabled };
}
