import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

/**
 * 52 varied, high-velocity boot log lines referencing Rajat Mitra's real
 * robotics, AI/ML, IoT, Unreal Engine 5, Blender, and frontend architecture.
 */
const BOOT_LINES = [
  { ts: '00.012', kind: 'cmd', text: 'root@RM-CORE:~# ./init_uplink --protocol=cobalt-v4 --stealth' },
  { ts: '00.024', kind: 'dim', text: '[BIOS] RM-X76 Neural Kernel v4.2.0-kalyani (x86_64/ARM64 hybrid)' },
  { ts: '00.039', kind: 'hex', text: '0x7FFE8A10 :: 4D 5A 90 00 03 00 00 00  |  ALLOC_KERNEL_BUF [OK]' },
  { ts: '00.051', kind: 'hex', text: '0x7FFE8A38 :: 00 1E 6B FF 38 BD F8 01  |  MAP_COBALT_VRAM [OK]' },
  { ts: '00.068', kind: 'cmd', text: 'ssh -i ~/.keys/rm_net 10.42.0.19 --port=443 [CONNECTED]' },
  { ts: '00.084', kind: 'ok', text: '[NET] TLSv1.3 handshake verified · RTT 4.2ms · AES-256-GCM' },
  { ts: '00.097', kind: 'dim', text: 'probing pci buses... 00:02.0 VGA [RTX-UE5] · 00:14.0 USB [ESP32]' },
  { ts: '00.112', kind: 'hex', text: '0x7FFE8B44 :: DE AD C0 DE 1E 6B FF 00  |  DECRYPT_PAYLOAD' },
  { ts: '00.129', kind: 'mount', text: '[MOUNT] /dev/iot_swarm -> AMRP_MSMR_NODE [ONLINE]' },
  { ts: '00.145', kind: 'mount', text: '[MOUNT] /dev/rf_lora868 -> AETMS_CORRIDOR_CTL [ONLINE]' },
  { ts: '00.161', kind: 'dim', text: 'parsing device tree: rpi5-bcm2712-gpio.dtb (40 pins mapped)' },
  { ts: '00.178', kind: 'ok', text: '[OK] I2C/SPI sensor bridge synced :: arogyam_etongue_6ch' },
  { ts: '00.192', kind: 'cmd', text: 'root@RM-CORE:~# insmod arc_hexapod_kinematics.ko --dof=6' },
  { ts: '00.214', kind: 'exec', text: '[EXEC] loading_module: arc_hexapod_kinematics.bin [REG 467786-001]' },
  { ts: '00.231', kind: 'hex', text: '0x7FFE8C08 :: 7F 45 4C 46 02 01 01 00  |  VERIFY_ELF_SIG [OK]' },
  { ts: '00.248', kind: 'dim', text: 'calibrating thermal IR array [64x48] :: wildfire_recon_profile' },
  { ts: '00.264', kind: 'gpu', text: '[GPU] compiling_shaders: ue5_whistle_slipstream_v8.hlsl [||||||||||] 100%' },
  { ts: '00.281', kind: 'ok', text: '[CV] facial_landmark_mesh::68pts loaded · fear_scorer READY' },
  { ts: '00.296', kind: 'dim', text: 'binding webcam inference thread -> worker_pool[0..3]' },
  { ts: '00.315', kind: 'net', text: 'GET /api/v2/circuitry_mesh.svg 200 OK (12ms)' },
  { ts: '00.330', kind: 'net', text: 'GET /projects/ARC-cutout.png 200 OK (9ms)' },
  { ts: '00.344', kind: 'hex', text: '0x7FFE8D20 :: CA FE BA BE 00 47 AB FF  |  INIT_MATRIX_BUS' },
  { ts: '00.362', kind: 'ai', text: '[AI] weights_loaded: no_fake_ai_classifier.pt (99.4% conf)' },
  { ts: '00.379', kind: 'dim', text: 'fastapi uvicorn worker :: http://127.0.0.1:8000/api/verify [UP]' },
  { ts: '00.396', kind: 'mount', text: '[MOUNT] /dev/micro_uav -> FURYFLY_35G_FC [ARMED]' },
  { ts: '00.413', kind: 'exec', text: '[EXEC] importing_blender_assets: crpser_rover_pbr.blend' },
  { ts: '00.429', kind: 'dim', text: 'checking cycles shade graph... roughness/normal/metallic OK' },
  { ts: '00.448', kind: 'hex', text: '0x7FFE8E90 :: 1E 6B FF 38 BD F8 05 06  |  SEED_PARTICLE_FIELD' },
  { ts: '00.467', kind: 'ok', text: '[PCB] routing 45-deg differential traces :: 0 DRC violations' },
  { ts: '00.483', kind: 'dim', text: 'verifying via pads [L01..L06, R01..R05] :: impedance 50Ω OK' },
  { ts: '00.501', kind: 'cmd', text: 'root@RM-CORE:~# ./sync_credentials --conference=acpcon2026' },
  { ts: '00.519', kind: 'ok', text: '[KEYNOTE] ACPCON 2026 :: Pulmonary AI & Kaggle Workshop [OK]' },
  { ts: '00.534', kind: 'dim', text: 'indexing community node: THE_RISERS_IOT_HARDWARE [ACTIVE]' },
  { ts: '00.550', kind: 'hex', text: '0x7FFE8F10 :: 22 97 51 4E 88 43 45 45  |  GEO_KALYANI_LOCK' },
  { ts: '00.569', kind: 'net', text: 'GET /assets/portrait.png 200 OK (6ms) · RGBA alpha verified' },
  { ts: '00.583', kind: 'ok', text: '[SVG] signature_vector_path mounted · 5 bezier strokes OK' },
  { ts: '00.602', kind: 'dim', text: 'loading webfonts: Syne [800] · Space Grotesk · JetBrains Mono' },
  { ts: '00.620', kind: 'ai', text: '[AI] prewarming skills_matrix: SW[06] <-> HW[06] bridge OK' },
  { ts: '00.637', kind: 'hex', text: '0x7FFE9040 :: 52 4D 2D 37 36 20 43 4F  |  DIE_ID: RM-76-X64' },
  { ts: '00.654', kind: 'exec', text: '[EXEC] compiling svg_sig::cobalt_glow_pipeline (5 strokes)' },
  { ts: '00.672', kind: 'dim', text: 'checking GPU compositing layers: transform/opacity locked 60fps' },
  { ts: '00.690', kind: 'ok', text: 'SYNCING GSAP::ScrollTrigger -> LENIS_INERTIA_ENGINE... DONE' },
  { ts: '00.708', kind: 'hex', text: '0x7FFE911C :: 00 00 00 00 05 06 0A FF  |  OBS_CANVAS_CLEAR' },
  { ts: '00.725', kind: 'net', text: 'WS  wss://rm-core.local/telemetry [101 Switching Protocols]' },
  { ts: '00.742', kind: 'dim', text: 'mounting optical aura shader :: radial_cobalt_rim' },
  { ts: '00.761', kind: 'mount', text: '[AUTH] verifying biometric signature token... SHA256 MATCH' },
  { ts: '00.779', kind: 'ok', text: '[SYS] JIS College of Engineering · B.Tech AI/ML [CLASS 2027]' },
  { ts: '00.798', kind: 'dim', text: 'clearing temporary boot buffers... 24.8 MB reclaimed' },
  { ts: '00.816', kind: 'cmd', text: 'root@RM-CORE:~# exec /bin/portfolio --ignite-display' },
  { ts: '00.834', kind: 'hex', text: '0x7FFE9200 :: AA 55 1E 6B FF FF FF 01  |  POWER_RAIL_ENABLE' },
  { ts: '00.851', kind: 'ok', text: '[PWR] igniting primary holographic portrait stage...' },
  { ts: '00.869', kind: 'ok', text: '[STATUS] ALL SUBSYSTEMS NOMINAL · 0 ERRORS · READY' },
];

const KIND_CLASS = {
  cmd: 'text-[#F8FAFC] font-medium',
  hex: 'text-[#1E6BFF]',
  ok: 'text-[#38BDF8]',
  mount: 'text-[#7DD3FC]',
  exec: 'text-[#F8FAFC]/90',
  gpu: 'text-[#38BDF8] font-medium',
  ai: 'text-[#60A5FA] font-medium',
  net: 'text-[#94A3B8]',
  dim: 'text-[#475569]',
};

const TerminalPreloader = ({ onRevealStart, onComplete }) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [granted, setGranted] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const lineRefs = useRef([]);
  const pctTextRef = useRef(null);
  const barRef = useRef(null);
  const finishedRef = useRef(false);
  const callbacksRef = useRef({ onRevealStart, onComplete });

  useEffect(() => {
    callbacksRef.current = { onRevealStart, onComplete };
  }, [onRevealStart, onComplete]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    const finishImmediately = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setDone(true);
      callbacksRef.current.onRevealStart?.();
      callbacksRef.current.onComplete?.();
    };

    if (reduced) {
      const id = setTimeout(finishImmediately, 10);
      return () => clearTimeout(id);
    }

    const timers = [];
    const total = BOOT_LINES.length;
    // Batched reveals slash React re-renders & TBT; direct DOM opacity avoids layout shifts (CLS = 0)
    const batchSize = isMobile ? 4 : 2;
    const baseStep = isMobile ? 52 : 54;
    let elapsed = isMobile ? 50 : 75;

    for (let i = 0; i < total; i += batchSize) {
      const nextCount = Math.min(total, i + batchSize);
      const jitter = ((i * 23) % 4) * 6;
      elapsed += baseStep + jitter;
      const from = i;

      timers.push(
        setTimeout(() => {
          if (finishedRef.current) return;
          for (let j = from; j < nextCount; j++) {
            const el = lineRefs.current[j];
            if (el) el.style.opacity = '1';
          }
          const pct = Math.min(100, Math.round((nextCount / total) * 100));
          if (pctTextRef.current) {
            pctTextRef.current.textContent = `BOOT ${String(pct).padStart(3, '0')}%`;
          }
          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${pct / 100})`;
          }
          setVisibleCount(nextCount);
        }, elapsed)
      );
    }

    // Lock in ACCESS GRANTED confirmation
    const grantAt = elapsed + (isMobile ? 90 : 120);
    timers.push(
      setTimeout(() => {
        if (finishedRef.current) return;
        setGranted(true);
        if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
      }, grantAt)
    );

    // Fade-cut out -> ignite portrait flicker light reveal
    const exitAt = grantAt + (isMobile ? 280 : 420);
    timers.push(
      setTimeout(() => {
        if (finishedRef.current) return;
        setExiting(true);
        callbacksRef.current.onRevealStart?.();
      }, exitAt)
    );

    // Unmount cleanly after portrait flicker settles
    const completeAt = exitAt + 720;
    timers.push(
      setTimeout(() => {
        if (finishedRef.current) return;
        finishedRef.current = true;
        setDone(true);
        callbacksRef.current.onComplete?.();
      }, completeAt)
    );

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        timers.forEach(clearTimeout);
        timers.length = 0;
        setExiting(true);
        callbacksRef.current.onRevealStart?.();
        finishedRef.current = true;
        timers.push(
          setTimeout(() => {
            setDone(true);
            callbacksRef.current.onComplete?.();
          }, 120)
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (done) return null;

  // All rows are pre-laid-out statically so toggling opacity causes zero CLS (0.000)
  const overflowRows = Math.max(0, visibleCount - 28);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Initializing portfolio"
      className={`fixed inset-0 z-[9999] flex h-screen w-screen flex-col overflow-hidden bg-[#05060A] font-mono text-[10px] leading-[1.48] supports-[height:100svh]:h-[100svh] sm:text-[12.5px] sm:leading-[1.45] transition-opacity duration-200 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle CRT scanlines + radial screen vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-60"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 48%, rgba(2, 4, 10, 0.78) 100%)',
        }}
      />

      {/* Minimal Top Monitor Chrome */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[#1E6BFF]/25 bg-[#070A12]/95 px-3.5 py-2.5 text-[9.5px] tracking-[0.18em] uppercase sm:px-6 sm:text-[10px] sm:tracking-[0.2em]">
        <div className="flex items-center gap-2.5 text-[#F8FAFC] sm:gap-3">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] animate-led-pulse" />
          <span>RM-CORE // TTY0</span>
          <span className="hidden text-[#475569] sm:inline">10.42.0.19:443</span>
        </div>
        <div className="flex items-center gap-4 text-[#38BDF8]">
          <span ref={pctTextRef}>BOOT 000%</span>
          <span className="hidden text-[#475569] sm:inline">[ESC] BYPASS</span>
        </div>
      </div>

      {/* Zero-CLS Command Flood Viewport (pre-mounted rows, opacity + GPU translateY only) */}
      <div className="relative z-10 min-h-0 flex-1 overflow-hidden px-3.5 py-3 [contain:strict] sm:px-6 sm:py-4">
        <div
          className="mx-auto max-w-[1440px] space-y-0.5 will-change-transform transition-transform duration-150 ease-out"
          style={{ transform: `translate3d(0, ${-overflowRows * 18}px, 0)` }}
        >
          {BOOT_LINES.map((line, i) => (
            <div
              key={line.ts}
              ref={(el) => {
                lineRefs.current[i] = el;
              }}
              className="flex items-baseline gap-2.5 overflow-hidden whitespace-nowrap sm:gap-3"
              style={{ opacity: 0 }}
            >
              <span className="shrink-0 text-[#475569]">{line.ts}</span>
              <span className={`truncate ${KIND_CLASS[line.kind] || 'text-[#94A3B8]'}`}>
                {line.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Anchored Prompt Status Bar (never shifts vertically) */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-[#1E6BFF]/18 bg-[#070A12]/90 px-3.5 py-2 text-[9.5px] sm:px-6 sm:text-[11px]">
        <div className="flex min-w-0 items-center gap-2 truncate text-[#38BDF8]">
          <span className="shrink-0 text-[#475569]">--.--</span>
          {granted ? (
            <span className="truncate font-semibold tracking-[0.12em] text-[#F8FAFC]">
              &gt;&gt; ACCESS GRANTED // {PROFILE.name}
            </span>
          ) : (
            <>
              <span className="text-[#F8FAFC]">root@RM-CORE:~#</span>
              <span className="inline-block h-3.5 w-2 bg-[#38BDF8] shadow-[0_0_10px_#38BDF8] animate-pulse" />
            </>
          )}
        </div>
        <span className="hidden shrink-0 text-[9.5px] tracking-[0.18em] text-[#475569] uppercase sm:inline">
          {granted ? '200 OK' : 'EXEC'}
        </span>
      </div>

      {/* Centered Flash Confirmation Banner */}
      {granted && (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-[#05060A]/80 px-4">
          <div className="corner-ticks border border-[#38BDF8]/80 bg-[#05060A]/94 px-5 py-4 text-center shadow-[0_0_70px_rgba(30,107,255,0.65)] sm:px-9 sm:py-5">
            <div className="text-[9.5px] tracking-[0.26em] text-[#38BDF8] uppercase sm:text-[10px] sm:tracking-[0.3em]">
              UPLINK ESTABLISHED // 200 OK
            </div>
            <div className="mt-2 font-display text-lg font-extrabold tracking-[0.06em] text-[#F8FAFC] uppercase sm:text-2xl">
              &gt;&gt; ACCESS GRANTED
            </div>
            <div className="mt-1.5 text-[9.5px] tracking-[0.18em] text-[#94A3B8] uppercase sm:text-[11px] sm:tracking-[0.22em]">
              IDENTITY: <span className="text-[#F8FAFC]">{PROFILE.name}</span>{' '}
              <span className="text-[#38BDF8]">[KALYANI, IN]</span>
            </div>
          </div>
        </div>
      )}

      {/* Thin Bottom Boot Load Bar (GPU scaleX — zero layout repaint) */}
      <div className="relative z-10 h-[2px] w-full shrink-0 overflow-hidden bg-[#1E6BFF]/18">
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#0047AB] via-[#1E6BFF] to-[#38BDF8] shadow-[0_0_12px_#38BDF8] transition-transform duration-75"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
};

export default TerminalPreloader;
