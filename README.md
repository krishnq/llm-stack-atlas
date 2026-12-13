# LLM Stack Atlas

An open-source, interactive, multi-page map of every layer involved in **training and running Large Language Models**—from Python (`L10`) through memory allocators, schedulers, and compilers down to **NVIDIA CUDA** and **AMD ROCm** GPU kernels and silicon (`L1`).

## Pages

- **`index.html` — Interactive 10-Layer Stack Map**: Toggle between **Training** and **Inference**, compare **NVIDIA CUDA vs. AMD ROCm** side-by-side, highlight all 5 **Schedulers & Memory Movers**, and animate a live `model(x)` execution trace.
- **`repos.html` — NVIDIA vs. AMD Repo Directory**: Filterable catalog of open-source and closed-source repositories across both ecosystems, plus an Open vs. Closed reality check.
- **`roadmap.html` — Breadth-First + Deep-Dive Roadmap**: Why mapping the full stack first works, why most courses don't teach it that way, and an interactive checklist saved in `localStorage`.
- **`resources.html` — Courses, YouTube, Books & Research Papers**: Curated library tagged by stack layer (`L10`–`L1`).

## Local Preview

No build step or dependencies required—just open `index.html` in any browser, or run a local static server:

```bash
python -m http.server 8000
```

## Hosting on GitHub Pages

1. Push this repository to GitHub (e.g., `https://github.com/krishnq/llm-stack-atlas`).
2. Go to **Settings → Pages → Build and deployment → Source** and select **Deploy from a branch** → `main` → `/ (root)`.

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) to add new repositories, YouTube lectures, tutorials, or research papers by editing `data/stack-data.js`.

## License

MIT License — see [LICENSE](LICENSE).
