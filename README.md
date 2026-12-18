# Portfolio (static copy of the Framer site)

Self-hosted copy of the published Framer site: pages, Framer's JS modules, images, videos and fonts are served from this repo (`public/`), so Framer's bandwidth is not used.

Refresh after publishing changes in Framer:

    node build.mjs        # re-crawls the live site into public/
    git add -A && git commit -m "Refresh" && git push

`icons.txt` lists icon modules Framer loads at runtime by name. Add a line if an icon goes missing.

`patches.mjs` (run at the end of `build.mjs`) applies edits made in Framer that could not be published: compressed Aegis videos (`overrides/`) and the dark-mode card text colour. Each patch does nothing once Framer's published site already contains the change.
