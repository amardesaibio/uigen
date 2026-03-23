# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server with Turbopack (localhost:3000)
npm run build        # Production build
npm run lint         # ESLint
npm test             # Vitest (all tests)
npm run setup        # Install deps + generate Prisma client + run migrations
npm run db:reset     # Reset SQLite database
```

Initial setup requires `ANTHROPIC_API_KEY` in `.env`. Without it, a mock provider returns static component code.

## Architecture

UIGen is an AI-powered React component generator with live preview. Users describe components in a chat interface; Claude AI generates code via tool calls into a virtual file system; results render in a sandboxed iframe.

### Request Flow

1. User sends message in chat → `ChatProvider` (`src/lib/contexts/chat-context.tsx`) sends POST to `/api/chat` with messages + serialized file system
2. `/api/chat` (`src/app/api/chat/route.ts`) calls Claude (or mock) with two tools: `str_replace_editor` and `file_manager`
3. Claude streams tool calls back; client applies them to `FileSystemProvider` context (`src/lib/contexts/file-system-context.tsx`)
4. `PreviewFrame` (`src/components/preview/`) watches the file system, transforms JSX via Babel, and re-renders in an iframe
5. On finish, project (messages + serialized FS) is saved to Prisma/SQLite for authenticated users

### Key Modules

**Virtual File System** (`src/lib/file-system.ts`): In-memory FS (not disk). All AI-generated files live here. `serialize()` / `deserializeFromNodes()` used for persistence. The `FileSystemProvider` context wraps this and handles incoming tool call results from the AI.

**JSX Transformer** (`src/lib/transform/jsx-transformer.ts`): Uses Babel standalone to compile JSX/TSX → JS, creates blob URLs for modules, and generates an import map pointing to `esm.sh` CDN for React and third-party libraries.

**PreviewFrame** (`src/components/preview/PreviewFrame.tsx`): Sandboxed iframe. Finds the entry point (App.jsx/index.jsx), assembles an HTML document with the import map and script bundle, and handles runtime errors.

**AI Tools** (`src/lib/tools/`): Two tools the model calls — `str_replace_editor` (create/view/edit files via string replacement) and `file_manager` (rename/delete). These operate on the virtual FS.

**Provider** (`src/lib/provider.ts`): Selects real Anthropic Claude (claude-haiku-4-5) or `MockLanguageModel` based on `ANTHROPIC_API_KEY` presence.

**Auth** (`src/lib/auth.ts`, `src/actions/`): JWT in httpOnly cookies (7-day expiry). Anonymous users store work in localStorage via `anonWorkTracker`.

### Data Model (Prisma/SQLite)

- `User`: id, email, hashed password
- `Project`: id, name, userId, `messages` (JSON string — full chat history), `data` (JSON string — serialized virtual FS)

### Path Alias

`@/*` maps to `./src/*`.

## Code Style

Use comments sparingly — only for complex logic that isn't self-evident from the code.
