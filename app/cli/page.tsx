import type { Metadata } from "next";
import { TextPage } from "@/components/text-page";

export const metadata: Metadata = {
  title: "Sourav Bandyopadhyay Portfolio CLI",
  description: "Source and usage for the official Sourav Bandyopadhyay Portfolio CLI to read public profile and developer resources.",
  alternates: { canonical: "/cli" },
};

export default function CliPage() {
  return (
    <TextPage eyebrow="Developers" title="Sourav Bandyopadhyay Portfolio CLI" paragraphs={[
      "The official Node.js command line reads public portfolio pages and calls the read-only MCP tools. Node.js 18 or newer is required.",
      "After the package is published to npm, install it with: npm install --global @souravbandyopadhyay/portfolio-cli. Then run sourav-portfolio profile, sourav-portfolio pages, or sourav-portfolio page /about.",
      "From a checkout of the official GitHub repository, the CLI also runs directly with node cli/index.mjs profile (or pages / page /about).",
      "The package source is in the cli directory of the official GitHub repository. Publishing requires an npm account with permission to publish this package. Set SOURAV_PORTFOLIO_URL to point the CLI at another deployment.",
    ]} />
  );
}
