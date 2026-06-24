# TODO_STYLE_RESTORE

1. Update `src/index.css` dark theme tokens to exactly match:
   - `--color-bg: #050816`
   - add secondary background token `--color-bg-secondary: #0b1023`
   - glass: `rgba(255,255,255,0.05)` panel and `rgba(255,255,255,0.1)` border
   - accent gradient endpoints: `--color-accent-a: #ff5fa2`, `--color-accent-b: #ffb36b`
2. Restore Hero title gradient to exact `#ff5fa2 -> #ffb36b`.
3. Restore primary button gradient to use exact accent endpoints.
4. Ensure `GlassCard` uses blur of 20px (or equivalent) and the exact glass rgba values.
5. Remove/replace hard-coded accent colors that introduce palette drift (e.g. Navbar Hire Me, any other #ff6fae/#ff9d63/#ff73b5/#ffb268/etc) with tokens.
6. Make SectionHeading eyebrow match the Hero’s eyebrow color language.
7. Rebuild/test via `npm run build` (command may need to be executed without `&&` due to current shell quirks).

