import { ImageResponse } from 'next/og';
import { person } from '@/data/portfolio';

export const alt = `${person.name}, ${person.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#131a33', color: '#fff' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, letterSpacing: -2 }}>{person.name}</div>
          <div style={{ fontSize: 38, color: '#a9afc6', marginTop: 12 }}>{person.title}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 34, marginBottom: 24 }}>Release cycle: 10 days, now 2</div>
          <div style={{ display: 'flex', gap: 10 }}>
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} style={{ flex: 1, height: 110, background: i < 2 ? '#ffb81c' : '#2e3553' }} />
            ))}
          </div>
        </div>
      </div>
    ),
    size
  );
}
