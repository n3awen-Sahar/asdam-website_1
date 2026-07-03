interface Props {
  title: string;
  className?: string;
}

const ICON_PATHS: Record<string, React.ReactNode> = {
  الجودة: (
    <path
      d="M6 3h12l3 5-9 13L3 8l3-5Z M3 8h18M9 3l3 5 3-5M12 8l-3 13M12 8l3 13"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  الابتكار: (
    <path
      d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.5.4.9 1 1 1.7l.1.5h5l.1-.5c.1-.7.5-1.3 1-1.7A6 6 0 0 0 12 3Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  "التسليم السريع": (
    <path
      d="M3 16V6a1 1 0 0 1 1-1h9v11M3 16h10M3 16a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm0-6h4l4 4v2h-2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  الثقة: (
    <path
      d="M12 3l8 3v6c0 4.5-3 7.7-8 9-5-1.3-8-4.5-8-9V6l8-3Z M9 12l2 2 4-4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  الاعتماد: (
    <path
      d="M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z M8.2 13.5 7 21l5-2 5 2-1.2-7.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  "فريق احترافي": (
    <path
      d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7 1a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3 20v-.5C3 16.5 5.7 14 9 14s6 2.5 6 5.5v.5M15 15.2c2.3.4 4 2 4 4.3v.5h2v-.5c0-2.2-1.5-4-3.6-4.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
};

export default function FeatureIcon({ title, className }: Props) {
  const path = ICON_PATHS[title];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
    >
      {path ?? <path d="M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}
