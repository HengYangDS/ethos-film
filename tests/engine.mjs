/** The engine's test entry, `filmkit.api.TEST_ENTRY`, of the release uv.lock pins: the film's tests import the
 * composition, the film's own modules and the derived timeline from it alone. */
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const ENTRY = execFileSync(
  "uv",
  [
    "run",
    "--frozen",
    "--offline",
    "--no-sync",
    "python",
    "-I",
    "-B",
    "-c",
    "from filmkit import api; print(api.TEST_ENTRY)",
  ],
  { encoding: "utf8" },
).trim();

export const { derivedTimeline, openComposition, openModules } = await import(
  pathToFileURL(ENTRY).href
);

/* The engine's drawing library, which the film's modules import as filmkit/<path>. */
export const LIBRARY = new URL("./library/", pathToFileURL(ENTRY));
