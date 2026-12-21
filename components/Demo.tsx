'use client';
import { useState } from 'react';
import { captureEvidence, demoMedia, screenshotSizes, screenshotSrcSet, views } from '@/lib/content';
const alertStill = views.find(view => view.id === 'alerts')!;

export default function Demo() {
 const [error, setError] = useState(false);
 return <div className="demo-layout">
   <div className="demo-evidence">
    {demoMedia ? <><video controls playsInline preload="metadata" poster={demoMedia.poster} onError={() => setError(true)}><source src={demoMedia.src} type="video/mp4" /><track kind="captions" src={demoMedia.captions} srcLang="en" label="English" default />Your browser does not support this video.</video>{error && <p role="alert">The demo could not be loaded. The transcript below remains available.</p>}<details><summary>Read the transcript</summary><p className="transcript">{demoMedia.transcript}</p></details></> : <><div className="window"><div className="window-bar"><span className="mono">sentinelot / alerts</span><span className="window-state">Retained lab data</span></div><img src={alertStill.image} srcSet={screenshotSrcSet(alertStill.image)} sizes={screenshotSizes.demo} alt={alertStill.alt} width={captureEvidence.width} height={captureEvidence.height} loading="lazy" /></div><div className="recording-note"><p><strong>Demo recording pending.</strong> The verified recording, captions and transcript have not been supplied. This still was captured from the running prototype on {captureEvidence.date}. {captureEvidence.context}.</p></div></>}
   </div>
   <div className="demo-story"><strong>{demoMedia ? 'Inside the demonstration' : 'Planned demonstration sequence'}</strong><ol>
     <li><strong>Establish normal behaviour</strong><p>FUXA displays the tank level, setpoint and pump state during ordinary operation.</p></li>
     <li><strong>Make a controlled lab write</strong><p>An explicit test changes a process value in the isolated lab.</p></li>
     <li><strong>Observe the process change</strong><p>Compare the resulting values with the normal tank behaviour.</p></li>
     <li><strong>Trace the alert</strong><p>Review the matching SentinelOT rule and associated protocol evidence.</p></li>
   </ol><p className="small-copy">A lab scenario demonstrates a specific path. It does not establish detection effectiveness in an operating plant.</p></div>
 </div>;
}
