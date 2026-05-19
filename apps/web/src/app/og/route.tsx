import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';

export const runtime = 'edge';

const BG = '#0F0907';
const FLAME = '#A56A3A';
const PAPER = '#ECE5D3';
const MUTED = '#A19686';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get('title') || 'Tizimla').slice(0, 80);
  const eyebrow = (searchParams.get('eyebrow') || 'Tizimla').slice(0, 40);
  const subtitle = searchParams.get('subtitle')?.slice(0, 140) ?? '';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 88px',
          backgroundColor: BG,
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(255,90,53,0.18), transparent 60%)',
          color: PAPER,
          fontFamily: 'Georgia, serif',
        }}
      >
        {/* Top: brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 999,
              border: `1.5px solid ${PAPER}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: FLAME,
              }}
            />
          </div>
          <span
            style={{
              fontStyle: 'italic',
              fontSize: 32,
              letterSpacing: -1,
              color: PAPER,
            }}
          >
            tizimla
          </span>
        </div>

        {/* Middle: eyebrow + title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span
            style={{
              fontSize: 16,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: MUTED,
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            {eyebrow}
          </span>
          <span
            style={{
              fontSize: 96,
              fontStyle: 'italic',
              lineHeight: 0.98,
              letterSpacing: -3,
              color: PAPER,
              maxWidth: 1000,
            }}
          >
            {title}
          </span>
          {subtitle && (
            <span
              style={{
                fontSize: 28,
                color: MUTED,
                maxWidth: 900,
                fontFamily: 'system-ui, sans-serif',
                lineHeight: 1.4,
              }}
            >
              {subtitle}
            </span>
          )}
        </div>

        {/* Bottom: domain */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 18,
            color: MUTED,
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <span>tizimla.uz</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: FLAME }} />
            <span style={{ color: FLAME }}>We build systems</span>
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}
