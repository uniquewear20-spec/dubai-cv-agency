// Every NOMAD page enters with the same short curtain: a horizon line sweeps across and the page rises.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="du-page">{children}</div>;
}
