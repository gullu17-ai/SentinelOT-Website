import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
export const dynamic = 'force-static';
// Link preview: the home hero in miniature, with the real Overview capture (retained lab data).
export function GET() {
  const read = (file: string) => readFileSync(join(process.cwd(), 'public/media', file)).toString('base64');
  const mark = read('sentinelot-mark.svg');
  const overview = read('overview-current.jpg');
  return new ImageResponse(<div style={{ display: 'flex', background: '#ffffff', width: '100%', height: '100%', color: '#0b1d24', fontFamily: 'sans-serif', position: 'relative' }}>
    <div style={{ display: 'flex', flexDirection: 'column', width: 560, padding: '60px 0 56px 64px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><img src={`data:image/svg+xml;base64,${mark}`} width={64} height={40} alt="" /><div style={{ display: 'flex', fontWeight: 700, fontSize: 32, letterSpacing: '-1px' }}>Sentinel<span style={{ color: '#4b6107' }}>OT</span></div></div>
      <div style={{ display: 'flex', marginTop: 54, fontSize: 54, fontWeight: 700, lineHeight: 1.06, letterSpacing: '-2.2px' }}>See what’s talking to your PLCs. Know why it was flagged.</div>
      <div style={{ display: 'flex', marginTop: 24, fontSize: 22, lineHeight: 1.4, color: '#3a4c52' }}>Passive, offline-first monitoring for Modbus TCP, S7comm, DNP3 and EtherNet/IP.</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'auto', fontSize: 18, color: '#3a4c52' }}><div style={{ display: 'flex', width: 12, height: 12, borderRadius: 6, background: '#9bbd17' }} />Research prototype · FAST NUCES Islamabad</div>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', position: 'absolute', left: 660, top: 92, width: 760, border: '1px solid #cbd4d1', borderRadius: 14, overflow: 'hidden', boxShadow: '0 30px 60px -30px rgba(11,29,36,.45)', background: '#fff' }}>
      <div style={{ display: 'flex', height: 34, alignItems: 'center', padding: '0 14px', background: '#f6f7f6', borderBottom: '1px solid #e2e7e5', fontSize: 14, color: '#5a6a6f' }}>sentinelot / overview</div>
      <img src={`data:image/jpeg;base64,${overview}`} width={760} height={428} alt="" />
    </div>
  </div>, { width: 1200, height: 630 });
}
