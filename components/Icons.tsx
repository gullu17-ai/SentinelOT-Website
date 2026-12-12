// One stroke style for every small icon on the site.
type IconProps = { size?: number; className?: string };

function Icon({ size = 18, className, children }: IconProps & { children: React.ReactNode }) {
  return <svg aria-hidden="true" className={className ? `icon ${className}` : 'icon'} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
}

export function Arrow(props: IconProps) { return <Icon className="icon-arrow" {...props}><path d="M4 12h15M13 6l6 6-6 6" /></Icon>; }
export function ArrowUp(props: IconProps) { return <Icon className="icon-arrow-up" {...props}><path d="M12 20V5M6 11l6-6 6 6" /></Icon>; }
export function Download(props: IconProps) { return <Icon {...props}><path d="M12 4v11m-5-5 5 5 5-5M5 16v4h14v-4" /></Icon>; }
export function Expand(props: IconProps) { return <Icon {...props}><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" /></Icon>; }
export function Play(props: IconProps) { return <Icon {...props}><path d="M8 5.5v13l10-6.5-10-6.5Z" /></Icon>; }
export function Pause(props: IconProps) { return <Icon {...props}><path d="M9 5v14M15 5v14" /></Icon>; }
