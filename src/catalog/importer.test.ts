// @vitest-environment node
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";

test("checking a local export reports missing and stale files without replacing them", () => {
  const root = mkdtempSync(join(tmpdir(), "showcase-test-"));
  try {
    const source = join(root, "source");
    const dir = join(source, "exports/skills-catalog/v1");
    const script = join(root, "scripts/import-skills-catalog.mjs");
    const output = join(root, "public/assets/skills-data.js");
    mkdirSync(join(source, ".git"), { recursive: true });
    mkdirSync(dir, { recursive: true });
    mkdirSync(join(root, "scripts"));
    copyFileSync("scripts/import-skills-catalog.mjs", script);
    for (const file of ["catalog", "proof", "manifest"]) {
      writeFileSync(join(dir, file + ".json"), JSON.stringify({
        schema_version: "skills-catalog.v1", skill_count: 0, skills: [],
        source_commit: "sample", source_fingerprint: "matching"
      }));
    }
    const run = (...args: string[]) => spawnSync(process.execPath, [script, ...args], {
      cwd: root, encoding: "utf8",
      env: { ...process.env, SKILLS_REPO_URL: source, SKILLS_REPO_REF: "WORKTREE" }
    });

    expect(run("--check").status).toBe(1);
    expect(existsSync(output)).toBe(false);
    expect(run().status).toBe(0);
    expect(run("--check").status).toBe(0);
    writeFileSync(output, "stale fixture");
    const result = run("--check");
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("skills-data.js");
    expect(readFileSync(output, "utf8")).toBe("stale fixture");
    const proof = join(dir, "proof.json");
    writeFileSync(proof, readFileSync(proof, "utf8").replace("matching", "mixed"));
    const mixed = run();
    expect(mixed.status).toBe(1);
    expect(mixed.stderr).toContain("Inconsistent export source_fingerprint");
    expect(readFileSync(output, "utf8")).toBe("stale fixture");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
