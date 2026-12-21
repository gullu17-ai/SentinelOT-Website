// One stroke style for every small icon on the site.
type IconProps = { size?: number; className?: string };

function Icon({ size = 18, className, children }: IconProps & { children: React.ReactNode }) {
  return <svg aria-hidden="true" className={className ? `icon ${className}` : 'icon'} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
}

export function Arrow(props: IconProps) { return <Icon className="icon-arrow" {...props}><path d="M4 12h15M13 6l6 6-6 6" /></Icon>; }
export function ArrowLeft(props: IconProps) { return <Icon className="icon-arrow-left" {...props}><path d="M20 12H5M11 6l-6 6 6 6" /></Icon>; }
export function ArrowUp(props: IconProps) { return <Icon className="icon-arrow-up" {...props}><path d="M12 20V5M6 11l6-6 6 6" /></Icon>; }
export function Download(props: IconProps) { return <Icon {...props}><path d="M12 4v11m-5-5 5 5 5-5M5 16v4h14v-4" /></Icon>; }
export function Expand(props: IconProps) { return <Icon {...props}><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></Icon>; }
export function Play(props: IconProps) { return <Icon {...props}><path d="M8 5.5v13l10-6.5-10-6.5Z" /></Icon>; }
export function Pause(props: IconProps) { return <Icon {...props}><path d="M9 5v14M15 5v14" /></Icon>; }
export function ArrowDown(props: IconProps) { return <Icon {...props}><path d="M12 4v15M6 13l6 6 6-6" /></Icon>; }
export function ArrowLeftRight(props: IconProps) { return <Icon {...props}><path d="M3.5 12h17M7.5 8l-4 4 4 4M16.5 8l4 4-4 4" /></Icon>; }
export function Menu(props: IconProps) { return <Icon {...props}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>; }
export function Close(props: IconProps) { return <Icon {...props}><path d="M6 6l12 12M18 6 6 18" /></Icon>; }
export function Check(props: IconProps) { return <Icon {...props}><path d="m5 12.5 4.5 4.5L19 7.5" /></Icon>; }
export function Clock(props: IconProps) { return <Icon {...props}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Icon>; }
export function Lock(props: IconProps) { return <Icon {...props}><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></Icon>; }
export function Copy(props: IconProps) { return <Icon {...props}><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" /></Icon>; }
export function Rules(props: IconProps) { return <Icon {...props}><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" /></Icon>; }
export function Eye(props: IconProps) { return <Icon {...props}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></Icon>; }
export function Nodes(props: IconProps) { return <Icon {...props}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="8.5" y="14" width="7" height="7" rx="1.5" /><path d="M6.5 10v2h11v-2M12 12v2" /></Icon>; }
export function Inspect(props: IconProps) { return <Icon {...props}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.9-4.9M10.5 7.5v3.5M10.5 13.6v.01" /></Icon>; }
export function Shield(props: IconProps) { return <Icon {...props}><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m8.8 12 2.2 2.2 4.4-4.4" /></Icon>; }
export function Drop(props: IconProps) { return <Icon {...props}><path d="M12 3.5s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11Z" /><path d="M9 15a3 3 0 0 0 3 3" /></Icon>; }
export function Waves(props: IconProps) { return <Icon {...props}><path d="M3 8c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 13c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M3 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" /></Icon>; }
export function Bolt(props: IconProps) { return <Icon {...props}><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z" /></Icon>; }
export function Factory(props: IconProps) { return <Icon {...props}><path d="M3 20.5V10l5 3V10l5 3V10l5 3V4.5h3v16H3Z" /><path d="M7 17h2M12 17h2" /></Icon>; }

// Lookup tables so content in lib/content.ts stays plain data.
export const capabilityIcons: Record<string, (props: IconProps) => React.ReactElement> = { monitoring: Eye, discovery: Nodes, detection: Inspect, vulnerabilities: Shield };
export const applicationIcons: Record<string, (props: IconProps) => React.ReactElement> = { 'Water treatment': Drop, Hydropower: Waves, 'Electrical utilities': Bolt, Manufacturing: Factory };
