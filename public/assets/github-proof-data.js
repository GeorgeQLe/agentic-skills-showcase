window.SKILLS_SHOWCASE_GITHUB_PROOF_DATA = {
  "schemaVersion": "skills-catalog.v1",
  "generatedAt": "2026-08-23T04:07:36.628Z",
  "sourceCommit": "ef2b510648d2e2ab82b09fc037d27e3c3d4249b6",
  "sourceFingerprint": "1b82bd3db4761b62fe6cadb172d9c46100fbe44b04aef1b0bd9c2d3974f08caa",
  "sourceCount": 459,
  "repository": {
    "remote_url": "https://github.com/GeorgeQLe/agentic-skills.git",
    "url": "https://github.com/GeorgeQLe/agentic-skills",
    "branch": "chore/25-stable-1.0-distribution-cleanup",
    "ref_policy": "Consumers should pin SKILLS_REPO_REF to a tag or commit SHA for releases and deployments."
  },
  "proofArtifacts": [
    {
      "id": "catalog-export",
      "title": "Skills catalog export",
      "path": "exports/skills-catalog/v1/catalog.json",
      "kind": "export",
      "tracked": true,
      "exists": true
    },
    {
      "id": "package-manifest",
      "title": "Skillpacks package manifest",
      "path": "packages/skillpacks/dist/skillpacks-manifest.json",
      "kind": "package",
      "tracked": true,
      "exists": true
    },
    {
      "id": "skills-reference",
      "title": "Skills reference",
      "path": "docs/skills-reference.md",
      "kind": "reference",
      "tracked": true,
      "exists": true
    },
    {
      "id": "quality-gate",
      "title": "Quality gate contract",
      "path": "docs/quality-gate-contract.md",
      "kind": "quality",
      "tracked": true,
      "exists": true
    },
    {
      "id": "dogfood-history",
      "title": "Dogfood changelog",
      "path": "tasks/history.md",
      "kind": "history",
      "tracked": true,
      "exists": true
    }
  ],
  "validationScripts": [
    {
      "id": "skills-catalog-export",
      "title": "Skills catalog export freshness",
      "command": "scripts/validate-skills-catalog-export.sh",
      "path": "scripts/validate-skills-catalog-export.sh",
      "tracked": true,
      "exists": true
    },
    {
      "id": "package-build-check",
      "title": "Skillpacks package build boundary",
      "command": "npm --workspace skillpacks run build:check",
      "path": "packages/skillpacks/scripts/build-package.mjs",
      "tracked": true,
      "exists": true
    },
    {
      "id": "skill-versions",
      "title": "Skill version metadata",
      "command": "./scripts/skill-versions.sh --missing",
      "path": "scripts/skill-versions.sh",
      "tracked": true,
      "exists": true
    },
    {
      "id": "skill-mirror-parity",
      "title": "Claude/Codex mirror parity",
      "command": "./scripts/skill-mirror-parity-audit.sh",
      "path": "scripts/skill-mirror-parity-audit.sh",
      "tracked": true,
      "exists": true
    }
  ],
  "recentHistoryEntries": [
    "2026-08-24 - Stable 1.0 distribution boundary audit",
    "2026-08-13 - Stable 1.0 distribution cleanup intake",
    "2026-08-13 - AFPS 2.0 foundation and YouTube launch trio reconciliation",
    "2026-08-12 - PR #18 uninstall review remediation and merge",
    "2026-07-27 - YouTube prelaunch Stage 2.5 thumbnail generation",
    "2026-07-12 - GitHub delivery Phase 3 provisioning and verification",
    "2026-07-12 - GitHub delivery Phase 2 orchestrator migration",
    "2026-07-12 - Codex accountable multi-agent lifecycle"
  ],
  "boundaries": [
    "agentic-skills owns canonical skills/package source and versioned export artifacts.",
    "Skills Showcase website assets are generated and deployed from the agentic-skills-showcase repository.",
    "Benchmark runs, reports, matrices, and summary exports are generated from the agentic-skills-benchmarks repository.",
    "GitHub Actions are not part of the default validation or deploy contract."
  ],
  "publicGithub": {
    "status": "source-export",
    "reason": "Public Showcase proof is imported from the pinned agentic-skills skills-catalog export.",
    "url": "https://github.com/GeorgeQLe/agentic-skills"
  }
};
