# Contributing to LLM Stack Atlas

All stack layers, GitHub repositories, learning resources, and roadmap items live in a single clean data file:

- `data/stack-data.js`

## Adding a Repository or Resource

1. Fork this repository and create a branch.
2. Edit `data/stack-data.js`:
   - Add new repos to `repoDirectory` (and optionally to the relevant layer's `repos` array).
   - Add new lectures, YouTube channels, guides, or papers to `resources` with `type` (`"video"`, `"book"`, `"practice"`, or `"paper"`) and `layers` (e.g. `["L5", "L1"]`).
3. Open `index.html`, `repos.html`, and `resources.html` in your browser to verify everything renders cleanly.
4. Submit a Pull Request!
