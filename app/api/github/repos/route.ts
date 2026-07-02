import { getServerSession } from "@/features/auth/actions";
import { getUserInstallationId } from "@/features/github/server/installation";
import { getInstallationReposPage } from "@/features/github/server/repos";
import { getRepoSyncStatuses } from "@/features/repo-sync/server/repo-sync";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  console.log("1. API hit");

  const session = await getServerSession();
  console.log("2. Session:", !!session);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const installationId = await getUserInstallationId(session.user.id);
  console.log("3. Installation:", installationId);

  if (!installationId) {
    return NextResponse.json({ error: "GitHub App not connected" }, { status: 400 });
  }

  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page") ?? "1"));

  console.log("4. Before getInstallationReposPage");

  const data = await getInstallationReposPage(installationId, page);

  console.log("5. After getInstallationReposPage");

  const repoFullNames = data.repos.map((repo) => repo.fullName);

  console.log("6. Before getRepoSyncStatuses");

  const syncStatuses = await getRepoSyncStatuses(repoFullNames);

  console.log("7. After getRepoSyncStatuses");

  const repos = data.repos.map((repo) => ({
    ...repo,
    syncStatus: syncStatuses[repo.fullName] ?? null,
  }));

  console.log("8. Returning response");

  return NextResponse.json({ ...data, repos });
}