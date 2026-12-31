import { getSiteUrl } from "@/lib/site";

export function getOpenApiDocument(baseUrl = getSiteUrl()) {
  return {
    openapi: "3.1.0",
    info: {
      title: "Sourav Bandyopadhyay Portfolio API",
      version: "1.0.0",
      description:
        "Public read surfaces and contact form. Stable API operations use /api/v1/. Breaking changes receive a new URL version; deprecations use Deprecation and Sunset headers and at least six months notice. No authentication. This is not the Vercel platform API.",
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/": {
        get: {
          operationId: "getHomepage",
          summary: "Portfolio homepage",
          responses: {
            "200": {
              description: "HTML for browsers, or Markdown when Accept prefers text/markdown.",
              content: {
                "text/html": { schema: { type: "string" } },
                "text/markdown": { schema: { type: "string" } },
              },
            },
          },
        },
      },
      "/llms.txt": {
        get: {
          operationId: "getLlmsTxt",
          summary: "Agent instructions, including when to use this site",
          responses: {
            "200": {
              description: "Plain-text llms.txt",
              content: { "text/plain": { schema: { type: "string" } } },
            },
          },
        },
      },
      "/docs": {
        get: {
          operationId: "getDeveloperResources",
          summary: "Sourav Bandyopadhyay developer resources",
          responses: {
            "200": {
              description: "Developer resources page",
              content: {
                "text/html": { schema: { type: "string" } },
                "text/markdown": { schema: { type: "string" } },
              },
            },
          },
        },
      },
      "/mcp": {
        post: {
          operationId: "postMcp",
          summary: "Stateless Streamable HTTP MCP endpoint",
          description:
            "Send a JSON-RPC initialize, tools/list, or tools/call message. Accept must include application/json and text/event-stream. Tools are read-only: get_profile, list_pages, get_page.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { type: "object" },
              },
            },
          },
          responses: {
            "200": { description: "JSON-RPC result" },
            "202": { description: "Accepted notification" },
            "400": { description: "Accept header or protocol version rejected" },
            "405": { description: "GET and DELETE are not used on this stateless server" },
          },
        },
      },
      "/api/send": {
        post: {
          operationId: "submitContact",
          summary: "Submit the public contact form",
          description:
            "Sends name, email, and message through Resend. The recipient is the email address in the body. No authentication.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "email", "message"],
                  properties: {
                    name: { type: "string" },
                    email: { type: "string", format: "email" },
                    message: { type: "string" },
                  },
                  additionalProperties: false,
                },
              },
            },
          },
          responses: {
            "200": { description: "Resend accepted the message" },
            "405": { description: "Method not allowed", headers: { Allow: { schema: { type: "string", example: "POST" } } }, content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "400": { description: "Invalid JSON", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "422": { description: "Invalid contact fields", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "502": { description: "Email provider rejected the request", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "503": { description: "Email service unavailable", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "500": { description: "Unexpected server error", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
          },
        },
      },
      "/api/v1/send": {
        post: {
          operationId: "submitContactV1",
          summary: "Submit the public contact form (v1)",
          description: "Stable v1 path for the contact form. The legacy /api/send path remains available for compatibility.",
          requestBody: {
            required: true,
            content: { "application/json": { schema: { type: "object", required: ["name", "email", "message"], properties: { name: { type: "string", minLength: 1 }, email: { type: "string", format: "email", minLength: 1 }, message: { type: "string", minLength: 1 } }, additionalProperties: false } } },
          },
          responses: {
            "200": { description: "Message accepted by the email provider" },
            "405": { description: "Method not allowed", headers: { Allow: { schema: { type: "string", example: "POST" } } }, content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "400": { description: "Malformed JSON or invalid body", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "422": { description: "Invalid contact fields", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "502": { description: "Email provider rejected the request", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "503": { description: "Email service unavailable", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
            "500": { description: "Unexpected server error", content: { "application/problem+json": { schema: { $ref: "#/components/schemas/ApiProblem" } } } },
          },
        },
      },
    },
    components: {
      schemas: {
        ApiProblem: {
          type: "object",
          description: "RFC 9457 Problem Details with stable machine-readable code and resolution hint.",
          required: ["type", "title", "status", "code", "detail", "resolution"],
          properties: {
            type: { type: "string", format: "uri" },
            title: { type: "string" },
            status: { type: "integer" },
            code: { type: "string", example: "INVALID_FIELDS" },
            detail: { type: "string" },
            resolution: { type: "string" },
          },
          additionalProperties: false,
        },
      },
    },
  };
}

export function getApiCatalog(baseUrl = getSiteUrl()) {
  return {
    linkset: [
      {
        anchor: `${baseUrl}/`,
        "service-desc": [
          {
            href: `${baseUrl}/openapi.json`,
            type: "application/openapi+json",
          },
        ],
        "service-doc": [
          {
            href: `${baseUrl}/docs`,
            type: "text/html",
          },
        ],
      },
    ],
  };
}
