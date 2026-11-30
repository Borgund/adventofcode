import { existsSync } from "node:fs";

const day = Number(process.argv[2]);
if (!Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: bun run dev <day 1-25>");
  process.exit(1);
}
const file = `${import.meta.dir}/../src/day${String(day).padStart(2, "0")}/solution.ts`;
if (!existsSync(file)) {
  console.error(`No solution at ${file}. Run "bun run new ${day}" first.`);
  process.exit(1);
}
const proc = Bun.spawn(["bun", "--watch", file], { stdio: ["inherit", "inherit", "inherit"] });
process.exit(await proc.exited);
