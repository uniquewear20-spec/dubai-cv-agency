// Kept so every page mounts afresh; the way in is drawn by the frame (Iris in Chrome.tsx).
export default function Template({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
