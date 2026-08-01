import { NextResponse } from "next/server";

import {
  getLatestProjects,
  toPublicProject,
} from "@/lib/projects";
import { siteConfig } from "@/lib/site-config";

const DEFAULT_LIMIT = 3;
const CACHE_CONTROL =
  "public, s-maxage=3600, stale-while-revalidate=86400";

function resolveBaseUrl(request: Request): string {
  const origin = new URL(request.url).origin;
  if (
    origin.includes("localhost") ||
    origin.includes("127.0.0.1")
  ) {
    return origin;
  }
  return siteConfig.url;
}

function parseLimit(value: string | null): number {
  if (!value) return DEFAULT_LIMIT;
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) return DEFAULT_LIMIT;
  return parsed;
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = parseLimit(searchParams.get("limit"));
  const baseUrl = resolveBaseUrl(request);

  const projects = getLatestProjects(limit).map((project) =>
    toPublicProject(project, baseUrl),
  );

  return NextResponse.json(
    {
      projects,
      meta: {
        count: projects.length,
        limit,
        source: siteConfig.url,
      },
    },
    {
      headers: {
        "Cache-Control": CACHE_CONTROL,
        "Access-Control-Allow-Origin": siteConfig.links.portfolio.replace(
          /\/$/,
          "",
        ),
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    },
  );
}

export function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": siteConfig.links.portfolio.replace(
        /\/$/,
        "",
      ),
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
    },
  });
}
