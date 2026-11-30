import { test } from "bun:test";
import { part1, part2 } from "./solution";

const example = (await Bun.file(`${import.meta.dir}/example.txt`).text()).trimEnd();

test.todo("part 1", () => {
  // expect(part1(example)).toBe(0);
});

test.todo("part 2", () => {
  // expect(part2(example)).toBe(0);
});
