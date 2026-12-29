"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import QRCode from "qrcode";

const DotLottieReact = dynamic(
  () => import("@lottiefiles/dotlottie-react").then((module) => module.DotLottieReact),
  { ssr: false },
);

type Variant = "classic" | "mint" | "girls";
type MicStatus = "idle" | "requesting" | "tap" | "calibrating" | "listening" | "error" | "unavailable";

const variantImages: Record<Variant, string> = {
  classic: "/cigarette-real.png",
  mint: "/cigarette-mint.png",
  girls: "/cigarette-girls.png",
};

const variantChoices = [
  { id: "mint", label: "Mint", thumbnail: "/mint-real-pack.webp" },
  { id: "girls", label: "Girls flavour", thumbnail: "/girls-real-pack.jpg" },
] as const;

const upiPaymentUrl = "upi://pay?pa=vivo7281%40ptyes&pn=Digi%20Fuk&am=5.00&cu=INR&tn=Digi%20Fuk%20digital%20flavour%20unlock";

function Cigarette({ burning, smoking, variant }: { burning: boolean; smoking: boolean; variant: Variant }) {
  return (
    <svg
      className={`cigarette-art${burning ? " is-burning" : ""}${smoking ? " is-smoking" : ""}`}
      viewBox="0 0 1160 390"
      role="img"
      aria-label={`${variant} cigarette`}
    >
      <defs>
        <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#aaa096" />
          <stop offset=".12" stopColor="#eee8de" />
          <stop offset=".39" stopColor="#fffdf5" />
          <stop offset=".7" stopColor="#e8e0d5" />
          <stop offset="1" stopColor="#a99f96" />
        </linearGradient>
        <linearGradient id="filter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#69452c" />
          <stop offset=".16" stopColor="#bb8753" />
          <stop offset=".46" stopColor="#dca771" />
          <stop offset=".77" stopColor="#bc7d48" />
          <stop offset="1" stopColor="#64432c" />
        </linearGradient>
        <linearGradient id="ash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4c4643" />
          <stop offset=".28" stopColor="#9b9690" />
          <stop offset=".56" stopColor="#c0bbb2" />
          <stop offset="1" stopColor="#504843" />
        </linearGradient>
        <radialGradient id="ember" cx="60%" cy="50%" r="72%">
          <stop offset="0" stopColor="#fff6bd" />
          <stop offset=".27" stopColor="#ffa449" />
          <stop offset=".63" stopColor="#ef4d24" />
          <stop offset="1" stopColor="#57231a" />
        </radialGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#f66a31" stopOpacity=".7" />
          <stop offset=".45" stopColor="#eb4e25" stopOpacity=".25" />
          <stop offset="1" stopColor="#eb4e25" stopOpacity="0" />
        </radialGradient>
        <pattern id="flecks" width="16" height="13" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="4" r=".7" fill="#4c3022" opacity=".23" />
          <circle cx="12" cy="2" r=".6" fill="#fff1d6" opacity=".47" />
          <circle cx="8" cy="10" r=".85" fill="#4c3022" opacity=".22" />
          <path d="M4 11h3" stroke="#553a2b" opacity=".2" strokeWidth=".5" />
        </pattern>
        <pattern id="fibers" width="38" height="23" patternUnits="userSpaceOnUse">
          <path d="M2 5h14M22 16h11M19 2h5" stroke="#91877e" opacity=".13" strokeWidth=".65" />
        </pattern>
        <filter id="fineGrain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".24" numOctaves="3" seed="11" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <clipPath id="paperClip"><path d="M381 157h669v91H381z" /></clipPath>
        <clipPath id="ashClip"><path d="M1050 158h18c16 0 27 13 27 45s-11 45-27 45h-18z" /></clipPath>
        <filter id="softBlur"><feGaussianBlur stdDeviation="15" /></filter>
        <filter id="shadowBlur"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>

      <ellipse cx="579" cy="307" rx="486" ry="21" fill="#050403" opacity=".5" filter="url(#shadowBlur)" />
      <ellipse className="ember-bloom" cx="1080" cy="207" rx="106" ry="104" fill="url(#halo)" />

      <g className="smoke-group" fill="none" stroke="#eee6dc" strokeLinecap="round">
        <path className="smoke smoke-one" d="M1085 201c26-22 36 22 65-2 21-17 39 13 67-5 17-12 31 3 47-5" />
        <path className="smoke smoke-two" d="M1085 204c25 18 42-19 70 4 22 17 43-16 70 3 18 12 31-5 45 0" />
        <path className="smoke smoke-three" d="M1083 199c23-5 35-30 63-11 24 16 37-21 63-5 17 11 32-9 50-3" />
        <path className="smoke smoke-four" d="M1084 206c26 6 37 30 64 13 22-14 41 20 67 8 17-9 31 13 47 5" />
      </g>

      <g className="cigarette-body">
        <rect x="82" y="157" width="299" height="91" rx="44" fill="url(#filter)" />
        <rect x="82" y="157" width="299" height="91" rx="44" fill="url(#flecks)" />
        <ellipse cx="86" cy="202.5" rx="9" ry="43" fill="#7c5334" />
        <ellipse cx="84" cy="202.5" rx="4.5" ry="38" fill="#c99d6e" opacity=".5" />
        <path d="M369 157h13v91h-13z" fill="#644c39" opacity=".7" />
        <path d="M374 157h3v91h-3z" fill="#ead0ad" opacity=".58" />

        <path d="M381 157h669v91H381z" fill="url(#paper)" />
        <path d="M381 157h669v91H381z" fill="url(#fibers)" />
        <path d="M381 157h669v91H381z" filter="url(#fineGrain)" clipPath="url(#paperClip)" opacity=".075" />
        <path d="M382 160h667" stroke="#fffaf1" opacity=".68" strokeWidth="2" />
        <path d="M382 242h667" stroke="#897c72" opacity=".3" strokeWidth="2" />
        <path d="M1013 159v87" stroke="#baa995" opacity=".2" />

        <path d="M1050 158h18c16 0 27 13 27 45s-11 45-27 45h-18z" fill="url(#ash)" />
        <path d="M1050 158h18c16 0 27 13 27 45s-11 45-27 45h-18z" filter="url(#fineGrain)" clipPath="url(#ashClip)" opacity=".24" />
        <path d="M1052 166c9 2 11 8 17 9m-12 29 17 3m-16 25 10-5" stroke="#e9dfd3" opacity=".38" strokeWidth="2" />
        <path d="M1062 158c8 4 5 14 12 17m-7 60 9-5" stroke="#3d3934" opacity=".35" strokeWidth="3" />
        <ellipse cx="1092" cy="203" rx="7" ry="42" fill="#28231f" />
        <ellipse className="ember-core" cx="1093" cy="203" rx="7" ry="40" fill="url(#ember)" />
        <ellipse cx="1095" cy="203" rx="2" ry="30" fill="#e8d2b6" opacity=".15" />
      </g>

      <image href={variantImages[variant]} x="65" y="28" width="1045" height="333" preserveAspectRatio="none" />
      <ellipse className="ember-core" cx="1080" cy="202" rx="7" ry="37" fill="url(#ember)" />

      <g className="flame-group">
        <ellipse cx="1091" cy="202" rx="92" ry="96" fill="url(#halo)" />
        <path className="flame flame-outer" d="M1085 187c19-11 37-4 61 16-25 22-43 29-61 16-13-10-13-23 0-32Z" fill="#f14c23" />
        <path className="flame flame-inner" d="M1093 196c12-6 24-1 39 7-17 11-29 15-39 8-7-5-7-10 0-15Z" fill="#ffcb75" />
        <circle className="spark spark-one" cx="1139" cy="190" r="2.5" fill="#ffd288" />
        <circle className="spark spark-two" cx="1132" cy="212" r="1.9" fill="#ff9a4d" />
        <circle className="spark spark-three" cx="1151" cy="199" r="1.5" fill="#ffe5ad" />
      </g>
    </svg>
  );
}

export default function Home() {
  const [burning, setBurning] = useState(false);
  const [smoking, setSmoking] = useState(false);
  const [showStageVideo, setShowStageVideo] = useState(false);
  const variant: Variant = "classic";
  const [unlockOpen, setUnlockOpen] = useState(false);
  const [shareFallbackUrl, setShareFallbackUrl] = useState("");
  const [shareFeedback, setShareFeedback] = useState("");
  const [qrData, setQrData] = useState("");
  const [qrError, setQrError] = useState(false);
  const [micStatus, setMicStatus] = useState<MicStatus>("idle");
  const [intensity, setIntensity] = useState(0);
  const micStartingRef = useRef(false);
  const micRequestIdRef = useRef(0);
  const micStreamRef = useRef<MediaStream | null>(null);
  const micContextRef = useRef<AudioContext | null>(null);
  const soundContextRef = useRef<AudioContext | null>(null);
  const animationRef = useRef<number | null>(null);
  const emberTimerRef = useRef<number | null>(null);
  const smokeTimerRef = useRef<number | null>(null);
  const lastSparkRef = useRef(-1000);

  const stopMic = useCallback(() => {
    micRequestIdRef.current++;
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
    micStreamRef.current?.getTracks().forEach((track) => track.stop());
    micStreamRef.current = null;
    void micContextRef.current?.close();
    micContextRef.current = null;
    micStartingRef.current = false;
  }, []);

  useEffect(() => {
    if (!unlockOpen) return;
    let cancelled = false;
    setQrData("");
    setQrError(false);
    void QRCode.toDataURL(upiPaymentUrl, { width: 220, margin: 2, errorCorrectionLevel: "M" })
      .then((url) => { if (!cancelled) setQrData(url); })
      .catch(() => { if (!cancelled) setQrError(true); });
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setUnlockOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => { cancelled = true; window.removeEventListener("keydown", closeOnEscape); };
  }, [unlockOpen]);

  useEffect(() => {
    if (!shareFeedback) return;
    const timeout = window.setTimeout(() => setShareFeedback(""), 3000);
    return () => window.clearTimeout(timeout);
  }, [shareFeedback]);

  const playSparkSound = useCallback(() => {
    try {
      const context = soundContextRef.current ?? new AudioContext();
      soundContextRef.current = context;
      if (context.state === "suspended") void context.resume();
      const start = context.currentTime;
      const duration = 0.38;
      const buffer = context.createBuffer(1, Math.floor(context.sampleRate * duration), context.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

      const noise = context.createBufferSource();
      noise.buffer = buffer;
      const filter = context.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1850, start);
      filter.frequency.exponentialRampToValueAtTime(820, start + duration);
      filter.Q.value = 0.55;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.022, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      noise.connect(filter).connect(gain).connect(context.destination);
      noise.start(start);
      noise.stop(start + duration);
      noise.onended = () => { noise.disconnect(); filter.disconnect(); gain.disconnect(); };

      const crackle = context.createOscillator();
      const crackleGain = context.createGain();
      crackle.type = "triangle";
      crackle.frequency.setValueAtTime(940, start);
      crackle.frequency.exponentialRampToValueAtTime(170, start + 0.11);
      crackleGain.gain.setValueAtTime(0.006, start);
      crackleGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);
      crackle.connect(crackleGain).connect(context.destination);
      crackle.start(start);
      crackle.stop(start + 0.12);
      crackle.onended = () => { crackle.disconnect(); crackleGain.disconnect(); };
    } catch {
      // The visual effect still works if browser audio output is unavailable.
    }
  }, []);

  const spark = useCallback((strength = 0.65) => {
    const now = performance.now();
    setBurning(true);
    setSmoking(true);
    if (emberTimerRef.current !== null) window.clearTimeout(emberTimerRef.current);
    if (smokeTimerRef.current !== null) window.clearTimeout(smokeTimerRef.current);
    emberTimerRef.current = window.setTimeout(() => { setBurning(false); setIntensity(0); }, 1650);
    smokeTimerRef.current = window.setTimeout(() => setSmoking(false), 4200);
    if (now - lastSparkRef.current > Math.max(320, 920 - strength * 600)) {
      lastSparkRef.current = now;
      playSparkSound();
    }
  }, [playSparkSound]);

  const startMic = useCallback(async () => {
    if (micStreamRef.current) {
      void micContextRef.current?.resume().catch(() => {});
      return;
    }
    if (micStartingRef.current) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicStatus("unavailable");
      return;
    }
    micStartingRef.current = true;
    const requestId = ++micRequestIdRef.current;
    setMicStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: true },
      });
      if (requestId !== micRequestIdRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      micStreamRef.current = stream;
      const context = new AudioContext();
      micContextRef.current = context;
      void context.resume().catch(() => {});
      const source = context.createMediaStreamSource(stream);
      const analyser = context.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.5;
      source.connect(analyser);
      const waveform = new Float32Array(analyser.fftSize);
      const spectrum = new Uint8Array(analyser.frequencyBinCount);
      let calibrationStart = performance.now();
      let wasRunning = false;
      let baseline = 0.006;
      let total = 0;
      let count = 0;
      let sustained = 0;
      let previous = calibrationStart;
      let heat = 0;
      let lastHeatUpdate = 0;

      const read = (now: number) => {
        if (context.state !== "running") {
          setMicStatus("tap");
          previous = now;
          animationRef.current = requestAnimationFrame(read);
          return;
        }
        if (!wasRunning) {
          wasRunning = true;
          calibrationStart = now;
          setMicStatus("calibrating");
        }
        analyser.getFloatTimeDomainData(waveform);
        analyser.getByteFrequencyData(spectrum);
        let squareSum = 0;
        for (let i = 0; i < waveform.length; i++) squareSum += waveform[i] * waveform[i];
        const rms = Math.sqrt(squareSum / waveform.length);
        const binHz = context.sampleRate / analyser.fftSize;
        const first = Math.max(1, Math.floor(1800 / binHz));
        const last = Math.min(spectrum.length - 1, Math.floor(6800 / binHz));
        let hissSum = 0;
        for (let i = first; i <= last; i++) hissSum += spectrum[i];
        const hiss = hissSum / Math.max(1, last - first + 1) / 255;
        const energy = rms * 0.55 + hiss * 0.45;
        const elapsed = Math.min(80, now - previous);
        previous = now;

        if (now - calibrationStart < 1200) {
          total += energy;
          count++;
        } else {
          if (count > 0) {
            baseline = Math.max(0.002, total / count);
            count = 0;
            setMicStatus("listening");
          }
          const threshold = Math.max(0.012, baseline * 1.63);
          const targetHeat = Math.max(0, Math.min(1, (energy / threshold - 0.65) / 1.8));
          heat = heat * 0.76 + targetHeat * 0.24;
          if (now - lastHeatUpdate > 45) {
            setIntensity(Math.round(heat * 100) / 100);
            lastHeatUpdate = now;
          }
          if (energy > threshold) {
            sustained += elapsed;
            if (sustained > 115) {
              spark(heat);
              sustained = 35;
            }
          } else {
            sustained = Math.max(0, sustained - elapsed * 2);
            baseline = baseline * 0.995 + energy * 0.005;
          }
        }
        animationRef.current = requestAnimationFrame(read);
      };
      animationRef.current = requestAnimationFrame(read);
      stream.getAudioTracks()[0]?.addEventListener("ended", () => { stopMic(); setMicStatus("idle"); }, { once: true });
    } catch {
      if (requestId === micRequestIdRef.current) {
        stopMic();
        setMicStatus("error");
      }
    } finally {
      if (requestId === micRequestIdRef.current) micStartingRef.current = false;
    }
  }, [spark, stopMic]);

  useEffect(() => {
    const pauseWhenHidden = () => { if (document.hidden) { stopMic(); setMicStatus("idle"); setIntensity(0); } };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      stopMic();
      if (emberTimerRef.current !== null) window.clearTimeout(emberTimerRef.current);
      if (smokeTimerRef.current !== null) window.clearTimeout(smokeTimerRef.current);
      void soundContextRef.current?.close();
    };
  }, [stopMic]);

  useEffect(() => {
    if (window.matchMedia("(max-width: 700px)").matches) void startMic();
  }, [startMic]);

  const activate = () => {
    setIntensity(0.65);
    spark(0.65);
    void startMic();
  };

  const handleMicButton = () => {
    if (micStatus === "listening" || micStatus === "calibrating") {
      stopMic();
      setMicStatus("idle");
      setIntensity(0);
    } else {
      playSparkSound();
      void micContextRef.current?.resume().catch(() => {});
      void startMic();
    }
  };

  const micLabel = micStatus === "listening" ? "MIC ON" : micStatus === "requesting" ? "ALLOW MIC" : micStatus === "calibrating" ? "CALIBRATING" : micStatus === "tap" ? "TAP TO START" : micStatus === "unavailable" ? "HTTPS FOR MIC" : "ENABLE MIC";
  const chooseVariant = () => setUnlockOpen(true);
  const shareGift = async () => {
    const giftUrl = new URL("/", window.location.origin);
    giftUrl.searchParams.set("gift", "1");
    giftUrl.searchParams.set("card", "box");
    giftUrl.searchParams.set("utm_source", "friend_share");
    giftUrl.searchParams.set("utm_medium", "share");
    giftUrl.searchParams.set("utm_campaign", "gift_sutta");
    const url = giftUrl.toString();
    setShareFeedback("");
    setShareFallbackUrl("");

    if (navigator.share) {
      try {
        await navigator.share({
          title: "A digital sutta for you | Digi Fuk",
          text: "A friend sent you a digital sutta. Open it and tap to light it.",
          url,
        });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setShareFeedback("Gift link copied");
    } catch {
      setShareFallbackUrl(url);
    }
  };
  const visualStyle = {
    "--burn-speed": `${Math.max(0.16, 0.65 - intensity * 0.49).toFixed(2)}s`,
    "--smoke-speed": `${Math.max(1.15, 3.7 - intensity * 2.55).toFixed(2)}s`,
    "--spark-speed": `${Math.max(0.45, 1.1 - intensity * 0.65).toFixed(2)}s`,
    "--fire-opacity": `${Math.min(1, 0.55 + intensity * 0.45)}`,
  } as React.CSSProperties;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  };

  return (
    <main className={`scene theme-${variant}${showStageVideo ? " video-playing" : ""}`} style={visualStyle} onContextMenu={(event) => event.preventDefault()} onDragStart={(event) => event.preventDefault()}>
      {showStageVideo && <video
        className="scene-video"
        src="/320757_medium.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        onContextMenu={(event) => event.preventDefault()}
        onDragStart={(event) => event.preventDefault()}
      />}
      <div className="atmosphere" />
      <div className="floor-shadow" />
      <button className={`mic-access mic-${micStatus}`} type="button" onClick={handleMicButton} disabled={micStatus === "requesting"} aria-label={micStatus === "listening" ? "Turn off microphone" : "Enable microphone"}>
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3" stroke="currentColor" strokeWidth="1.8" /><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4m-4 0h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        <span>{micLabel}</span>
      </button>
      <div
        className={`cigarette-holder${showStageVideo ? " video-active" : ""}`}
        tabIndex={showStageVideo ? -1 : 0}
        role={showStageVideo ? undefined : "button"}
        aria-label={showStageVideo ? undefined : "Upright cigarette. Tap to glow and enable microphone."}
        onPointerDown={showStageVideo ? undefined : activate}
        onKeyDown={showStageVideo ? undefined : handleKeyDown}
      >
        {!showStageVideo && <Cigarette burning={burning} smoking={smoking} variant={variant} />}
      </div>
      <div className="variant-stack" role="group" aria-label="Choose cigarette variety">
        <button
          className={`variant-choice variant-free${showStageVideo ? "" : " selected"}`}
          type="button"
          aria-label="Show free cigarette"
          aria-pressed={!showStageVideo}
          onClick={() => setShowStageVideo(false)}
        >
          <span className="variant-thumbnail"><Image src={variantImages.classic} alt="" width={82} height={82} draggable={false} /></span>
          <span className="variant-caption">Free</span>
        </button>
        {variantChoices.map((item) => (
          <button
            key={item.id}
            className={`variant-choice variant-${item.id} locked`}
            type="button"
            aria-label={`Unlock ${item.label} for ₹5`}
            onClick={chooseVariant}
          >
            <span className="variant-thumbnail"><Image src={item.thumbnail} alt="" width={82} height={82} draggable={false} /><span className="variant-lock" aria-hidden="true"><svg viewBox="0 0 24 24" width="13" height="13" fill="none"><rect x="5" y="10" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span></span>
            <span className="variant-caption">{item.label}</span>
          </button>
        ))}
        <button className="variant-video-trigger" type="button" onClick={() => setShowStageVideo((current) => !current)} aria-label={showStageVideo ? "Show cigarette in the main scene" : "Show video in the main scene"} aria-pressed={showStageVideo}>
          <video
            className="variant-video"
            src="/320757_medium.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onContextMenu={(event) => event.preventDefault()}
            onDragStart={(event) => event.preventDefault()}
          />
        </button>
      </div>
      <button className="gift-share" type="button" onClick={() => void shareGift()} aria-label="Gift sutta to your friend">
        <DotLottieReact src="/referral-gift.lottie" autoplay loop className="gift-animation" aria-hidden="true" />
        <span>Gift sutta to your friend</span>
      </button>
      {shareFeedback && <div className="gift-feedback" role="status">{shareFeedback}</div>}
      {shareFallbackUrl && <div className="gift-fallback"><label htmlFor="gift-link">Copy this gift link</label><input id="gift-link" readOnly value={shareFallbackUrl} onFocus={(event) => event.currentTarget.select()} /><button type="button" onClick={() => setShareFallbackUrl("")} aria-label="Close gift link">×</button></div>}
      {unlockOpen && <>
        <div className="unlock-backdrop" onClick={() => setUnlockOpen(false)} />
        <section className="unlock-sheet" role="dialog" aria-modal="true" aria-labelledby="unlock-title" aria-describedby="unlock-description">
          <button className="unlock-close" type="button" aria-label="Close" onClick={() => setUnlockOpen(false)}>×</button>
          <span className="unlock-eyebrow">DIGI FUK · DIGITAL EXPERIENCE</span>
          <h2 id="unlock-title">Unlock both flavours <span>for ₹5</span></h2>
          <p id="unlock-description">A digital pause to breathe and ride out a craving. This payment is for the on-screen experience only; no physical product is delivered.</p>
          <div className="unlock-payment">
            <div className="unlock-qr">{qrData ? <Image src={qrData} alt="UPI QR code to pay ₹5 to vivo7281@ptyes" width={196} height={196} unoptimized /> : <span>{qrError ? "QR unavailable" : "Loading QR…"}</span>}</div>
            <div className="unlock-payee"><strong>₹5.00</strong><span>UPI ID: vivo7281@ptyes</span><small>Check the recipient in your UPI app before paying.</small></div>
          </div>
          <a className="unlock-buy" href={upiPaymentUrl}>Buy now · Open UPI app</a>
          <p className="unlock-note">Payment is not automatically verified in this demo.</p>
        </section>
      </>}
    </main>
  );
}
