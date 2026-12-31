import type { Metadata } from "next";
import Link from "next/link";
import { TextPage } from "@/components/text-page";
import { DOCS_PARAGRAPHS } from "@/lib/agent-content";

export const metadata: Metadata = {
  title: "Sourav Bandyopadhyay Portfolio API and Developer Resources",
  description:
    "Developer resources for Sourav Bandyopadhyay's portfolio: Markdown negotiation, OpenAPI, the API catalog, and a read-only MCP server.",
  alternates: { canonical: "/docs" },
};

const resources = [
  { href: "/llms.txt", label: "llms.txt" },
  { href: "/openapi.json", label: "OpenAPI description" },
  { href: "/.well-known/api-catalog", label: "API catalog" },
  { href: "/.well-known/mcp", label: "MCP discovery" },
  { href: "/.well-known/mcp/server-card.json", label: "MCP server card" },
  { href: "/mcp", label: "Streamable HTTP MCP endpoint" },
  { href: "/sitemap.xml", label: "Sitemap" },
];

export default function DocsPage() {
  return (
    <TextPage
      eyebrow="Developers"
      title="Sourav Bandyopadhyay Portfolio API and Developer Resources"
      paragraphs={DOCS_PARAGRAPHS}
    >
      <ul className="list-disc space-y-2 pl-5">
        {resources.map((resource) => (
          <li key={resource.href}>
            <Link href={resource.href} className="underline-offset-4 hover:underline">
              {resource.label}
            </Link>
          </li>
        ))}
      </ul>
      <p>
        Call the MCP server with POST and an initialize JSON-RPC message. Tools are get_profile, list_pages, and get_page.
      </p>
      <h2 className="mt-8 text-xl font-semibold">API versioning and errors</h2>
      <p>Use the versioned contact endpoint at <code>/api/v1/send</code>. The original <code>/api/send</code> path remains available for compatibility. Breaking API changes use a new URL version. Any deprecation will be announced with <code>Deprecation</code> and <code>Sunset</code> response headers and at least six months notice.</p>
      <p>Errors use RFC 9457 <code>application/problem+json</code> with a stable <code>code</code>, human-readable <code>detail</code>, and <code>resolution</code> hint.</p>
      <h2 className="mt-8 text-xl font-semibold">Official CLI</h2>
      <p><code>@souravbandyopadhyay/portfolio-cli</code> provides a Node.js command line for the public portfolio resources. See the <Link href="/cli" className="underline-offset-4 hover:underline">CLI guide</Link> and <a href="https://github.com/SouravBandyopadhyay/SouravBandyopadhyay.github.io" className="underline-offset-4 hover:underline">official GitHub repository</a>.</p>
    </TextPage>
  );
}
