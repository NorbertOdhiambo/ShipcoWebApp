const iconPaths: Record<string, string[]> = {
  grid: ["M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"],
  website: ["M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01"],
  inbox: ["M4 5h16v14H4zM4 14h4l2 2h4l2-2h4"],
  document: ["M6 3h9l3 3v15H6zM14 3v5h5M9 12h6M9 16h6"],
  briefcase: ["M4 7h16v12H4zM9 7V4h6v3M4 12h16M10 12v2h4v-2"],
  users: [
    "M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 11a3 3 0 1 0 0-6M22 20v-2a4 4 0 0 0-3-3.87",
  ],
  route: [
    "M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 17h3a3 3 0 0 0 3-3v-3a4 4 0 0 1 4-4",
  ],
  shield: ["M12 3l8 3v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6zM9 12l2 2 4-5"],
  bell: ["M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"],
  history: ["M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"],
  settings: [
    "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1.6 1.1V21h-4v-.08A1.7 1.7 0 0 0 8 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 3.6 15a1.7 1.7 0 0 0-1.1-1.6H2v-4h.08A1.7 1.7 0 0 0 3.6 8a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 8 3.6a1.7 1.7 0 0 0 1.6-1.1V2h4v.08A1.7 1.7 0 0 0 15 3.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 20.4 8a1.7 1.7 0 0 0 1.1 1.6h.5v4h-.08A1.7 1.7 0 0 0 19.4 15z",
  ],
  layers: ["M12 2l9 5-9 5-9-5zM3 12l9 5 9-5M3 17l9 5 9-5"],
  search: ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35"],
  menu: ["M4 7h16M4 12h16M4 17h16"],
  chevron: ["M9 18l6-6-6-6"],
  arrow: ["M5 12h14M13 6l6 6-6 6"],
  eye: ["M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  lock: ["M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3"],
  mail: ["M3 5h18v14H3zM3 6l9 8 9-8"],
  external: ["M14 4h6v6M20 4l-9 9M18 13v7H4V6h7"],
  dot: ["M12 12h.01"],
};

export function AdminIcon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg className="admin-icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {(iconPaths[name] ?? iconPaths.grid).map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
