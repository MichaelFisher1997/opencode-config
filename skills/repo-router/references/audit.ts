import { $ } from "bun";
import { chdir } from "node:process";

chdir(import.meta.dir);
const owners = ["MichaelFisher1997", "OpenStaticFish", "portyard-infra", "GoDiffy"];
const excluded = (id: string) => /\/github-activity-read-canary$/i.test(id);
const index = await Bun.file("ownership.md").text();
const revisions = new Map<string, string>();
for (const [, id, path] of index.matchAll(/\[([\w.-]+\/[\w.-]+)\]\((repos\/[^)]+\.md)\)/g)) {
  if (path !== `repos/${id}.md` || revisions.has(id) || excluded(id)) {
    throw new Error(`Invalid or duplicate entry: ${id}`);
  }
  const card = await Bun.file(path).text();
  const revision = card.match(/\/tree\/([0-9a-f]{40})\)/)?.[1];
  if (!revision || !card.startsWith(`# ${id}\n`) ||
      !card.includes(`https://github.com/${id}/tree/${revision}`)) {
    throw new Error(`Check identity and snapshot in ${path}`);
  }
  revisions.set(id, revision);
}
if (!revisions.size) throw new Error("Empty index");
for await (const path of new Bun.Glob("repos/**/*.md").scan(".")) {
  if (!revisions.has(path.slice(6, -3))) throw new Error(`Unindexed card: ${path}`);
}
const relationships = await Bun.file("relationships.md").text();
for (const [, id] of relationships.matchAll(/\(repos\/([^)]+)\.md\)/g)) {
  if (!revisions.has(id)) throw new Error(`Broken relationship: ${id}`);
}
console.log(`${revisions.size} indexed cards checked`);
if (Bun.argv.includes("--local")) process.exit(0);

const discover = Bun.argv.includes("--discover");
const since = new Date(Date.now() - 14 * 86400000).toISOString().split(".")[0] + "Z";
const candidates = new Set<string>();
for (const owner of owners) {
  const path = owner === owners[0] ? "user/repos?affiliation=owner" : `orgs/${owner}/repos?type=all`;
  const rows = await $`gh api --paginate ${path + "&per_page=100"} --jq ${".[] | [.full_name,.pushed_at,.archived] | @tsv"}`.text();
  for (const row of rows.trim().split("\n")) {
    const [id, pushed, archived] = row.split("\t");
    if (!id || excluded(id)) continue;
    if (archived === "true") {
      if (revisions.has(id)) console.log("archived", id);
    } else if (pushed >= since) candidates.add(id);
  }
  if (!discover) continue;
  const query = `q=${owner === owners[0] ? "user" : "org"}:${owner} updated:>=${since}`;
  const filter = `if .incomplete_results or .total_count > 1000 then "partial" else .items[].repository_url end`;
  const urls = await $`gh api -X GET search/issues -f ${query} -f per_page=100 --paginate --jq ${filter}`.text();
  for (const url of urls.split("\n").filter(Boolean)) {
    if (url === "partial") throw new Error(`Partial issue search: ${owner}`);
    candidates.add(url.split("/").slice(-2).join("/"));
  }
}
for (const id of candidates) {
  if (discover && !excluded(id) && !revisions.has(id)) console.log("candidate", id);
}
for (const [id, sha] of revisions) {
  const result = await $`gh api ${"repos/" + id + "/commits/HEAD"} --jq .sha`.quiet().nothrow();
  if (result.exitCode) {
    console.log("unknown", id);
    process.exitCode = 1;
  } else if (result.text().trim() !== sha) {
    console.log("review", id, sha, result.text().trim());
  }
}
