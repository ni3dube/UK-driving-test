# Learner — UK Theory Test Practice

A friendly, responsive practice app for people preparing for the UK driving theory test. It includes a 10-question warm-up, four topic-based quizzes, answer explanations and a score summary. Questions are for practice and are not official DVSA test questions.

## Run locally

```bash
pnpm install
pnpm dev
```

Check the app before deployment:

```bash
pnpm lint
pnpm build
```

## Automatic deployment

The GitHub Actions workflow in `.github/workflows/deploy.yml` runs lint and build checks, then publishes the production site to GitHub Pages whenever changes are pushed to `main`. It can also be started manually from the repository's **Actions** tab.

To enable deployment, open **Settings → Pages** in the GitHub repository and set **Build and deployment → Source** to **GitHub Actions**. The workflow grants itself the Pages permissions it needs; no deployment secrets are required.

The published URL will be `https://<owner>.github.io/<repository>/`.
