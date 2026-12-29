# devang@cloud — portfolio

Static portfolio of Devang Chaturvedi (cloud infrastructure · security · embedded · AI), with a live,
browser-simulated demo of the [Kavach](https://github.com/DevangChaturvedi-git/Kavach) dashboard at `/kavach/`.

- Plain HTML/CSS, no framework, no trackers; fonts bundled (Doto, Inter Tight, JetBrains Mono — OFL)
- `python3 build.py` regenerates `index.html` and `projects/*.html` from the project list
- Deployed on Vercel (`vercel.json`: clean URLs, security headers, immutable asset caching)
