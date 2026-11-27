'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [volume, setVolume] = useState(0.25);
  const [isMuted, setIsMuted] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);

  const stopSynth = useCallback(() => {
    oscsRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    oscsRef.current = [];
  }, []);

  const startSynth = useCallback(() => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    stopSynth();

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime((isMuted ? 0 : volume) * 0.14 + 0.0001, ctx.currentTime + 0.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(380, ctx.currentTime);

    filter.connect(master);
    master.connect(ctx.destination);
    masterGainRef.current = master;

    const freqs = [65.41, 98.0, 146.83, 196.0];
    oscsRef.current = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime((idx - 1.5) * 4, ctx.currentTime);
      osc.connect(filter);
      osc.start();
      return osc;
    });
  }, [isMuted, stopSynth, volume]);

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      const target = isPlaying && !isMuted ? volume * 0.14 : 0.0001;
      masterGainRef.current.gain.setTargetAtTime(target, audioCtxRef.current.currentTime, 0.15);
    }
  }, [volume, isMuted, isPlaying]);

  useEffect(() => {
    return () => {
      stopSynth();
      audioCtxRef.current?.close().catch(() => {});
    };
  }, [stopSynth]);

  const togglePlay = () => {
    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
    } else {
      startSynth();
      setIsPlaying(true);
    }
  };

  return (
    <div
      className="music-player"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 55,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, x: 16, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 16, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="card-glass-blur"
            style={{
              padding: '10px 14px',
              borderRadius: 'var(--radius-pill)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', minWidth: 96 }}>
              <span style={{ fontFamily: 'var(--font-ui)', fontWeight: 500, fontSize: 12, color: 'var(--color-fg)' }}>
                Obsidian Drone
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C084FC' }}>
                {isPlaying ? 'Synthesizing' : 'Ambient'}
              </span>
            </div>

            <button
              onClick={() => setIsMuted(!isMuted)}
              aria-label={isMuted ? 'Unmute ambient audio' : 'Mute ambient audio'}
              style={{ color: 'var(--color-fg-muted)', display: 'flex', padding: 4 }}
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                setIsMuted(false);
              }}
              aria-label="Ambient volume"
              style={{ width: 64, accentColor: '#8B5CF6', cursor: 'pointer' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause ambient sound' : 'Play ambient sound'}
        title={isPlaying ? 'Pause ambient sound' : 'Play ambient sound'}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: 'rgba(10, 10, 16, 0.88)',
          backdropFilter: 'blur(12px)',
          border: `1px solid ${isPlaying ? '#A855F7' : 'rgba(255, 255, 255, 0.16)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: isPlaying ? '#C084FC' : 'var(--color-fg)',
          boxShadow: isPlaying ? '0 0 22px rgba(124, 58, 237, 0.4)' : 'var(--shadow-md)',
        }}
      >
        {isPlaying ? <Pause size={17} /> : <Play size={17} style={{ marginLeft: 2 }} />}
      </motion.button>
    </div>
  );
}
