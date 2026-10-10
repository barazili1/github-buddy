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

- Serve screen images through Lovable asset pointers and preload those same URLs; hosted media stays consistent across preview and deployment.
