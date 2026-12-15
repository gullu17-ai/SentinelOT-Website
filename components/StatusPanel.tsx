import { lastUpdated, projectStatus } from '@/lib/content';
import { Check, Clock } from './Icons';

// A plain checklist of what runs in the lab today and what is still planned.
export default function StatusPanel({ title = 'Where SentinelOT stands' }: { title?: string }) {
  return <div className="status-panel">
    <div className="status-panel-head"><strong>{title}</strong><span>As of {lastUpdated.label}</span></div>
    <ul>{projectStatus.map(item => <li key={item.label} className={`status-item is-${item.state}`}>
      <span className="status-icon">{item.state === 'lab' ? <Check size={15} /> : <Clock size={15} />}</span>
      <div><strong>{item.label}</strong><span>{item.detail}</span></div>
      <em>{item.state === 'lab' ? 'In the lab' : 'Planned'}</em>
    </li>)}</ul>
  </div>;
}
