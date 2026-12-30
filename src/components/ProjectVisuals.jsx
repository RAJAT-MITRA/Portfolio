import ImageWithSkeleton from './ImageWithSkeleton';

/**
 * Bespoke obsidian + cobalt visual frames for each project card.
 * Pairs real CAD/hardware photographs where available with precision animated
 * inline SVG engineering schematics for software, RF mesh, swarm, and UE5 builds.
 */
const ProjectVisuals = ({ project }) => {
  switch (project.visualType) {
    case 'image-arc':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#070A12]">
          <div className="pcb-micro-grid absolute inset-0 opacity-75" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 55% 48%, rgba(30, 107, 255, 0.24) 0%, transparent 62%)',
            }}
          />
          {/* Subtle radar concentric arcs */}
          <svg
            viewBox="0 0 600 320"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="300" cy="175" r="95" stroke="rgba(56, 189, 248, 0.16)" strokeDasharray="4 6" />
            <circle cx="300" cy="175" r="150" stroke="rgba(30, 107, 255, 0.14)" />
            <path d="M24 44 H110 L132 66" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1" />
            <path d="M576 276 H490 L468 254" stroke="rgba(30, 107, 255, 0.35)" strokeWidth="1" />
          </svg>
          <ImageWithSkeleton
            src={project.image}
            alt="ARC Bio-Inspired Wildfire Monitoring Hexapod Robot CAD Render"
            width={933}
            height={649}
            loading="lazy"
            decoding="async"
            fallbackLabel="CAD UNAVAILABLE"
            wrapperClassName="relative z-10 h-full w-full overflow-hidden"
            className="h-full w-full object-contain p-5 duration-700 group-hover:scale-105 [filter:hue-rotate(92deg)_saturate(1.25)_brightness(1.04)]"
          />
          <div className="pointer-events-none absolute bottom-3 left-4 z-20 flex items-center gap-2 font-mono text-[9px] tracking-[0.2em] text-[#38BDF8] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-led-pulse" />
            <span>HEXAPOD_CAD // THERMAL_RECON</span>
          </div>
        </div>
      );

    case 'image-arogyam':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#070A12]">
          <div className="pcb-via-dots absolute inset-0 opacity-60" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 52%, rgba(30, 107, 255, 0.28) 0%, transparent 64%)',
            }}
          />
          <ImageWithSkeleton
            src={project.image}
            alt="Arogyam Multi-Sensor Ayurvedic Electronic Tongue Hardware Prototype"
            width={442}
            height={452}
            loading="lazy"
            decoding="async"
            fallbackLabel="PROTOTYPE UNAVAILABLE"
            wrapperClassName="relative z-10 h-full w-full overflow-hidden"
            className="h-full w-full object-contain p-5 duration-700 group-hover:scale-105 [filter:contrast(1.05)_brightness(0.95)]"
          />
          {/* Subtle spectral Rasa readout strip */}
          <div className="pointer-events-none absolute inset-x-4 bottom-3 z-20 flex items-end justify-between">
            <span className="font-mono text-[9px] tracking-[0.18em] text-[#94A3B8] uppercase">
              SPECTRAL_RASA // 6-CH
            </span>
            <div className="flex items-end gap-1">
              {[42, 74, 58, 92, 65, 84].map((h, i) => (
                <span
                  key={i}
                  className="w-1 bg-[#38BDF8]/80 transition-all duration-500 group-hover:bg-[#38BDF8]"
                  style={{ height: `${Math.round(h * 0.2)}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 'image-hirehub':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#070A12]">
          <div className="pcb-micro-grid absolute inset-0 opacity-65" />
          {/* Background wireframe UI panels */}
          <svg
            viewBox="0 0 420 260"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
            fill="none"
            aria-hidden="true"
          >
            <rect x="24" y="28" width="120" height="82" stroke="rgba(30, 107, 255, 0.28)" />
            <rect x="276" y="148" width="120" height="84" stroke="rgba(56, 189, 248, 0.25)" />
            <path d="M144 68 H186 L210 92" stroke="rgba(56, 189, 248, 0.35)" />
            <path d="M276 190 H234 L210 166" stroke="rgba(30, 107, 255, 0.35)" />
            <line x1="36" y1="50" x2="112" y2="50" stroke="rgba(148, 163, 184, 0.28)" strokeWidth="2" />
            <line x1="36" y1="68" x2="94" y2="68" stroke="rgba(56, 189, 248, 0.32)" strokeWidth="2" />
            <line x1="288" y1="170" x2="366" y2="170" stroke="rgba(148, 163, 184, 0.28)" strokeWidth="2" />
            <line x1="288" y1="188" x2="346" y2="188" stroke="rgba(30, 107, 255, 0.4)" strokeWidth="2" />
          </svg>
          <div className="relative z-10 flex h-32 w-32 items-center justify-center border border-[#1E6BFF]/40 bg-[#05060A]/95 p-3 shadow-[0_0_40px_rgba(30,107,255,0.22)] transition-transform duration-500 group-hover:scale-105">
            <ImageWithSkeleton
              src={project.image}
              alt="HireHub Full-Stack Recruitment Platform"
              width={168}
              height={158}
              loading="lazy"
              decoding="async"
              fallbackLabel="LOGO N/A"
              wrapperClassName="relative h-full w-full overflow-hidden"
              className="h-full w-full object-contain [filter:hue-rotate(155deg)_saturate(1.15)]"
            />
          </div>
          <div className="pointer-events-none absolute bottom-3 left-4 z-20 font-mono text-[9px] tracking-[0.2em] text-[#38BDF8] uppercase">
            PLATFORM // FULL-STACK OPS
          </div>
        </div>
      );

    case 'image-blender':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#070A12]">
          <ImageWithSkeleton
            src={project.image}
            alt="Custom 3D autonomous rover prototype rendered in Blender"
            width={1400}
            height={743}
            loading="lazy"
            decoding="async"
            fallbackLabel="RENDER UNAVAILABLE"
            wrapperClassName="relative h-full w-full overflow-hidden"
            className="h-full w-full object-cover duration-700 group-hover:scale-105 [filter:brightness(0.76)_contrast(1.12)_saturate(0.72)]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5, 6, 10, 0.42) 0%, rgba(0, 71, 171, 0.22) 55%, rgba(5, 6, 10, 0.9) 100%)',
            }}
          />
          {/* Blender viewport reticle */}
          <svg
            viewBox="0 0 420 260"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <path d="M22 42 V22 H42 M398 42 V22 H378 M22 218 V238 H42 M398 218 V238 H378" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" />
            <circle cx="210" cy="130" r="14" stroke="#38BDF8" strokeOpacity="0.4" strokeDasharray="3 3" />
          </svg>
          <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-20 flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-[#F8FAFC]/85 uppercase">
            <span className="text-[#38BDF8]">BLENDER // CYCLES</span>
            <span>HARD-SURFACE CAD</span>
          </div>
        </div>
      );

    case 'svg-aetms':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#070A12]">
          <div className="pcb-micro-grid absolute inset-0 opacity-65" />
          <svg viewBox="0 0 460 280" className="h-full w-full" fill="none" aria-hidden="true">
            {/* Roadway intersection grid */}
            <path d="M0 116 H460 M0 164 H460 M206 0 V280 M254 0 V280" stroke="rgba(148, 163, 184, 0.14)" strokeWidth="1" />
            <line x1="0" y1="140" x2="460" y2="140" stroke="rgba(30, 107, 255, 0.2)" strokeDasharray="8 8" />
            <line x1="230" y1="0" x2="230" y2="280" stroke="rgba(30, 107, 255, 0.2)" strokeDasharray="8 8" />

            {/* Automated Green-Wave / Cobalt Emergency Corridor */}
            <path
              d="M24 140 H212 L230 122 V24"
              stroke="#1E6BFF"
              strokeWidth="3"
              strokeDasharray="10 8"
              className="animate-signal-dash"
            />

            {/* LoRa RF broadcast rings */}
            <circle cx="96" cy="140" r="24" stroke="#38BDF8" strokeOpacity="0.65" strokeWidth="1" />
            <circle cx="96" cy="140" r="46" stroke="#1E6BFF" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 5" />
            <circle cx="96" cy="140" r="70" stroke="#1E6BFF" strokeOpacity="0.2" strokeWidth="1" />

            {/* Emergency unit transponder */}
            <rect x="82" y="130" width="28" height="20" fill="#0C101A" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="96" cy="140" r="3" fill="#38BDF8" />

            {/* Raspberry Pi Intersection Controller Nodes */}
            {[
              { x: 230, y: 140, label: 'NODE_C1' },
              { x: 230, y: 58, label: 'NODE_N2' },
              { x: 356, y: 140, label: 'NODE_E3' },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.x} cy={node.y} r="9" fill="#05060A" stroke="#1E6BFF" strokeWidth="1.5" />
                <circle cx={node.x} cy={node.y} r="3.5" fill="#38BDF8" />
                <text
                  x={node.x + 14}
                  y={node.y + 3}
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* Mesh peer links */}
            <path d="M96 140 Q160 80 230 58" stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1" strokeDasharray="3 4" />
            <path d="M230 140 H356" stroke="rgba(30, 107, 255, 0.35)" strokeWidth="1" strokeDasharray="3 4" />

            <text x="20" y="30" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.8">
              LoRa 868MHz // CORRIDOR_LOCK
            </text>
          </svg>
        </div>
      );

    case 'svg-swarm':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#070A12]">
          <div className="pcb-micro-grid absolute inset-0 opacity-75" />
          <svg viewBox="0 0 600 300" className="h-full w-full" fill="none" aria-hidden="true">
            {/* Field topographic scanlines */}
            {[54, 104, 154, 204, 254].map((y) => (
              <line key={y} x1="36" y1={y} x2="564" y2={y} stroke="rgba(30, 107, 255, 0.1)" strokeDasharray="3 7" />
            ))}
            {/* Mesh connections between swarm pods */}
            <path
              d="M150 185 L298 112 L452 162 L322 222 Z M298 112 L322 222"
              stroke="#1E6BFF"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              className="animate-signal-dash"
            />
            <path
              d="M150 185 L322 222"
              stroke="#38BDF8"
              strokeOpacity="0.45"
              strokeWidth="1"
            />

            {/* Modular Swarm Units */}
            {[
              { x: 150, y: 185, id: 'MSMR_01', active: false },
              { x: 298, y: 112, id: 'AMRP_CORE', active: true },
              { x: 452, y: 162, id: 'MSMR_02', active: false },
              { x: 322, y: 222, id: 'MSMR_03', active: false },
            ].map((bot) => (
              <g key={bot.id} transform={`translate(${bot.x}, ${bot.y})`}>
                <circle
                  r={bot.active ? '44' : '30'}
                  stroke={bot.active ? '#38BDF8' : '#1E6BFF'}
                  strokeOpacity={bot.active ? '0.45' : '0.28'}
                  strokeDasharray="4 4"
                />
                <rect
                  x="-18"
                  y="-12"
                  width="36"
                  height="24"
                  rx="3"
                  fill="#0C101A"
                  stroke={bot.active ? '#38BDF8' : '#1E6BFF'}
                  strokeWidth="1.5"
                />
                {/* 4 wheels */}
                <rect x="-22" y="-10" width="4" height="7" fill="#38BDF8" />
                <rect x="18" y="-10" width="4" height="7" fill="#38BDF8" />
                <rect x="-22" y="3" width="4" height="7" fill="#38BDF8" />
                <rect x="18" y="3" width="4" height="7" fill="#38BDF8" />
                <circle r="3" fill={bot.active ? '#38BDF8' : '#1E6BFF'} />
                <text
                  y={bot.active ? '-22' : '28'}
                  textAnchor="middle"
                  fill={bot.active ? '#38BDF8' : '#94A3B8'}
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1"
                >
                  {bot.id}
                </text>
              </g>
            ))}

            <text x="28" y="30" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.8">
              SWARM_TOPOLOGY // 4-NODE P2P
            </text>
            <text x="456" y="278" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
              SYNC: 12ms
            </text>
          </svg>
        </div>
      );

    case 'svg-nofake':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#070A12] p-5 sm:p-7">
          <div className="pcb-via-dots absolute inset-0 opacity-50" />
          <div className="relative z-10 w-full max-w-[490px] border border-[#1E6BFF]/35 bg-[#05060A]/92 p-4 shadow-[0_18px_42px_rgba(0,0,0,0.6)] sm:p-5">
            <div className="mb-3 flex items-center justify-between border-b border-[#1E6BFF]/20 pb-2.5 font-mono text-[9px] tracking-[0.2em] uppercase">
              <span className="flex items-center gap-2 text-[#38BDF8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-led-pulse" />
                FASTAPI // NLP_PIPELINE
              </span>
              <span className="text-[#94A3B8]">POST /api/verify</span>
            </div>

            <div className="space-y-3 font-mono text-[10px]">
              <div className="border border-[#1E6BFF]/20 bg-[#0C101A] p-3 text-[#94A3B8]">
                <span className="text-[#38BDF8]">&gt; INPUT_CLAIM:</span>{' '}
                <span className="text-[#F8FAFC]/85">
                  &quot;Automated telemetry confirms source cross-check...&quot;
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'SEMANTIC', val: '0.94', w: '94%' },
                  { label: 'BIAS_IDX', val: '0.18', w: '18%' },
                  { label: 'VERDICT', val: 'CREDIBLE', w: '88%' },
                ].map((row) => (
                  <div key={row.label} className="border border-[#1E6BFF]/20 bg-[#0C101A]/80 p-2.5">
                    <div className="text-[8px] tracking-[0.16em] text-[#94A3B8]">{row.label}</div>
                    <div className="mt-1 text-xs font-semibold text-[#F8FAFC]">{row.val}</div>
                    <div className="mt-2 h-1 w-full bg-[#1E6BFF]/18">
                      <div
                        className="h-full bg-gradient-to-r from-[#0047AB] via-[#1E6BFF] to-[#38BDF8]"
                        style={{ width: row.w }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case 'svg-whistle':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#05060A]">
          <div className="scan-grid-overlay absolute inset-0 opacity-70" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 38% 50%, rgba(30, 107, 255, 0.24) 0%, transparent 56%)',
            }}
          />
          <svg viewBox="0 0 600 300" className="relative z-10 h-full w-full" fill="none" aria-hidden="true">
            {/* UE5 Camera Viewport Corners */}
            <path d="M26 48 V24 H50 M574 48 V24 H550 M26 252 V276 H50 M574 252 V276 H550" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" />

            {/* Stylized Facial Tracking Mesh (Webcam Fear Scoring) */}
            <g transform="translate(175, 148)">
              <polygon
                points="0,-68 42,-42 52,8 30,54 0,72 -30,54 -52,8 -42,-42"
                stroke="#1E6BFF"
                strokeWidth="1.3"
                fill="rgba(30,107,255,0.06)"
              />
              <polyline
                points="-42,-42 0,-22 42,-42 -20,-10 20,-10 0,24 -30,54 0,72 30,54 -20,-10 0,72 20,-10"
                stroke="rgba(56, 189, 248, 0.48)"
                strokeWidth="0.9"
              />
              {/* Eye tracking reticles */}
              <circle cx="-20" cy="-10" r="6" stroke="#38BDF8" strokeWidth="1" />
              <circle cx="20" cy="-10" r="6" stroke="#38BDF8" strokeWidth="1" />
              <circle cx="-20" cy="-10" r="1.8" fill="#38BDF8" />
              <circle cx="20" cy="-10" r="1.8" fill="#38BDF8" />
              {/* Landmark key nodes */}
              {[
                [0, -68], [42, -42], [-42, -42], [52, 8], [-52, 8], [0, 24], [0, 72],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="2.2" fill="#38BDF8" />
              ))}
              {/* Vertical scan bar */}
              <line x1="-64" y1="6" x2="64" y2="6" stroke="#38BDF8" strokeOpacity="0.6" strokeDasharray="3 3" />
            </g>

            {/* Biometric Fear Score Telemetry Panel */}
            <g transform="translate(290, 76)">
              <rect width="266" height="148" fill="rgba(12, 16, 26, 0.85)" stroke="rgba(30, 107, 255, 0.3)" />
              <text x="16" y="24" fill="#38BDF8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.6">
                UE5 // FEAR_TELEMETRY
              </text>
              <text x="16" y="60" fill="#F8FAFC" fontSize="28" fontWeight="700" fontFamily="Syne, sans-serif">
                84.2%
              </text>
              <text x="118" y="58" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                TENSION_IDX
              </text>
              {/* Oscilloscope ECG / tension wave */}
              <path
                d="M16 108 H66 L78 96 L88 122 L102 74 L116 128 L128 100 L144 108 H194 L204 92 L214 116 L226 84 L236 108 H250"
                stroke="#38BDF8"
                strokeWidth="1.6"
                strokeDasharray="240"
                className="animate-signal-dash"
              />
              <text x="16" y="138" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                AI_DIRECTOR: ESCALATE_AUDIO_CUE
              </text>
            </g>

            <text x="42" y="268" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.5">
              REC ● WEBCAM_CV_LOCK
            </text>
          </svg>
        </div>
      );

    case 'svg-furyfly':
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#070A12]">
          <div className="pcb-micro-grid absolute inset-0 opacity-70" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 46% 52%, rgba(30, 107, 255, 0.25) 0%, transparent 60%)',
            }}
          />
          <svg viewBox="0 0 560 300" className="relative z-10 h-full w-full" fill="none" aria-hidden="true">
            {/* X-Frame Carbon Arms */}
            <path d="M168 84 L322 218 M322 84 L168 218" stroke="#1E6BFF" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.6" />
            <path d="M168 84 L322 218 M322 84 L168 218" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />

            {/* 4 Spinning Micro Rotors */}
            {[
              { x: 168, y: 84, id: 'M1' },
              { x: 322, y: 84, id: 'M2' },
              { x: 168, y: 218, id: 'M3' },
              { x: 322, y: 218, id: 'M4' },
            ].map((m, idx) => (
              <g key={m.id} transform={`translate(${m.x}, ${m.y})`}>
                <circle
                  r="42"
                  stroke="#38BDF8"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                  strokeDasharray="10 8"
                  className={idx % 2 === 0 ? 'animate-orbit-slow' : 'animate-orbit-reverse'}
                  style={{ transformOrigin: '0px 0px' }}
                />
                <circle r="30" stroke="#1E6BFF" strokeOpacity="0.28" strokeWidth="1" />
                <circle r="9" fill="#0C101A" stroke="#38BDF8" strokeWidth="1.5" />
                <circle r="3" fill="#38BDF8" />
                <text x="14" y="-32" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                  {m.id}
                </text>
              </g>
            ))}

            {/* Center Flight Controller PCB Stack */}
            <rect x="218" y="124" width="54" height="54" rx="4" fill="#0C101A" stroke="#38BDF8" strokeWidth="1.6" />
            <rect x="228" y="134" width="34" height="34" fill="#05060A" stroke="#1E6BFF" strokeWidth="1" />
            <circle cx="245" cy="151" r="6" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="245" cy="151" r="2" fill="#38BDF8" />

            {/* Telemetry Spec Panel */}
            <g transform="translate(388, 76)">
              <rect width="148" height="148" fill="rgba(12, 16, 26, 0.88)" stroke="rgba(30, 107, 255, 0.35)" />
              <text x="14" y="24" fill="#38BDF8" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
                AUW // BUDGET
              </text>
              <text x="14" y="60" fill="#F8FAFC" fontSize="30" fontWeight="700" fontFamily="Syne, sans-serif">
                35g
              </text>
              <text x="14" y="84" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                X-FRAME: CARBON
              </text>
              <text x="14" y="102" fill="#94A3B8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                LOOP: 4kHz PID
              </text>
              <line x1="14" y1="118" x2="134" y2="118" stroke="rgba(30, 107, 255, 0.25)" />
              <text x="14" y="136" fill="#38BDF8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                ARMED ● IMU_LOCK
              </text>
            </g>

            <text x="26" y="28" fill="#38BDF8" fontSize="10" fontFamily="JetBrains Mono, monospace" letterSpacing="1.8">
              MICRO_UAV // FURYFLY_FC
            </text>
          </svg>
        </div>
      );

    case 'svg-slipstream':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#05060A] p-3 sm:p-5">
          <div className="pcb-micro-grid pointer-events-none absolute inset-0 opacity-65" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 34% 55%, rgba(30, 107, 255, 0.24) 0%, transparent 58%)',
            }}
          />

          {/* Top bar label */}
          <div className="relative z-10 font-mono text-[clamp(0.54rem,0.8vw,0.65rem)] tracking-[0.16em] text-[#38BDF8] uppercase">
            CIRCUIT_AI // CURVATURE_SPLINE
          </div>

          {/* Side-by-side circuit spline + Flexbox telemetry readout (visible & overlap-free on mobile & desktop) */}
          <div className="relative z-10 mt-1.5 grid flex-1 grid-cols-[0.88fr_1.12fr] items-center gap-2.5 sm:mt-2 sm:grid-cols-[1.22fr_1fr] sm:gap-4">
            <svg viewBox="0 0 360 220" className="h-full max-h-[210px] w-full" fill="none" aria-hidden="true">
              {/* Circuit Track Spline */}
              <path
                d="M28 178 L128 178 C176 178 190 146 156 120 L102 82 C74 62 94 34 142 36 L236 40 C278 42 292 74 258 98 L230 120 C208 136 228 180 272 182 L316 182"
                stroke="rgba(148, 163, 184, 0.22)"
                strokeWidth="20"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M28 178 L128 178 C176 178 190 146 156 120 L102 82 C74 62 94 34 142 36 L236 40 C278 42 292 74 258 98 L230 120 C208 136 228 180 272 182 L316 182"
                stroke="#1E6BFF"
                strokeWidth="2.4"
                strokeDasharray="12 8"
                className="animate-signal-dash"
              />
              {/* Apex Curvature Markers */}
              {[
                { x: 170, y: 140, label: 'APEX_01', dx: 11, dy: 4 },
                { x: 96, y: 56, label: 'AI_BRAKE', dx: 11, dy: 14 },
                { x: 274, y: 68, label: 'APEX_02', dx: -52, dy: -10 },
              ].map((pt) => (
                <g key={pt.label}>
                  <circle cx={pt.x} cy={pt.y} r="6" fill="#05060A" stroke="#38BDF8" strokeWidth="1.4" />
                  <circle cx={pt.x} cy={pt.y} r="2.2" fill="#38BDF8" />
                  <text
                    x={pt.x + pt.dx}
                    y={pt.y + pt.dy}
                    fill="#94A3B8"
                    fontSize="8.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>

              {/* Car HUD & Procedural V8 Telemetry Panel */}
            <div className="flex min-h-[140px] min-w-0 flex-col justify-between gap-2 border border-[#1E6BFF]/35 bg-[#0C101A]/90 p-2.5 sm:min-h-[175px] sm:gap-3 sm:p-4">
              <div className="truncate font-mono text-[clamp(0.45rem,0.7vw,0.58rem)] tracking-[0.14em] text-[#38BDF8] uppercase">
                UE5 // SLIPSTREAM_TELEM
              </div>

              {/* Gear & Speed — Flexbox spacing prevents Syne width collision */}
              <div className="flex items-baseline justify-between gap-x-2.5 sm:gap-x-4">
                <span className="shrink-0 font-display text-[clamp(1.05rem,2vw,1.7rem)] font-extrabold leading-none tracking-tight text-[#F8FAFC]">
                  G6
                </span>
                <div className="flex shrink-0 items-baseline gap-1 font-mono sm:gap-1.5">
                  <span className="text-[clamp(0.85rem,1.45vw,1.25rem)] font-bold leading-none text-[#38BDF8]">
                    284
                  </span>
                  <span className="text-[clamp(0.44rem,0.68vw,0.55rem)] tracking-[0.1em] text-[#94A3B8] uppercase">
                    KM/H
                  </span>
                </div>
              </div>

              {/* RPM Shift Lights */}
              <div className="grid grid-cols-10 gap-0.5 sm:gap-1" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-1 w-full sm:h-1.5"
                    style={{
                      backgroundColor:
                        i < 8 ? (i < 5 ? '#1E6BFF' : '#38BDF8') : 'rgba(148,163,184,0.2)',
                    }}
                  />
                ))}
              </div>

              {/* Procedural V8 Audio Waveform */}
              <div>
                <div className="truncate font-mono text-[6.5px] tracking-[0.1em] text-[#94A3B8] uppercase sm:text-[8px]">
                  METASOUNDS // PROC_V8_SYNTH
                </div>
                <svg viewBox="0 0 184 34" className="mt-1 h-5 w-full sm:mt-1.5 sm:h-7" fill="none" aria-hidden="true">
                  <path
                    d="M2 18 L14 6 L26 28 L38 4 L50 30 L62 12 L74 26 L86 4 L98 30 L110 10 L122 26 L134 6 L146 28 L158 12 L170 24 L182 16"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                    strokeDasharray="240"
                    className="animate-signal-dash"
                  />
                </svg>
              </div>

              {/* Rewind Timeline */}
              <div>
                <div className="relative h-[2px] w-full bg-[#1E6BFF]/28">
                  <span className="absolute right-0 top-0 h-full w-[44%] bg-[#38BDF8]" />
                  <span className="absolute right-[44%] top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#38BDF8] sm:h-2 sm:w-2" />
                </div>
                <div className="mt-1.5 truncate font-mono text-[6.5px] tracking-[0.08em] text-[#94A3B8] uppercase sm:mt-2 sm:text-[8px]">
                  &lt;&lt; REWIND BUFFER: 12.0s
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};

export default ProjectVisuals;
