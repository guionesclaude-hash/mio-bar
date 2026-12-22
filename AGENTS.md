<!-- PLATFORM:BEGIN -->

> [!IMPORTANT]
> This project is connected to an external visual editor. Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on the editor's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to the editor, so keep the
> branch in a working state.

## What the connected platform manages

Rules outside this block are the project's own. Change the pieces below through
the connected editor or its MCP integration, not by hand.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask the platform to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on the platform gateway, and keep provider
  API keys out of browser code.
- **Connectors.** The platform may provide native connectors. When a connector
  is enabled, calls go through the connector gateway and need the platform API
  key. When the platform does not provide one, users can bring their own key
  and store it in Secrets.
- **Secrets.** The platform manages them. Do not put secret values in the repo.

<!-- PLATFORM:END -->

## Project rules

- One-page site: all sections live in `src/routes/index.tsx` with hash anchors. Why: the owner's design is a single scrolling page.
- Menu items and prices live in `src/data/menu.ts`, never inline in components. Why: prices change often and must be edited in one place.
