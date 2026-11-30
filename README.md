# Advent of Code 2026 (TypeScript + Bun)

## Setup
1. Install [Bun](https://bun.sh) and run `bun install`.
2. Run `cp .env.example .env` and fill it in:
   - `AOC_SESSION`: log in to adventofcode.com, open DevTools
     (Application tab in Chrome, Storage tab in Firefox) → Cookies →
     `https://adventofcode.com`, and copy the value of `session`.
   - `AOC_USER_AGENT`: your repo URL and email, so the AoC team can contact you.
   - `AOC_YEAR`: defaults to 2026.

## Daily workflow
```sh
bun run new        # makes today's folder (New York time) and downloads input.txt
bun run new 3      # or pick a day
```
1. Paste the example from the puzzle into `src/dayNN/example.txt`.
2. Fill in the `test.todo` cases in `solution.test.ts` and run `bun test`.
3. `bun run dev 3` runs `src/day03/solution.ts` again on every save.

Shared helpers live in `src/utils`.
`input.txt` files are gitignored for a reason.
