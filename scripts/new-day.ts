import { mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";

const fail = (msg: string): never => {
  console.error(`Error: ${msg}`);
  process.exit(1);
};

const today = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", day: "numeric" }).format(new Date());
const day = Number(process.argv[2] ?? today);
if (!Number.isInteger(day) || day < 1 || day > 25) fail(`Day must be an integer from 1 to 25 (got "${process.argv[2] ?? today}").`);

const year = process.env.AOC_YEAR || "2026";
const session = process.env.AOC_SESSION;
const userAgent = process.env.AOC_USER_AGENT;
if (!userAgent) fail("AOC_USER_AGENT is not set. Copy .env.example to .env and fill it in.");
if (!session) fail("AOC_SESSION is not set. Copy .env.example to .env and add your session cookie.");

const root = `${import.meta.dir}/..`;
const dir = `src/day${String(day).padStart(2, "0")}`;
if (existsSync(`${root}/${dir}`)) fail(`${dir} already exists. Not overwriting.`);

await mkdir(`${root}/${dir}`, { recursive: true });
for (const name of await readdir(`${root}/template`)) {
  await Bun.write(`${root}/${dir}/${name}`, Bun.file(`${root}/template/${name}`));
}

const inputPath = `${root}/${dir}/input.txt`;
if (!(await Bun.file(inputPath).exists())) {
  const res = await fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
    headers: { Cookie: `session=${session}`, "User-Agent": userAgent! },
  });
  if (res.ok) {
    await Bun.write(inputPath, await res.text());
  } else {
    const reason =
      res.status === 404 ? `Day ${day} of ${year} is not unlocked yet.`
      : res.status === 400 || res.status === 500 ? "Session cookie is invalid or expired. Update AOC_SESSION."
      : `Unexpected HTTP ${res.status}.`;
    console.error(`Input not downloaded: ${reason} Template files were kept.`);
    process.exitCode = 1;
  }
}

console.log(dir);
