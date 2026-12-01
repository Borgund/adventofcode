export const part1 = (input: string) =>
  multiplyNumbers(countNumbers(input).slice(0,3));
export const part2 = (input: string) => multiplyNumbers(countNumbers(input).slice(-3));;

if (import.meta.main) {
  const input = (
    await Bun.file(`${import.meta.dir}/input.txt`).text()
  ).trimEnd();
  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}

function multiplyNumbers(numbers: number[]) {
  return numbers.reduce((a, b) => a * b);
}

function countNumbers(input: string): number[] {
  const numbers = input.split("\n");
  const counts = new Map();
  numbers.forEach((item) => {
    counts.set(item, (counts.get(item) || 0) + 1);
  });
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map((entry) => entry[0]);
}
