# Repository Guidelines

## Project Structure

Timestamp Converter is a Raycast extension written in TypeScript and React. The `time` command is registered in `package.json` and implemented in `src/time.tsx`, which renders results and handles clipboard actions. Keep timestamp parsing, date formatting, and day-boundary calculations in `src/utils.ts`, which uses `date-fns`. The command icon lives at `assets/command-icon.png`. Update command metadata in `package.json`, the source for the generated `raycast-env.d.ts` declarations.

## Build and Development

Run commands from the repository root. Use Node.js 26.12.1 to match the Raycast runtime.

- `npm ci` installs the versions pinned in `package-lock.json`. Run it after cloning or when the lockfile changes.
- `npm run dev` starts Raycast development mode and rebuilds on source changes.
- `npm run build` bundles the extension into `dist/`. For local installation, run **Import Extension** in Raycast and select `dist/`.
- `npm run lint` runs Raycast's lint checks. `npm run fix-lint` applies available fixes.
- `npm exec -- tsc --noEmit` checks TypeScript without writing build output.
- `npm run publish` starts the Raycast Store publishing workflow.

## Coding Style

Use two-space indentation, double quotes, and semicolons in `src/`. Use camelCase for functions and variables (`parseInput`), PascalCase for types and components (`DateResult`), and uppercase snake case for regular-expression constants (`TIMESTAMP_REGEX`). Follow the strict TypeScript settings in `tsconfig.json`. Update the README examples when supported inputs or displayed results change.

## Testing

Verify conversion changes manually in Raycast. Try a 10-digit timestamp (`1678892233`) and its 13-digit equivalent (`1678892233000`) and check that both display the same date and time. Check a date string, blank input, and invalid input. For date strings, verify the selected time, the start and end of the day in the local time zone, and the value copied with Enter.

## Commits and Pull Requests

The Git history has one commit, `init`. Use short, descriptive subjects for new commits. In a pull request, summarize the behavior change and list the checks you ran. Link a related issue when available and include a Raycast screenshot for visible changes.
