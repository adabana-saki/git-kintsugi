<img src="gallery/moss-fern.svg" width="100%" alt="A tea bowl with three cracks mended in gold, each one numbered and dated">

# git-kintsugi

**Streaks count the days you worked. This keeps the days you came back.**

git-kintsugi turns your year on GitHub into one tea bowl. Every long rest becomes a crack, and every crack is mended in gold, the way broken pottery is repaired in Japan. The bowl goes on your profile and is mended again every day.

**[Make your bowl →](https://adabana-saki.github.io/git-kintsugi/)** No install, no sign-in. Type a GitHub name.

[English](README.md) · [日本語](README.ja.md)

<table>
<tr><td width="50%"><img src="gallery/octo-crafter.svg" alt="A blue bowl with a long gold seam for a rest of 139 days"></td><td width="50%"><img src="gallery/kettle.svg" alt="A pale bowl mended six times"></td></tr>
<tr><td width="50%"><img src="gallery/night-owl.svg" alt="A black tenmoku bowl with one seam"></td><td width="50%"><img src="gallery/teapot-dev.svg" alt="A celadon bowl with no cracks at all"></td></tr>
</table>

## How to read a bowl

| You see | It means |
|---|---|
| **A gold seam** | A run of quiet days. The longer the rest, the longer the crack. Each seam is numbered and dated, and sits where it happened in the year, from left to right |
| **The glaze** | Your most used language, each with a glaze named after a real one: `gosu` blue for TypeScript, `tetsu` iron red for Rust, `celadon` for Python, `kiseto` yellow for JavaScript, `tenmoku` black for C and C++, and ten more |
| **A second glaze on one side** | Your second language, poured over |
| **The shape** | Many languages make it wider. A long unbroken run makes it deeper |
| **Fine dark cracks** | Rests of a few days. They only craze the glaze |
| **Steam** | You worked today or yesterday, so the tea is still warm |

Nobody's bowl is the same, and the same year always makes the same bowl. A year with no cracks is a fine bowl too. It says so, and adds that rest is still allowed.

## Put it on your profile

The [page](https://adabana-saki.github.io/git-kintsugi/) writes both of these for you. By hand:

1. In your profile repository (`your-name/your-name`), add `.github/workflows/kintsugi.yml`:

```yaml
name: kintsugi
on:
  schedule: [{ cron: "23 4 * * *" }]
  workflow_dispatch:
  push: { paths: [.github/workflows/kintsugi.yml] }
permissions:
  contents: write
jobs:
  mend:
    runs-on: ubuntu-latest
    steps:
      - uses: adabana-saki/git-kintsugi@v1
```

2. Add this to your `README.md`, with your login in place of both `YOU`s:

```markdown
![My year as a tea bowl, mended in gold](https://raw.githubusercontent.com/YOU/YOU/kintsugi/kintsugi.svg)
```

The bowl goes to a branch of its own called `kintsugi`, so your history stays clean. It is an animated SVG with no JavaScript, no outside fonts and no tracking, drawn by a GitHub Action in your own repository. Only public activity is read.

### Options

| Input | Default | What it does |
|---|---|---|
| `seam` | `14` | How many quiet days in a row break the bowl, from 7 to 90 |
| `lang` | `en` | `en` or `ja` |
| `name` | the login | The name written beside the bowl |
| `glaze` | from your top language | `gosu` `kiseto` `celadon` `tetsu` `seihakuji` `kaki` `tenmoku` `murasaki` `shinsha` `shino` `bizen` `ruri` `oribe` `hagi` `namako` |
| `user` | repository owner | Whose year to draw |
| `branch` | `kintsugi` | Where the picture goes. **The branch is replaced on every run**, so give it a name you use for nothing else |
| `token` | the job's own token | Used to read contributions and push the branch |

To draw one on your own machine (Node 20 or newer, nothing to install):

```sh
GITHUB_TOKEN=... node src/cli.mjs --user YOU --seam 21
```

## Why

Contribution graphs and streak counters only know two kinds of day, and they punish one of them. But a year of work has rests in it: a new job, a child, an illness, an exam, a summer. Kintsugi is the craft of mending a broken bowl with lacquer and gold, so that the break becomes the most valued part of it. This is the same idea, for a year of commits.

If the bowl said something true about your year, a ⭐ helps other people find it.

## Contributing

A glaze is one line in [`src/bowl.mjs`](src/bowl.mjs): three colours and the languages that use it. New glazes, better bowls and translations are welcome. Run `npm test` and `npm run gallery` before a pull request.

## License

Code: [MIT](LICENSE). The lettering is outlined from Shippori Mincho and Zen Kaku Gothic New, under the [SIL Open Font License](licenses). Its sister projects: [commitfolk](https://github.com/adabana-saki/commitfolk) and [commit-toybox](https://github.com/adabana-saki/commit-toybox).
