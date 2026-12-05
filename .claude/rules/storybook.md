---
paths:
  - "**/*.stories.tsx"
  - ".storybook/**"
---

# Storybook Rules

## Stack

- **Storybook 11** with `@storybook/nextjs-vite` framework
- Addons: a11y, docs, vitest
- MSW integration: `msw-storybook-addon` v3 — `loaders: [mswLoader()]` imported from `msw-storybook-addon/csf3` (CSF 3.0 path)
- a11y test mode: `"todo"` (shown in test UI only)
- Autodocs enabled via tags: `["autodocs"]`

## Story Pattern

```typescript
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, fn, userEvent } from "storybook/test";
import { ComponentName } from "./component-name";

const meta = {
  component: ComponentName,
  args: { onClick: fn() },
} satisfies Meta<typeof ComponentName>;

export default meta; // default export allowed only in story files
type Story = StoryObj<typeof ComponentName>;

export const Default: Story = {};
```

## MSW Story Pattern

Register handlers via `beforeEach({ msw })` + `msw.use()`. **Do NOT use `parameters.msw`** — it is deprecated in v3 (still resolved by the csf3 loader, but ignored entirely if the project moves to CSF Next).

`msw` is the `SetupWorker` instance. Its type comes from the `msw-storybook-addon/types` entry listed in `tsconfig.json` `compilerOptions.types` — without it `msw` degrades to `any`.

Set `inline: false` when stories for the same endpoint return different responses (required for Docs page MSW isolation — the worker is a singleton, so simultaneously inlined stories clobber each other's handlers).

```typescript
const meta = {
  component: ArticleList,
  parameters: {
    docs: { story: { inline: false } },
  },
  beforeEach({ msw }) {
    msw.use(createFixtureHandler(fixtures)); // see mocks.md
  },
} satisfies Meta<typeof ArticleList>;

export const ServerError: Story = {
  beforeEach({ msw }) {
    msw.use(
      createFixtureHandler(
        fixtures.extend({
          "GET /api/articles": respond(500, { errors: { body: ["Error"] } }),
        })
      )
    );
  },
};
```

Execution order is `loaders` → `beforeEach` (project → meta → story), and the worker is reset at the start of each loader run. So a story's `msw.use()` always overrides the meta-level handlers.

A story without a `play` function passes even if it renders the wrong data, so assert on the rendered result. Scope queries to the component (e.g. `within(canvas.getByRole("list", { name: "Articles" }))`): toasts from earlier stories stay in the DOM.

Unhandled requests print `[MSW] Warning: intercepted a request without a matching request handler`. Storybook's internal requests (`@vite`, `sb-common-assets`, …) are excluded by the addon's default setup, so any warning is a real mock gap. Watch for it: a story without a play function still passes even when its mock never matched.

## Agent Skills

Agents work with Storybook through the official Storybook skills in `.claude/skills/` (`component-docs`, `write-stories`, `test-stories`, `ui-review`, `storybook-upgrade`), not through an MCP server.

- The skill files are thin stubs: each one runs `storybook skills <id>`, which prints the instructions from the installed Storybook version
- Story tests from the CLI: `pnpm exec storybook tools test run [files...]` or `--changed`
- **Never hallucinate component properties.** Look them up with `/component-docs` instead of reading props from source or type definitions
- The skills are installed by `mise run skills:update` (Claude Code only), like the other GitHub-sourced skills. `storybookjs/skills` `main` tracks the latest stable Storybook release
- `storybook upgrade` also refreshes the skills. It installs every Storybook skill, including `storybook-init` / `storybook-setup`, and writes `.agents/skills/`. Afterwards, delete `.agents/` and the extra skills

## Key Points

- Import types from `@storybook/nextjs-vite` (NOT `@storybook/react`)
- Import test utils from `storybook/test` (NOT `@storybook/testing-library`)
