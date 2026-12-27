type IconName =
  | 'admissions'
  | 'scholarships'
  | 'study-abroad'
  | 'exams'
  | 'careers'
  | 'guide'
  | 'calendar'
  | 'nodes'
  | 'verify'
  | 'shield'
  | 'arrow';

const paths: Record<IconName, React.ReactNode> = {
  // Geometric graduation cap: diamond plane + arc + tassel node
  admissions: (
    <>
      <path d="M12 4 22 9.2 12 14.4 2 9.2Z" />
      <path d="M6.5 11.8v4.1c0 1.7 2.5 3.1 5.5 3.1s5.5-1.4 5.5-3.1v-4.1" />
      <path d="M22 9.2v5" />
      <circle cx="22" cy="16.4" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  // Award medal with orbit ring
  scholarships: (
    <>
      <circle cx="12" cy="9" r="5.2" />
      <path d="m12 6.2 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3Z" />
      <path d="m8.6 13.2-1.7 7 5.1-2.8 5.1 2.8-1.7-7" />
    </>
  ),
  // Globe with orbit
  'study-abroad': (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <path d="M4.5 12h15M12 4.5c2.2 2.1 3.3 4.6 3.3 7.5S14.2 17.4 12 19.5c-2.2-2.1-3.3-4.6-3.3-7.5S9.8 6.6 12 4.5Z" />
      <path d="M3.8 18.8c4.8 2.4 11.6 2.4 16.4 0" strokeDasharray="2.5 3" />
    </>
  ),
  // Exam sheet with check circuit
  exams: (
    <>
      <path d="M7 3.5h7L19 8v12.5H7Z" />
      <path d="M14 3.5V8h5M10 12h5M10 15.5h3" />
      <path d="m14.8 16.8 1.5 1.5 2.7-3" />
    </>
  ),
  // Briefcase / route nodes
  careers: (
    <>
      <rect x="3.5" y="8" width="17" height="11" rx="2.5" />
      <path d="M9 8V6.5A2.5 2.5 0 0 1 11.5 4h1A2.5 2.5 0 0 1 15 6.5V8M3.5 13h17" />
      <circle cx="12" cy="13" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  guide: (
    <>
      <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H20v17.5H7.5A2.5 2.5 0 0 0 5 22Z" />
      <path d="M5 19.5V4.5M9 7h7M9 10.5h5" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <circle cx="8.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  nodes: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="8" r="2.5" />
      <circle cx="9" cy="18" r="2.5" />
      <path d="m8.2 7.2 7.3.4M7.4 8.3l.9 7.2M16 10.2l-4.8 5.8" />
    </>
  ),
  verify: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5M8 10.5l1.8 1.8 3.4-3.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 20 6v6c0 4.8-3.4 7.8-8 9-4.6-1.2-8-4.2-8-9V6Z" />
      <path d="m8.8 12 2.1 2.1 4.3-4.4" />
    </>
  ),
  arrow: <path d="M5 19 19 5M9 5h10v10" />,
};

export function Icon({
  name,
  size = 24,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const key = (name in paths ? name : 'guide') as IconName;
  return (
    <svg
      className={className ? `va-icon ${className}` : 'va-icon'}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[key]}
    </svg>
  );
}
