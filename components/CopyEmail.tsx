'use client';
import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from './Icons';

// A fallback beside every mailto: works when no mail app is configured, and says what happened.
export default function CopyEmail({ email, tone = 'light' }: { email: string; tone?: 'light' | 'deep' }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    clearTimeout(timer.current);
    try { await navigator.clipboard.writeText(email); setState('copied'); }
    catch { setState('failed'); }
    timer.current = setTimeout(() => setState('idle'), 4000);
  }
  return <span className={`copy-email${tone === 'deep' ? ' on-deep' : ''}`}>
    <button type="button" onClick={copy}>{state === 'copied' ? <Check size={14} /> : <Copy size={14} />}{state === 'copied' ? 'Copied' : 'Copy address'}</button>
    <span role="status" className="copy-email-status">{state === 'failed' ? 'Copy is blocked here. Select the address to copy it.' : state === 'copied' ? <span className="visually-hidden">Email address copied</span> : null}</span>
  </span>;
}
