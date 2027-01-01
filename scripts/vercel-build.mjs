import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export function shouldRunMigrations(vercelEnv = process.env.VERCEL_ENV) {
  return vercelEnv === "production";
}

function run(name, args) {
  const windowsEntrypoints = {
    next: ["next", "dist", "bin", "next"],
    prisma: ["prisma", "build", "index.js"],
  };
  const command = process.platform === "win32"
    ? process.execPath
    : join(process.cwd(), "node_modules", ".bin", name);
  const commandArgs = process.platform === "win32"
    ? [join(process.cwd(), "node_modules", ...windowsEntrypoints[name]), ...args]
    : args;
  const result = spawnSync(command, commandArgs, { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}

export function runVercelBuild(vercelEnv = process.env.VERCEL_ENV) {
  if (shouldRunMigrations(vercelEnv)) {
    run("prisma", ["migrate", "deploy"]);
  } else {
    console.info(`Skipping database migrations for Vercel environment: ${vercelEnv ?? "unknown"}`);
  }

  // فرع فحص مؤقت: الاختبارات والتنسيق في بيئة البناء، بلا متغيرات المشروع حتى لا
  // يصل اختبار إلى قاعدة بيانات أو مزوّد حقيقي. لا يُدمج.
  const env = { PATH: process.env.PATH, HOME: process.env.HOME };
  for (const command of ["npx tsc --noEmit", "npm run lint", "npm test"]) {
    const result = spawnSync("sh", ["-c", command], { encoding: "utf8", env, maxBuffer: 64e6 });
    const lines = `${result.stdout}\n${result.stderr}`.split("\n");
    console.info(`CHECK ${command} → exit ${result.status}`);
    console.info(lines.filter((l) => /not ok|^# (tests|pass|fail)|error|warning|✖|ℹ (tests|pass|fail)/i.test(l)).slice(0, 60).join("\n"));
  }
  run("next", ["build", "--webpack"]);
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) runVercelBuild();
