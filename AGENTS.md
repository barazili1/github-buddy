<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the game selection state in App and pass it to conditions; derive promo codes and destination views from shared helpers so registration and launch stay synchronized.
- Use one platform configuration and a shared logo asset pointer for site branding and registration; this avoids inconsistent identity across screens.

- Bundle screen images as local files exported from one images module and preload those same URLs; the site is also deployed outside Lovable (Vercel), where Lovable asset URLs do not resolve.
- On Vercel builds (VERCEL env set) vite.config.ts uses the nitro 'vercel' preset; the default Cloudflare output leaves Vercel without static images.
