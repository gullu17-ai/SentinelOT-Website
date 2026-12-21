'use client';
import { useEffect, useRef, useState } from 'react';
import { captureEvidence, screenshotSizes, screenshotSrcSet, views } from '@/lib/content';
import { Expand } from './Icons';

// Product tour: every dashboard view as a tab, shown inside a console window frame.
export default function ProductGallery({ initial = 0 }: { initial?: number }) {
  const [active, setActive] = useState(initial);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const screenshot = useRef<HTMLImageElement>(null);
  const view = views[active];
  useEffect(() => {
    if (screenshot.current?.complete && screenshot.current.naturalWidth > 0) setLoaded(true);
  }, [active, retry]);
  function select(index: number, focus = false) {
    if (index !== active) { setActive(index); setLoaded(false); setError(false); }
    if (focus) document.getElementById(`tab-${views[index].id}`)?.focus();
  }
  return <div className="tour">
    <div className="tour-tabs" role="tablist" aria-label="Dashboard views" aria-orientation="vertical" onKeyDown={e => {
      let next = active;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (active + 1) % views.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (active + views.length - 1) % views.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = views.length - 1;
      else return;
      e.preventDefault(); select(next, true);
    }}>
      {views.map((v, i) => <button key={v.id} id={`tab-${v.id}`} className="tour-tab" role="tab" aria-selected={i === active} aria-controls={`panel-${v.id}`} tabIndex={i === active ? 0 : -1} onClick={() => select(i)}><strong>{v.name}</strong><span>{v.description}</span></button>)}
    </div>
    <div className="tour-stage" role="tabpanel" id={`panel-${view.id}`} aria-labelledby={`tab-${view.id}`}>
      <p className="lede tour-description">{view.description}</p>
      <div className="window" aria-busy={!loaded && !error}>
        <div className="window-bar"><span className="mono">sentinelot / {view.id}</span><span className="window-state">Retained lab data</span></div>
        <div className="window-media">
          {error
            ? <p className="image-message" role="alert">This screenshot could not load. <button className="button small secondary" onClick={() => { setError(false); setLoaded(false); setRetry(retry + 1); }}>Try again</button></p>
            : <img ref={screenshot} key={`${view.image}-${retry}`} src={view.image} srcSet={screenshotSrcSet(view.image)} sizes={screenshotSizes.tour} alt={view.alt} width={captureEvidence.width} height={captureEvidence.height} onLoad={() => setLoaded(true)} onError={() => setError(true)} onClick={() => dialog.current?.showModal()} className="zoomable" loading="lazy" decoding="async" />}
          {!error && <button className="expand-button" onClick={() => dialog.current?.showModal()}><Expand size={14} /> Enlarge<span className="visually-hidden"> {view.name} screenshot</span></button>}
        </div>
      </div>
      <div className="tour-meta"><span>{captureEvidence.caption}</span><span>{captureEvidence.context}</span></div>
    </div>
    <dialog ref={dialog} className="image-dialog" aria-label={`${view.name} screenshot`} onClick={e => { if (e.target === dialog.current) dialog.current?.close(); }}>
      <div className="dialog-bar"><strong>{view.name}</strong><button className="button small" onClick={() => dialog.current?.close()}>Close</button></div>
      <p>Scroll horizontally on small screens to inspect the original capture.</p>
      <div className="full-image"><img src={view.image} alt={view.alt} width={captureEvidence.width} height={captureEvidence.height} loading="lazy" decoding="async" /></div>
    </dialog>
  </div>;
}
