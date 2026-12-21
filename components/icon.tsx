const paths: Record<string, string> = {
  arrow: "M4 12h16m-6-6 6 6-6 6",
  down: "m6 9 6 6 6-6",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M19 19l-1.5-1.5m0-11L19 5M5 19l1.5-1.5",
  moon: "M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z",
  chat: "M21.3 11.8A9.3 9.3 0 0 1 7.5 20l-5 1.4 1.4-4.9A9.3 9.3 0 1 1 21.3 11.8Z",
  call: "M6 3H3Q2 20 20 21l1-5-5-2-2 2q-5-2-6-6l2-2-2-5Z",
  mail: "M2 5h20v14H2zM2 6l10 8L22 6",
  check: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M7.5 12.5l3 3 6-6.5",
  leaf: "M3 20C1 9 10 5 21 3c0 12-5 19-18 17Zm0 0 11-10",
  wl: "M3 12h4l2-6 4 12 2-6h6",
  pc: "M12 2v4m0 12v4M2 12h4m12 0h4M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  th: "M12 11c-3-4-6-6-9-6v4q0 5 4 5c-2 6 3 8 5 3 2 5 7 3 5-3q4 0 4-5V5q-5 0-9 6Zm0 0v6",
  db: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  fe: "M12 21v-8M12 15C12 10 9 7 4 7Q4 15 12 15ZM12 12Q12 4 20 4 20 12 12 12Z",
  pg: "M12 21S2 15 2 9a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3C22 15 12 21 12 21Z",
};
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={"icon " + name}
    >
      <path d={paths[name]} />
      {name === "chat" && (
        <path
          fill="currentColor"
          stroke="none"
          d="M7.2 7.6C7.7 7 8 7 8.6 7h.5c.4 0 .55.18.7.52l1 2.32c.1.28.06.55-.12.79l-.82 1.03c.87 1.47 1.95 2.39 3.5 3.04l1-1.23c.2-.25.46-.31.8-.16l2.3 1.1c.35.17.42.32.39.68-.11 1.47-1.45 2.4-2.86 2.37-3.48-.1-8.57-5.02-8.57-8.05 0-.7.28-1.32.78-1.81Z"
        />
      )}
    </svg>
  );
}
