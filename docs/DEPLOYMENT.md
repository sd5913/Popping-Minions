# Builds, previews and deployment

> **Latest delivery update — 11 December 2026**
>
> The latest integrated browser build contains four playable
> chapters: CH01, CH02, CH03 and CH04, together with the
> prologue and epilogue.
>
> CH02 is now titled **Someone Else's Pace** and is integrated
> as a playable cycling chapter.
>
> The four-chapter build was supplied on 10 December 2026
> and passed 12 local manual acceptance checks on
> 11 December 2026, as reported by the project lead.
>
> Earlier records describing three playable chapters and a
> CH02 narrative transition refer to the 7 December release.
> They are retained as historical development evidence.
>
> This is a post-deadline update. GitHub Pages deployment
> of the latest repository build remains pending.


| Build | Source | Automation | URL |
| --- | --- | --- | --- |
| Missed This Stop | `missed-this-stop/` | Cloudflare Pages Git integration builds from `main` with `npm run build` and publishes `dist`. It also posts per-branch preview URLs on GitHub. | [Cloudflare production](https://popping-minions.pages.dev/) |
| The Open Wild v6 | [Chapter 4 Runner release bundle](https://github.com/sd5913/Popping-Minions/releases/tag/open-wild-v6-chapter4-runner) | The [GitHub Pages workflow](../.github/workflows/open-wild-pages.yml) verifies the release archive against its pinned SHA-256 and deploys it from `main` or on manual dispatch. | [GitHub Pages production](https://sd5913.github.io/Popping-Minions/) |

Cloudflare Pages is configured to use `missed-this-stop/` as its root directory. A future move of that folder must be coordinated with the Cloudflare project settings.

The v6 release bundle includes the final Chapter 04 boarding UI and load-retry flow from the supplied browser build. The editable Open Wild source in `games/open-wild/` builds independently for local development and PR review. To publish a new release bundle, update the release URL and SHA-256 together in the Pages workflow.

For a PR preview of **Missed This Stop**, open the **Cloudflare Pages** check and follow its **Preview URL**. For **Open Wild**, use the PR's build artifact or run the PR branch locally. [Cloudflare Git integration reference](https://developers.cloudflare.com/pages/configuration/git-integration/).

[Game Code Check](../.github/workflows/code-check.yml) runs on PRs to `main` and again after merge. It checks the original HTML prototype and builds both Vite applications from their lockfiles. To play the Open Wild PR artifact, open the PR’s **Check Game Code** run and download **open-wild-pr-build** under **Artifacts**. Extract it, run `python3 -m http.server 8000` in the extracted directory and open `http://localhost:8000/`.

## Credentials

The current Cloudflare deployment uses the Cloudflare GitHub App. GitHub Pages uses its workflow's GitHub-managed token and OIDC permissions. The published apps use public client-side dependencies and currently require no project API key for deployment.

For any future credential used by a GitHub Actions deployment, create a secret under **Settings → Environments → the target environment** and reference it through the workflow's `secrets` context. Keep keys out of repository files, workflow logs and browser bundles. A Vite `VITE_*` variable is exposed to the browser. A feature requiring a private service key should read it server-side.

## Verify a deployment

1. Open the commit or PR and verify the build checks. Play the Cloudflare preview when reviewing changes to the camera build.
2. After merge, check the applicable deployment status against the merge commit.
3. Open the public link and try the changed chapter or control. Record the browser, result and any failure in the PR or backlog.

---

## Final Integrated Release — 7 December 2026

The final integrated browser build is located in
games/open-wild-final/.

This release supersedes the previous v6 deployment
configuration described above.

### Production URL

https://sd5913.github.io/Popping-Minions/

### Deployment Method

- GitHub Actions checks out the repository.
- The workflow verifies the required final game files.
- The static game directory is uploaded as a Pages artifact.
- GitHub Pages publishes the integrated game over HTTPS.

The final build does not require an additional Vite build.

Earlier Vite applications and release bundles remain
available as development history.

### Local Validation

The integrated journey was tested locally from the
prologue through Chapters 01, 03 and 04 to the epilogue.

Chapter 02 remains an illustrated narrative transition.

Production deployment and public browser verification
remain pending until the release pull request is merged.

---

## Four-Chapter Delivery Update

- 7 December: earlier three-chapter GitHub Pages release.
- 10 December: updated public game link and four-chapter
  browser build supplied by the team.
- 11 December: local integration and manual acceptance testing.

[Updated public game](https://the-next-stop-open-wild.stillbaron3.chatgpt.site)

[GitHub Pages](https://sd5913.github.io/Popping-Minions/)

The GitHub Pages URL continues to represent the earlier
repository deployment until the latest release is merged
and its deployment is verified.

### Local execution

From the repository root:

~~~bash
cd games/open-wild-final
python3 -m http.server 18761 --bind 127.0.0.1
~~~

Open http://127.0.0.1:18761/ in a modern browser.

Camera interaction requires browser permission and
localhost or HTTPS.
