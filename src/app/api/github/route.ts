import { NextResponse } from "next/server";
import { getGitHubRepositories } from "@/lib/github";

export async function GET() {
  const repos = await getGitHubRepositories();
  return NextResponse.json({ repos, total: repos.length });
}
