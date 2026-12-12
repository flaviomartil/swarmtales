// SPDX-License-Identifier: LicenseRef-SUL-1.0
/**
 * The link gate: every link of the repository into its own tree on GitHub names a ref the repository keeps (`main`,
 * `develop` or `data/runs`). The repository starts anew with one commit (the owner's decision of 2026-12-12), so a link
 * into the retired old platform (`v0-final`, `legacy`) or into a commit id is dead; a dead link fails, here in a
 * fixture and on the repository itself. The links into `data/runs` are judged against the branch by the dry run of the
 * data repository (`scripts/release/data-repo.ts`), since a clone need not hold the branch.
 */
import { describe, expect, it } from "vitest";
import { classCounts, classify, deadLinks, findLinks, linkProblems, repositoryLinks } from "../release/links.ts";

const BASE = "https://github.com/swarmtales/swarmtales";
const SHA = "d13350b5b6df4a5a9b6587fd8173ab6048f26a00";

describe("the link gate", () => {
	it("finds the links of every ref, without anchors, closing stops or trailing slashes", () => {
		const text = `see [a](${BASE}/blob/v0-final/docs/HOW.md#start). And ${BASE}/tree/${SHA}/stories/quarry/runs/.\n[b](${BASE}/tree/data/runs/quarry/open) [c](${BASE}/blob/main/README.md) ${BASE}/tree/develop.`;
		expect(findLinks("x.md", text).map((link) => `${String(link.line)} ${link.ref}:${link.path}`)).toEqual([
			"1 v0-final:docs/HOW.md",
			`1 ${SHA}:stories/quarry/runs`,
			"2 data/runs:quarry/open",
			"2 main:README.md",
			"2 develop:",
		]);
		expect(findLinks("x.md", `https://github.com/other/swarmtales/tree/main/x ${BASE}/pull/12`)).toEqual([]);
	});

	it("fails on a link into a retired tag, branch or commit, and on finding no link at all", () => {
		const links = findLinks("fixture.md", `[old](${BASE}/tree/v0-final/stories) [legacy](${BASE}/blob/legacy/README.md)\n[sha](${BASE}/tree/${SHA}/x) [ok](${BASE}/tree/data/runs/quarry) [ok](${BASE}/blob/main/GAMES.md)`);
		expect(deadLinks(links)).toEqual([
			"fixture.md:1: a link into v0-final, which the repository does not keep (only main, develop, data/runs); write its text without the link",
			"fixture.md:1: a link into legacy, which the repository does not keep (only main, develop, data/runs); write its text without the link",
			`fixture.md:2: a link into ${SHA}, which the repository does not keep (only main, develop, data/runs); write its text without the link`,
		]);
		expect(deadLinks([])).toEqual(["no link into the tree of the repository was found; nothing was checked"]);
	});

	it("classes a link into data/runs by the paths of the branch", () => {
		const data = new Set(["quarry", "quarry/open"]);
		const links = findLinks("fixture.md", `[a](${BASE}/tree/data/runs/quarry/open) [b](${BASE}/tree/data/runs/quarry/lost) [c](${BASE}/tree/data/runs)`).map((link) => ({ ...link, linkClass: classify(link, data) }));
		expect(links.map((link) => link.linkClass)).toEqual(["run data", "unknown", "run data"]);
		expect(linkProblems(links)).toEqual(["fixture.md:1: data/runs/quarry/lost has no class (the branch holds no such path)"]);
		expect(classCounts(links)).toEqual(["data/runs, run data: 2 links in 1 files", "data/runs, unknown: 1 links in 1 files"]);
	});

	it("holds for the repository: no dead link, and the links into data/runs are found", () => {
		const links = repositoryLinks();
		expect(deadLinks(links)).toEqual([]);
		expect(links.filter((link) => link.ref === "data/runs").length).toBeGreaterThan(0);
	});
});
