import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  validatePluginContent,
  walkMarkdownFiles,
} from "../../../tests/harness/plugin-kit.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = join(HERE, "..");

function read(relativePath: string): string {
  return readFileSync(join(PLUGIN_ROOT, relativePath), "utf-8");
}

describe("luby-discovery plugin", () => {
  test("passes the reusable content validator", () => {
    expect(validatePluginContent(PLUGIN_ROOT)).toEqual([]);
  });

  test("ships the complete Discovery loop", () => {
    const stages = walkMarkdownFiles(join(PLUGIN_ROOT, "stages"));
    expect(stages).toHaveLength(4);
    expect(stages.map((file) => file.split("/").at(-1))).toEqual([
      "luby-discovery-client-feedback.md",
      "luby-discovery-client-presentation.md",
      "luby-discovery-cycle-delta.md",
      "luby-discovery-readiness-decision.md",
    ]);
  });

  test("keeps delta artifacts out of core stage produces", () => {
    for (const stage of ["intent-capture", "market-research", "feasibility"]) {
      const contribution = read(`contributions/ideation/${stage}.md`);
      expect(contribution).not.toContain("produces:");
      expect(contribution).toContain("luby-discovery-workflow");
    }
  });

  test("archives only an approved cycle", () => {
    const readiness = read(
      "stages/ideation/luby-discovery-readiness-decision.md",
    );
    expect(readiness).toContain("optional_produces:");
    expect(readiness).toContain("Step 5: Preserve the approved cycle");
    expect(readiness).toContain("Run this step only after");
    expect(readiness).toContain("Step 6: Route the approved verdict");
  });

  test("uses fixed Luby practices instead of practices-discovery", () => {
    const scope = read("scopes/luby-discovery-workflow.md");
    const inception = walkMarkdownFiles(
      join(PLUGIN_ROOT, "contributions", "inception"),
    );
    expect(scope).toContain("without `practices-discovery`");
    expect(
      inception.some((file) => file.endsWith("practices-discovery.md")),
    ).toBe(false);
    expect(inception).toHaveLength(7);
  });
});
