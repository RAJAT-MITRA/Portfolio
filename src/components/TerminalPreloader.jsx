import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

/**
 * 54 varied, high-velocity boot log lines referencing Rajat Mitra's real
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
  { ts: '00.742', kind: 'dim', text: 'mounting optical aura shader :: blur(55px) + rim_cobalt_light' },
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
  const [visibleLines, setVisibleLines] = useState([]);
  const [granted, setGranted] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);
  const scrollBoxRef = useRef(null);
  const finishedRef = useRef(false);
  const callbacksRef = useRef({ onRevealStart, onComplete });

  useEffect(() => {
    callbacksRef.current = { onRevealStart, onComplete };
  }, [onRevealStart, onComplete]);

  // Keep viewport pinned to latest streamed command line
  useEffect(() => {
    const el = scrollBoxRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [visibleLines, granted]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    let elapsed = 80;

    // Rapid irregular command flood (~2.2–2.6s total)
    BOOT_LINES.forEach((line, idx) => {
      // Pseudo-irregular cadence (15ms - 65ms) for authentic live terminal feel
      const seed = (idx * 37 + 19) % 10;
      const step =
        idx < 6
          ? 28 + seed * 3
          : idx > BOOT_LINES.length - 8
            ? 34 + seed * 3
            : 18 + seed * 3.8;
      elapsed += step;

      timers.push(
        setTimeout(() => {
          if (!finishedRef.current) {
            setVisibleLines((prev) => [...prev, line]);
          }
        }, elapsed)
      );
    });

    // Lock in ACCESS GRANTED confirmation
    const grantAt = elapsed + 120;
    timers.push(
      setTimeout(() => {
        if (!finishedRef.current) setGranted(true);
      }, grantAt)
    );

    // Abrupt fade-cut out -> ignite portrait flicker light reveal
    const exitAt = grantAt + 460;
    timers.push(
      setTimeout(() => {
        if (finishedRef.current) return;
        setExiting(true);
        callbacksRef.current.onRevealStart?.();
      }, exitAt)
    );

    // Unmount cleanly after portrait flicker settles (~740ms)
    const completeAt = exitAt + 740;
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

  const pct = Math.min(100, Math.round((visibleLines.length / BOOT_LINES.length) * 100));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Initializing portfolio"
      className={`fixed inset-0 z-[9999] flex h-screen w-screen flex-col overflow-hidden bg-[#05060A] font-mono text-[11px] leading-[1.45] sm:text-[12.5px] transition-opacity duration-200 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle CRT scanlines + radial screen vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 opacity-65"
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
      <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-[#1E6BFF]/25 bg-[#070A12]/95 px-4 py-2.5 text-[10px] tracking-[0.2em] uppercase sm:px-6">
        <div className="flex items-center gap-3 text-[#F8FAFC]">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] animate-led-pulse" />
          <span>RM-CORE // TTY0</span>
          <span className="hidden text-[#475569] sm:inline">10.42.0.19:443</span>
        </div>
        <div className="flex items-center gap-4 text-[#38BDF8]">
          <span>BOOT {String(pct).padStart(3, '0')}%</span>
          <span className="hidden text-[#475569] sm:inline">[ESC] BYPASS</span>
        </div>
      </div>

      {/* High-Velocity Scrolling Command Flood */}
      <div
        ref={scrollBoxRef}
        className="no-scrollbar relative z-10 flex-1 overflow-y-auto px-4 py-3 sm:px-6 sm:py-4"
      >
        <div className="mx-auto max-w-[1440px] space-y-0.5">
          {visibleLines.map((line, i) => (
            <div
              key={`${line.ts}-${i}`}
              className="flex items-baseline gap-3 whitespace-pre-wrap break-all sm:whitespace-nowrap"
            >
              <span className="shrink-0 text-[#475569]">{line.ts}</span>
              <span className={KIND_CLASS[line.kind] || 'text-[#94A3B8]'}>
                {line.text}
              </span>
            </div>
          ))}

          {!granted && (
            <div className="mt-1 flex items-center gap-2 text-[#38BDF8]">
              <span className="text-[#475569]">--.--</span>
              <span className="text-[#F8FAFC]">root@RM-CORE:~#</span>
              <span className="inline-block h-3.5 w-2 bg-[#38BDF8] shadow-[0_0_10px_#38BDF8] animate-pulse" />
            </div>
          )}

          {granted && (
            <div className="mt-4 border-l-2 border-[#38BDF8] bg-[#1E6BFF]/14 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F8FAFC] shadow-[0_0_32px_rgba(30,107,255,0.45)] sm:text-sm">
              <span className="text-[#38BDF8]">&gt;&gt; ACCESS GRANTED</span>{' '}
              <span className="text-[#94A3B8]">//</span> IDENTITY: {PROFILE.name}{' '}
              <span className="text-[#38BDF8]">[KALYANI, IN]</span>
            </div>
          )}
        </div>
      </div>

      {/* Centered Flash Confirmation Banner */}
      {granted && (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-[#05060A]/80 px-4">
          <div className="corner-ticks border border-[#38BDF8]/80 bg-[#05060A]/94 px-6 py-4 text-center shadow-[0_0_70px_rgba(30,107,255,0.65)] sm:px-9 sm:py-5">
            <div className="text-[10px] tracking-[0.3em] text-[#38BDF8] uppercase">
              UPLINK ESTABLISHED // 200 OK
            </div>
            <div className="mt-2 font-display text-lg font-extrabold tracking-[0.06em] text-[#F8FAFC] uppercase sm:text-2xl">
              &gt;&gt; ACCESS GRANTED
            </div>
            <div className="mt-1.5 text-[10px] tracking-[0.22em] text-[#94A3B8] uppercase sm:text-[11px]">
              IDENTITY: <span className="text-[#F8FAFC]">{PROFILE.name}</span>{' '}
              <span className="text-[#38BDF8]">[KALYANI, IN]</span>
            </div>
          </div>
        </div>
      )}

      {/* Thin Bottom Boot Load Bar */}
      <div className="relative z-10 h-[2px] w-full shrink-0 bg-[#1E6BFF]/18">
        <div
          className="h-full bg-gradient-to-r from-[#0047AB] via-[#1E6BFF] to-[#38BDF8] shadow-[0_0_12px_#38BDF8] transition-all duration-75"
          style={{ width: `${granted ? 100 : pct}%` }}
        />
      </div>
    </div>
  );
};

export default TerminalPreloader;
