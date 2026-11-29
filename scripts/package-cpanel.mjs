import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

const root = resolve(import.meta.dirname, "..");
const standalone = join(root, ".next", "standalone");
const outDir = join(root, "deploy");
const zipPath = join(outDir, "frontend.zip");

function run(command, args, cwd = root) {
  const result = spawnSync(command, args, { cwd, stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run("npx", ["next", "build"]);

if (!existsSync(join(standalone, "server.js"))) {
  console.error("Standalone build not found. Check output: \"standalone\" in next.config.ts");
  process.exit(1);
}

cpSync(join(root, "public"), join(standalone, "public"), { recursive: true });
cpSync(join(root, ".next", "static"), join(standalone, ".next", "static"), { recursive: true });

for (const file of readdirSync(standalone)) {
  if (file.startsWith(".env")) rmSync(join(standalone, file));
}

const sharpVersion = JSON.parse(readFileSync(join(root, "node_modules", "sharp", "package.json"), "utf8")).version;
const sharpTmp = join(tmpdir(), "chocofest-sharp-linux");
rmSync(sharpTmp, { recursive: true, force: true });
mkdirSync(sharpTmp, { recursive: true });
run("npm", ["install", "--no-save", "--no-package-lock", "--os=linux", "--cpu=x64", "--libc=glibc", `sharp@${sharpVersion}`], sharpTmp);

const imgTarget = join(standalone, "node_modules", "@img");
mkdirSync(imgTarget, { recursive: true });
for (const dir of readdirSync(join(sharpTmp, "node_modules", "@img"))) {
  if (dir.includes("linux")) cpSync(join(sharpTmp, "node_modules", "@img", dir), join(imgTarget, dir), { recursive: true });
}
rmSync(sharpTmp, { recursive: true, force: true });

mkdirSync(outDir, { recursive: true });
rmSync(zipPath, { force: true });

if (process.platform === "win32") {
  run(join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe"), ["-a", "-c", "-f", zipPath, "."], standalone);
} else {
  run("zip", ["-rq", zipPath, "."], standalone);
}

console.log(`\nReady: ${zipPath}`);
