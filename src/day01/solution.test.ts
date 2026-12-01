import { expect, test } from "bun:test";
import { part1, part2 } from "./solution";

const example = (await Bun.file(`${import.meta.dir}/example.txt`).text()).trimEnd();

test("part 1", () => {
  expect(part1(example)).toBe(186276);
});

test.todo("part 2", () => {
  expect(part2(example)).toBe(193050);
});
