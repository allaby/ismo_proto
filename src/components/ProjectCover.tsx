import { useState } from 'react';
import { BlueprintVariant, ProjectItem } from '../types/portfolio';

interface ProjectCoverProps {
  project: ProjectItem;
  className?: string;
}

function BlueprintArtwork({ variant, index }: { variant: BlueprintVariant; index: string }) {
  return (
    <div className="relative w-full h-full bg-slate-50 dark:bg-slate-900 overflow-hidden select-none transition-colors duration-200">
      <svg
        aria-hidden="true"
        className="w-full h-full text-slate-200 dark:text-slate-800"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`grid-${index}`} width="25" height="25" patternUnits="userSpaceOnUse">
            <path d="M 25 0 L 0 0 0 25" stroke="currentColor" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${index})`} />

        {variant === 'crm-pipeline' && (
          <g>
            <rect x="44" y="64" width="76" height="172" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="56" y="80" width="52" height="8" rx="2" fill="#2563EB" />
            <rect x="56" y="100" width="52" height="26" rx="2" fill="#EFF6FF" stroke="#BFDBFE" />
            <rect x="56" y="136" width="52" height="26" rx="2" fill="#F8FAFC" stroke="#E2E8F0" />
            <rect x="56" y="172" width="52" height="26" rx="2" fill="#F8FAFC" stroke="#E2E8F0" />
            <rect x="142" y="64" width="76" height="172" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="154" y="80" width="40" height="8" rx="2" fill="#0F172A" />
            <rect x="154" y="100" width="52" height="26" rx="2" fill="#F8FAFC" stroke="#E2E8F0" />
            <rect x="154" y="136" width="52" height="26" rx="2" fill="#DBEAFE" stroke="#93C5FD" />
            <rect x="240" y="64" width="116" height="172" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="256" y="80" width="60" height="8" rx="2" fill="#2563EB" />
            <path d="M256 196 L282 162 L306 174 L338 118" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="256" cy="196" r="3.5" fill="#2563EB" />
            <circle cx="282" cy="162" r="3.5" fill="#2563EB" />
            <circle cx="306" cy="174" r="3.5" fill="#2563EB" />
            <circle cx="338" cy="118" r="4" fill="#2563EB" />
          </g>
        )}

        {variant === 'hr-matrix' && (
          <g>
            <rect x="52" y="56" width="296" height="188" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="52" y="56" width="296" height="32" rx="5" fill="#F1F5F9" />
            <rect x="72" y="68" width="70" height="8" rx="2" fill="#0F172A" />
            <rect x="290" y="66" width="38" height="12" rx="2" fill="#2563EB" />
            {[112, 144, 176, 208].map((y, row) => (
              <g key={y}>
                <circle cx="80" cy={y} r="8" fill={row === 1 ? '#2563EB' : '#E2E8F0'} />
                <rect x="98" y={y - 4} width="66" height="8" rx="2" fill="#CBD5E1" />
                <rect x="184" y={y - 4} width="54" height="8" rx="2" fill={row % 2 === 0 ? '#BFDBFE' : '#E2E8F0'} />
                <rect x="260" y={y - 4} width="68" height="8" rx="2" fill={row === 1 ? '#2563EB' : '#F1F5F9'} />
                <line x1="70" y1={y + 16} x2="330" y2={y + 16} stroke="#F1F5F9" />
              </g>
            ))}
          </g>
        )}

        {variant === 'youth-platform' && (
          <g>
            <rect x="48" y="48" width="304" height="204" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="68" y="72" width="124" height="12" rx="2" fill="#0F172A" />
            <rect x="68" y="96" width="90" height="7" rx="2" fill="#94A3B8" />
            <rect x="256" y="72" width="76" height="24" rx="3" fill="#2563EB" />
            <rect x="68" y="128" width="126" height="100" rx="4" fill="#EFF6FF" stroke="#BFDBFE" />
            <circle cx="94" cy="156" r="12" fill="#2563EB" />
            <rect x="116" y="150" width="60" height="7" rx="1.5" fill="#0F172A" />
            <rect x="82" y="184" width="98" height="6" rx="1.5" fill="#64748B" />
            <rect x="82" y="200" width="72" height="6" rx="1.5" fill="#94A3B8" />
            <rect x="206" y="128" width="126" height="44" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
            <rect x="206" y="184" width="126" height="44" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
            <rect x="222" y="146" width="70" height="8" rx="1.5" fill="#0F172A" />
            <rect x="222" y="202" width="54" height="8" rx="1.5" fill="#2563EB" />
          </g>
        )}

        {variant === 'stock-grid' && (
          <g>
            {[0, 1, 2].map((col) =>
              [0, 1, 2].map((row) => {
                const x = 66 + col * 94;
                const y = 54 + row * 68;
                const highlight = (col === 1 && row === 0) || (col === 2 && row === 1);
                return (
                  <g key={`${col}-${row}`}>
                    <rect
                      x={x}
                      y={y}
                      width="80"
                      height="54"
                      rx="4"
                      fill={highlight ? '#2563EB' : '#FFFFFF'}
                      stroke={highlight ? '#1D4ED8' : '#CBD5E1'}
                      strokeWidth="1.2"
                    />
                    <rect
                      x={x + 12}
                      y={y + 14}
                      width={highlight ? 42 : 34}
                      height="6"
                      rx="1.5"
                      fill={highlight ? '#FFFFFF' : '#0F172A'}
                      opacity={highlight ? 0.9 : 0.65}
                    />
                    <rect
                      x={x + 12}
                      y={y + 30}
                      width="56"
                      height="10"
                      rx="1.5"
                      fill={highlight ? '#93C5FD' : '#EFF6FF'}
                    />
                  </g>
                );
              }),
            )}
          </g>
        )}

        {variant === 'ecommerce-market' && (
          <g>
            <rect x="44" y="48" width="312" height="204" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="44" y="48" width="312" height="30" rx="5" fill="#F1F5F9" />
            <rect x="60" y="59" width="60" height="8" rx="1.5" fill="#0F172A" />
            <rect x="280" y="57" width="60" height="12" rx="2" fill="#2563EB" />
            {[0, 1, 2].map((i) => {
              const x = 62 + i * 96;
              return (
                <g key={i}>
                  <rect x={x} y="96" width="84" height="134" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
                  <rect x={x + 8} y="104" width="68" height="62" rx="2" fill={i === 1 ? '#DBEAFE' : '#E2E8F0'} />
                  <rect x={x + 8} y="178" width="52" height="7" rx="1.5" fill="#0F172A" />
                  <rect x={x + 8} y="192" width="38" height="6" rx="1.5" fill="#94A3B8" />
                  <rect x={x + 8} y="208" width="68" height="12" rx="2" fill={i === 1 ? '#2563EB' : '#0F172A'} />
                </g>
              );
            })}
          </g>
        )}

        {variant === 'corporate-portal' && (
          <g>
            <rect x="48" y="48" width="304" height="204" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="48" y="48" width="304" height="28" rx="5" fill="#0F172A" />
            <rect x="64" y="58" width="54" height="7" rx="1.5" fill="#FFFFFF" />
            <rect x="240" y="58" width="24" height="6" rx="1.5" fill="#94A3B8" />
            <rect x="274" y="58" width="24" height="6" rx="1.5" fill="#94A3B8" />
            <rect x="308" y="58" width="28" height="6" rx="1.5" fill="#60A5FA" />
            <rect x="68" y="96" width="144" height="16" rx="2" fill="#0F172A" />
            <rect x="68" y="122" width="120" height="8" rx="2" fill="#94A3B8" />
            <rect x="68" y="142" width="76" height="22" rx="3" fill="#2563EB" />
            <rect x="234" y="96" width="98" height="90" rx="3" fill="#EFF6FF" stroke="#BFDBFE" />
            <line x1="68" y1="204" x2="332" y2="204" stroke="#E2E8F0" />
            <rect x="68" y="218" width="76" height="18" rx="2" fill="#F1F5F9" />
            <rect x="162" y="218" width="76" height="18" rx="2" fill="#F1F5F9" />
            <rect x="256" y="218" width="76" height="18" rx="2" fill="#F1F5F9" />
          </g>
        )}

        {variant === 'agency-editorial' && (
          <g>
            <rect x="44" y="44" width="192" height="212" rx="4" fill="#2563EB" />
            <rect x="68" y="76" width="110" height="14" rx="2" fill="#FFFFFF" />
            <rect x="68" y="102" width="140" height="8" rx="2" fill="#BFDBFE" />
            <rect x="68" y="118" width="92" height="8" rx="2" fill="#BFDBFE" />
            <rect x="68" y="196" width="76" height="26" rx="3" fill="#FFFFFF" />
            <rect x="252" y="44" width="104" height="100" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="252" y="156" width="104" height="100" rx="4" fill="#0F172A" />
            <circle cx="304" cy="94" r="22" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.5" />
            <path d="M276 226 L300 198 L332 214" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {variant === 'magazine-layout' && (
          <g>
            <rect x="48" y="48" width="304" height="204" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="66" y="64" width="110" height="11" rx="2" fill="#0F172A" />
            <line x1="66" y1="86" x2="334" y2="86" stroke="#2563EB" strokeWidth="2" />
            <rect x="66" y="102" width="160" height="128" rx="3" fill="#EFF6FF" stroke="#BFDBFE" />
            <rect x="82" y="182" width="128" height="10" rx="2" fill="#2563EB" />
            <rect x="82" y="200" width="96" height="7" rx="2" fill="#64748B" />
            <rect x="242" y="102" width="92" height="58" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
            <rect x="242" y="172" width="92" height="58" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
            <rect x="254" y="118" width="60" height="7" rx="1.5" fill="#0F172A" />
            <rect x="254" y="132" width="44" height="6" rx="1.5" fill="#94A3B8" />
            <rect x="254" y="188" width="60" height="7" rx="1.5" fill="#0F172A" />
            <rect x="254" y="202" width="44" height="6" rx="1.5" fill="#94A3B8" />
          </g>
        )}

        {variant === 'wordpress-industrial' && (
          <g>
            <rect x="52" y="48" width="296" height="204" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <rect x="52" y="48" width="68" height="204" rx="5" fill="#F1F5F9" />
            <rect x="66" y="70" width="40" height="8" rx="1.5" fill="#2563EB" />
            <rect x="66" y="94" width="40" height="6" rx="1.5" fill="#94A3B8" />
            <rect x="66" y="112" width="32" height="6" rx="1.5" fill="#94A3B8" />
            <rect x="66" y="130" width="36" height="6" rx="1.5" fill="#94A3B8" />
            <rect x="138" y="68" width="190" height="74" rx="3" fill="#0F172A" />
            <rect x="156" y="94" width="110" height="10" rx="2" fill="#FFFFFF" />
            <rect x="156" y="112" width="66" height="7" rx="2" fill="#60A5FA" />
            <rect x="138" y="158" width="88" height="72" rx="3" fill="#EFF6FF" stroke="#BFDBFE" />
            <rect x="240" y="158" width="88" height="72" rx="3" fill="#F8FAFC" stroke="#E2E8F0" />
            <rect x="154" y="176" width="50" height="8" rx="1.5" fill="#2563EB" />
            <rect x="256" y="176" width="50" height="8" rx="1.5" fill="#0F172A" />
          </g>
        )}

        {variant === 'lotto-analytics' && (
          <g>
            <rect x="48" y="48" width="304" height="204" rx="5" fill="#0F172A" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <circle cx={96 + i * 52} cy="116" r="18" fill={i === 2 ? '#2563EB' : '#1E293B'} stroke={i === 2 ? '#60A5FA' : '#334155'} strokeWidth="1.5" />
                <rect x={86 + i * 52} y="112" width="20" height="8" rx="2" fill="#FFFFFF" opacity="0.85" />
              </g>
            ))}
            <rect x="76" y="164" width="248" height="58" rx="3" fill="#1E293B" />
            {[0, 1, 2, 3, 4, 5, 6].map((b) => {
              const h = [20, 34, 26, 42, 30, 38, 24][b];
              return (
                <rect
                  key={b}
                  x={94 + b * 32}
                  y={212 - h}
                  width="18"
                  height={h}
                  rx="2"
                  fill={b === 3 ? '#2563EB' : '#475569'}
                />
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}

export function ProjectCover({ project, className = '' }: ProjectCoverProps) {
  const [failed, setFailed] = useState(false);

  if (project.image && !failed) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 dark:bg-slate-900 ${className}`}>
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-50 dark:bg-slate-900 ${className}`}>
      <BlueprintArtwork
        variant={project.blueprint || 'corporate-portal'}
        index={project.index}
      />
    </div>
  );
}
