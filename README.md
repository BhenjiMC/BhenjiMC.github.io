 Portfolio

My personal portfolio website, built from scratch while studying BSc (Hons) Software Engineering.

**Live site:** https://bhenjimc.github.io

What's on the site

- Journey: a short intro and a simple graph of my learning path
- Projects: work I've built (coming soon)
- Skills: frontend, backend and tools, and how comfortable I am with each
- About: who I am and my education
- Contact: email and a contact form (demo only, so messages are not sent yet)

Built with

- HTML
- CSS: no frameworks, responsive layout for phones and desktop
- JavaScript: draws the journey graph as an SVG

Files

| File | What it does |

| `index.html` | The page content and sections |
| `style.css` | Colours, fonts and layout |
| `script.js` | Journey graph and contact form |

Updating my journey

The graph data is at the top of `script.js`. As I progress, I change each step's `st` value to `'done'`, `'now'` or `'goal'`:

```js
const steps = [
  {name:'The basics',     skills:'HTML · CSS · Python · SQL', st:'done'},
  {name:'Learning now',   skills:'Node.js · APIs',            st:'now'},
  {name:'Full-stack app', skills:'my goal',                   st:'goal'}
];
```

Contact

GitHub: [@BhenjiMC](https://github.com/BhenjiMC)
Email: bhenjid@gmail.com / Bhenji.daulchand@umail.uom.ac.mu
