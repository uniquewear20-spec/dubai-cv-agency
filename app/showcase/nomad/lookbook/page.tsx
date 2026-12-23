import type { Metadata } from "next";
import Walk from "@/components/showcase/nomad/Walk";

export const metadata: Metadata = { title: "Uniforms and campaign", description: "Six NOMAD uniforms, head to foot, and the campaign from the road at dawn to the fire. A concept by Zenith Dubai." };

export default function Page() {
  return <Walk />;
}
