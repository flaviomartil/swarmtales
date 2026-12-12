// SPDX-License-Identifier: LicenseRef-SUL-1.0
/**
 * `node scripts/release/links.ts`: the links of the Markdown files of the repository into its own tree on GitHub
 * (`https://github.com/swarmtales/swarmtales/tree/<ref>/…` and `…/blob/<ref>/…`). The repository starts anew with one
 * commit (the owner's decision of 2026-12-12): the old platform (the branch `legacy`, the tag `v0-final`) and the
 * history before that commit are retired, so a link may name only a ref the repository keeps: `main`, `develop` or the
 * run data branch `data/runs` (decision A15). A link into any other ref, a tag or a commit id is dead.
 *
 * A link into `data/runs` has the class "run data" when the branch holds its path and "unknown" when it does not; the
 * dry run of the data repository (`data-repo.ts`) judges them against the branch, since a clone need not hold it.
 *
 * Prints the count of the links per ref and every dead link; exits 1 when one is dead or no link is found at all.
 */
import { listFiles, readText, REPO_ROOT } from "../lib/files.ts";

/** Where the run data branch is looked for, in this order: the remote's branch, then a local one. */
export const DATA_BRANCHES = ["origin/data/runs", "data/runs"] as const;

/** The refs of the repository that a link may name; every other ref is dead. */
export const LIVE_REFS: ReadonlySet<string> = new Set(["main", "develop", "data/runs"]);

/** The class of a link into `data/runs`. */
export type LinkClass = "run data" | "unknown";

/** One link into the tree of the repository on GitHub. */
export interface Link {
	/** The Markdown file, relative to the root. */
	readonly file: string;
	/** The line, counted from 1. */
	readonly line: number;
	/** The ref it points into: `data/runs`, or the first segment after `tree/` or `blob/` (a branch, a tag or a commit id). */
	readonly ref: string;
	/** The path inside it, without a leading or trailing slash, an anchor or a closing full stop; empty for the whole. */
	readonly path: string;
}

const LINK = /https:\/\/github\.com\/swarmtales\/swarmtales\/(?:tree|blob)\/(data\/runs(?=[/\s)\]>"'`<#]|$)|[^/\s)\]>"'`<#]+)(\/[^\s)\]>"'`<]*)?/g;

function cleanPath(raw: string): string {
	const path = raw.replace(/[#?].*$/s, "").replace(/[.,;:]+$/, "").replace(/^\/+|\/+$/g, "");
	try {
		return decodeURIComponent(path);
	} catch {
		return path;
	}
}

/**
 * Finds the links into the tree of the repository in a Markdown text.
 *
 * @param file - The file's path, for the result.
 * @param text - The text.
 * @returns The links, in the order of the text.
 */
export function findLinks(file: string, text: string): readonly Link[] {
	return text.split("\n").flatMap((content, index) =>
		[...content.matchAll(LINK)].map((match) => ({ file, line: index + 1, ref: (match[1] ?? "").replace(/[.,;:]+$/, ""), path: cleanPath(match[2] ?? "") })),
	);
}

/**
 * Finds the links of every Markdown file of the repository.
 *
 * @param root - The repository root; the work tree of this repository when left out.
 * @returns Every link, file by file.
 */
export function repositoryLinks(root: string = REPO_ROOT): readonly Link[] {
	return listFiles(".", (path) => path.endsWith(".md"), root).flatMap((file) => findLinks(file, readText(file, root)));
}

/**
 * Says which links are dead: those into a ref the repository does not keep.
 *
 * @param links - The links.
 * @returns One line per dead link, and one when no link was found at all (a gate never passes on nothing).
 */
export function deadLinks(links: readonly Link[]): readonly string[] {
	if (links.length === 0) return ["no link into the tree of the repository was found; nothing was checked"];
	return links
		.filter((link) => !LIVE_REFS.has(link.ref))
		.map((link) => `${link.file}:${String(link.line)}: a link into ${link.ref}, which the repository does not keep (only ${[...LIVE_REFS].join(", ")}); write its text without the link`);
}

/**
 * Gives a link into `data/runs` its class.
 *
 * @param link - The link.
 * @param data - The paths of the head of `data/runs`.
 * @returns The class; `unknown` when the branch does not hold its path.
 */
export function classify(link: Link, data: ReadonlySet<string>): LinkClass {
	return link.path === "" || data.has(link.path) ? "run data" : "unknown";
}

/** A link into `data/runs` and its class. */
export interface ClassifiedLink extends Link {
	/** The class. */
	readonly linkClass: LinkClass;
}

/**
 * Classifies the links into `data/runs` of every Markdown file of the repository.
 *
 * @param data - The paths of the head of `data/runs`.
 * @param root - The repository root; the work tree of this repository when left out.
 * @returns Every link into `data/runs` with its class.
 */
export function classifyRepository(data: ReadonlySet<string>, root: string = REPO_ROOT): readonly ClassifiedLink[] {
	return repositoryLinks(root)
		.filter((link) => link.ref === "data/runs")
		.map((link) => ({ ...link, linkClass: classify(link, data) }));
}

/**
 * Says which links into `data/runs` name a path the branch does not hold.
 *
 * @param links - The classified links.
 * @returns One line per unknown link.
 */
export function linkProblems(links: readonly ClassifiedLink[]): readonly string[] {
	return links.filter((link) => link.linkClass === "unknown").map((link) => `${link.file}:${String(link.line)}: data/runs/${link.path} has no class (the branch holds no such path)`);
}

/**
 * Counts the links per ref and class.
 *
 * @param links - The links; a link without a class is counted by its ref alone.
 * @returns One line per ref and class that occurs, in the order they first occur, as
 * `data/runs, run data: 12 links in 3 files`.
 */
export function classCounts(links: readonly (Link & { readonly linkClass?: LinkClass })[]): readonly string[] {
	const groups = new Map<string, Link[]>();
	for (const link of links) {
		const key = link.linkClass === undefined ? link.ref : `${link.ref}, ${link.linkClass}`;
		groups.set(key, [...(groups.get(key) ?? []), link]);
	}
	return [...groups].map(([group, found]) => `${group}: ${String(found.length)} links in ${String(new Set(found.map((link) => link.file)).size)} files`);
}

function main(): number {
	const links = repositoryLinks();
	for (const line of classCounts(links)) console.log(`links: ${line}`);
	const problems = deadLinks(links);
	for (const problem of problems) console.error(`links: ${problem}`);
	return problems.length === 0 ? 0 : 1;
}

if (process.argv[1] === import.meta.filename) process.exitCode = main();
