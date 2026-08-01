# Local Dev Environment — Gotchas

Notes for running this repo outside Replit (e.g. on a macOS laptop). Replit itself is
unaffected by everything below — these are all local-only problems.

---

## 1. esbuild has no binary on anything but linux-x64

`pnpm-workspace.yaml` → `overrides` strips every esbuild platform package except
`@esbuild/linux-x64`, under the comment *"replit uses linux-x64 only, we can exclude all
other platforms"*.

Confirmed in `pnpm-lock.yaml`: `@esbuild/darwin-arm64` appears **only** in the overrides
list, never as an installed package, while `@esbuild/linux-x64@0.27.3` has real package
entries and is wired as a dependency of `esbuild`.

**Consequence:** Vite will not start on macOS. No esbuild binary exists for the platform,
and Vite depends on esbuild for dependency optimisation and TS transforms.

**Why it is safe to relax:** esbuild's platform packages declare `os`/`cpu`, so a package
manager skips the ones that do not match the host. Re-adding `darwin-arm64` would not make
Replit download it — it would only add entries to the lockfile. The exclusion buys lockfile
size and determinism, not runtime behaviour or install size on Replit.

**Local workaround that touches no tracked file:** drop `@esbuild/darwin-arm64` straight
into `node_modules` (which is gitignored) and run Vite directly. Any later `pnpm install`
wipes it — just redo it.

**Proper fix, if wanted:** make the platform exclusions conditional. Do it on its own
branch — it rewrites `pnpm-lock.yaml`, and that should not be mixed into a feature diff.

---

## 2. `pnpm install` edits a tracked config file

Running `pnpm install` appends this to `pnpm-workspace.yaml`:

```yaml
allowBuilds:
  esbuild: set this to true or false
```

That is a placeholder with prose where a boolean belongs. If it reaches the repo, the
install on Replit trips over it.

**Always run `git status` after `pnpm install`.** If `pnpm-workspace.yaml` shows as
modified and you did not edit it yourself, revert with `git checkout -- pnpm-workspace.yaml`.

Related: `pnpm dev` runs a dependency check before the script, and that check re-runs
`pnpm install`. So the same edit can appear from simply trying to start the dev server.

---

## 3. The pnpm version is not pinned

`package.json` has no `packageManager` field and no `engines` entry for pnpm. The lockfile
is `lockfileVersion: '9.0'`.

Nothing guarantees the local pnpm matches the one Replit uses. If versions differ and a
command rewrites `pnpm-lock.yaml`, the diff can come back as thousands of reformatted lines
instead of the few you intended.

**Never commit `pnpm-lock.yaml` unless changing it was the actual goal.** Stage files by
name rather than staging everything.

Pinning `packageManager` would remove this whole class of problem and is worth doing.

---

## Checklist before committing

- `git status` — is anything modified that you did not touch?
- `pnpm-workspace.yaml` and `pnpm-lock.yaml` — modified? Almost certainly unintended.
- Stage files by name. Avoid `git add -A` and `git add .` in this repo.
