export const part1 = (input: string): number | string => 0;
export const part2 = (input: string): number | string => 0;

if (import.meta.main) {
  const input = (await Bun.file(`${import.meta.dir}/input.txt`).text()).trimEnd();
  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}
