# An Vo

[View my personal website](https://anvovn.github.io/)

## Updating the portfolio

| File                       | What to edit                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| [index.html](index.html)   | Name, role, location, About Me, skills, Experience and social links. Search for each section’s HTML comment.  |
| [projects.js](projects.js) | Project order, descriptions, covers, repository links and the technology boxes.                               |
| [styles.css](styles.css)   | The color palette and spacing are in `:root`. Section comments identify each layout and the responsive rules. |
| [app.js](app.js)           | Clock, ambient sound, project tabs, detail panels, demos, menu and search.                                    |
| [assets](assets/)          | Optimized photos, cover images, favicon, fonts and font licenses.                                             |

### Adding a project

Copy a record in [projects.js](projects.js). Give it a name, type, cover, lead, story and tools. Each string in `tools` becomes its own box below the project description. Use `source` for a repository URL.

Add a short `tab` label and a one-sentence `short` description to feature it in Selected Work. Projects without a tab still appear in All projects, the menu and search. Keep the fallback links in the `noscript` section of [index.html](index.html) current.

### Adding a role

In [index.html](index.html), find the Experience comment and copy one `<details>` block. Edit the title, employer, dates, `datetime` attributes and bullet points. The `open` attribute shows the responsibilities on page load.

## Local preview

From the repository root, run `python3 -m http.server 8000` and open [localhost](http://localhost:8000/). GitHub Pages serves the static files from the root of `main`. No build step is required.
