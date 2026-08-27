import { access, copyFile, cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const frontendRoot = resolve(scriptDirectory, "..");
const repositoryRoot = resolve(frontendRoot, "..");
const distributionRoot = resolve(frontendRoot, "dist");
const readerEntry = resolve(distributionRoot, "index-reader.html");
const indexEntry = resolve(distributionRoot, "index.html");
const runtimeSource = resolve(repositoryRoot, "data", "content", "shiji-application-runtime");
const runtimeTarget = resolve(distributionRoot, "runtime");
const mapSceneSource = resolve(repositoryRoot, "data", "content", "shiji-maps", "scenes");
const mapSceneTarget = resolve(runtimeTarget, "maps", "scenes");

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

if (await exists(readerEntry)) {
  await copyFile(readerEntry, indexEntry);
  await rm(readerEntry);
}

if (!(await exists(indexEntry))) {
  throw new Error("Reader build did not produce an HTML entry.");
}

await cp(runtimeSource, runtimeTarget, { recursive: true, force: true });
await mkdir(mapSceneTarget, { recursive: true });
await cp(mapSceneSource, mapSceneTarget, { recursive: true, force: true });
await copyFile(indexEntry, resolve(distributionRoot, "404.html"));
await writeFile(resolve(distributionRoot, ".nojekyll"), "", "utf8");

console.log(`Prepared static reader at ${distributionRoot}`);
