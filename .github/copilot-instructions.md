# Copilot Instructions: artwork-table

## Architecture Overview

A React + TypeScript + Vite data table application displaying artworks from the Art Institute of Chicago API. The design follows a clean separation: **API layer** → **Types** → **Components** → **App**.

**Key Stack:**
- **UI Framework:** React 18 with PrimeReact (DataTable, OverlayPanel, Button, InputNumber components)
- **Build Tool:** Vite for fast HMR development
- **HTTP Client:** Axios for API calls
- **Type Safety:** TypeScript with strict ESLint rules

## Project Structure

```
src/
  App.tsx                 # Root component, renders ArtworkTable
  types/artwork.ts        # Shared types: Artwork interface, ApiResponse
  api/artworksApi.ts      # Axios instance, fetchArtworks() function
  components/ArtworkTable.tsx  # Main component with DataTable + pagination + selection
```

## Critical Implementation Details

### Data Fetching Pattern

Artworks are fetched from `https://api.artic.edu/api/v1/artworks`. The component:
1. Manages pagination with `page` state (0-indexed) and `rowsPerPage = 12`
2. Passes `page + 1` to API (API expects 1-indexed pages)
3. Catches errors but only logs to console (no error UI currently)

**Relevant files:**
- [src/api/artworksApi.ts](src/api/artworksApi.ts) - fetch function
- [src/types/artwork.ts](src/types/artwork.ts) - response types
- [src/components/ArtworkTable.tsx](src/components/ArtworkTable.tsx#L26-L50) - useEffect hook

### Persistent Row Selection Across Pages

**Key Pattern:** Selection state persists when users navigate pages. Implementation uses a `Set<number>` of IDs that survives page changes:
1. `selectedIds` (Set) stores currently-selected IDs across all pages
2. When page changes, data updates but Set persists
3. `onSelectionChange()` merges new selections with existing Set

**Why:** Prevents losing selected rows when paginating. Common pattern for multi-page operations.

**Relevant file:** [src/components/ArtworkTable.tsx](src/components/ArtworkTable.tsx#L54-L78)

### UI Component Selection & Customization

The `selectCount` state + OverlayPanel suggest planned "select N items" functionality (not yet implemented). When extending selection UI:
- PrimeReact components use their built-in props (`selectionMode`, `selection`, `onSelectionChange`)
- Custom buttons/inputs are wired via refs (e.g., `op` OverlayPanel ref)

## Development Workflow

**Start dev server:**
```bash
npm run dev
```
Vite HMR will auto-refresh on changes. TypeScript checking happens via `tsc -b` during build.

**Production build:**
```bash
npm run build
```
Runs `tsc -b && vite build`. Ensure no TS errors before deploying.

**Linting:**
```bash
npm run lint
```
Enforces ESLint + TypeScript strict rules (no unused variables, type safety, React Hooks rules).

## Code Conventions

- **Imports:** Relative paths for local files (`../api/`, `../types/`), absolute for packages
- **Types:** Define interfaces in `types/` directory; use `type` for imports (`import type { Artwork }`)
- **State Management:** Local component state (useState) only; no Redux/Context currently
- **Error Handling:** Try-catch in async functions, log errors to console
- **Comments:** Inline section dividers (`/* ================= Section ================= */`) mark logical blocks

## External Integrations

- **API:** Art Institute Chicago REST API v1 (no auth required)
- **UI Library:** PrimeReact 10.9.7 (CSS included via imports from `primereact/`)
- **Icons:** PrimeIcons 7.0.0 (used indirectly by PrimeReact Button, etc.)

## Common Tasks

**Add a new column to the table:** Update `Artwork` type in [types/artwork.ts](src/types/artwork.ts), then add `<Column>` component in [ArtworkTable.tsx](src/components/ArtworkTable.tsx) render block.

**Implement the "select N items" feature:** Complete the `selectCount` logic in [ArtworkTable.tsx](src/components/ArtworkTable.tsx#L20-L22) to populate/apply the OverlayPanel input.

**Handle API errors:** Enhance the catch block in [ArtworkTable.tsx](src/components/ArtworkTable.tsx#L47) to show toast/snackbar notification instead of console.error.

**Change pagination size:** Update `rowsPerPage` constant in [ArtworkTable.tsx](src/components/ArtworkTable.tsx#L24).
