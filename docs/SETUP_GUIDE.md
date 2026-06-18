# Setup Guide — Push to GitHub and Apply to Stellar Wave

Follow these steps in order.

---

## Step 1 — Install dependencies and verify the build

```bash
cd soroban-toolkit
npm install
npm run build
npm test
```

All unit tests should pass. Fix any errors before continuing.

---

## Step 2 — Create the repo on GitHub

1. Go to https://github.com/new
2. Name it `soroban-toolkit`
3. Set visibility to **Public**
4. Do NOT initialise with README, .gitignore, or license (already included)
5. Click **Create repository**

---

## Step 3 — Replace YOUR_USERNAME

Open the following files and replace every `YOUR_USERNAME` with your real GitHub handle:

- `README.md`
- `CONTRIBUTING.md`
- `ROADMAP.md`
- `package.json` (repository and bugs URLs)

---

## Step 4 — Push the code

```bash
git init
git add .
git commit -m "feat: initial commit — TypeScript SDK and CLI for Soroban"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/soroban-toolkit.git
git push -u origin main
```

---

## Step 5 — Add GitHub repo topics

On your repo page, click the gear icon next to **About** and add these topics:

```
stellar soroban smart-contracts blockchain sdk cli typescript developer-tools web3
```

This signals to Wave reviewers that the repo is genuinely Stellar-ecosystem.

---

## Step 6 — Verify CI is green

Go to the **Actions** tab on GitHub. The CI workflow should run automatically. Make sure it passes on both Node 18 and Node 20.

---

## Step 7 — Open the 5 Wave issues

Go to **Issues → New Issue** and open the 5 issues from `docs/WAVE_ISSUES.md`.

- Apply the `good first issue` label to issues 1, 2, and 3
- Apply the `Stellar Wave` label to all 5
- Assign a complexity level in the body

Having issues open before you apply shows reviewers the project is ready for contributors.

---

## Step 8 — Install the Drips Wave GitHub App

Go to: https://github.com/apps/drips-wave

Install it and grant access to your `soroban-toolkit` repo.

---

## Step 9 — Apply on Drips Wave

1. Go to https://drips.network/wave
2. Sign in with GitHub
3. Open **Maintainer → Issues**
4. Click **Apply repositories** and select `soroban-toolkit`
5. Choose the **Stellar Wave Program**
6. Submit your application

---

## Step 10 — Once approved, add your issues to the program

After your repo is approved:

1. Open the Drips Wave maintainer dashboard
2. Add your 5 open issues
3. Assign complexity levels (Trivial / Small / Medium)

You can also add the `Stellar Wave` label directly on GitHub — Drips syncs it automatically.

---

## Tips to avoid rejection

- Make sure your repo description on GitHub is filled in (e.g. "TypeScript SDK and CLI for Soroban smart contracts on Stellar")
- Keep making commits — even small improvements — so the repo looks active
- The CI badge in the README should be green before you apply
- If rejected, open a support ticket on the Drips Discord and explain your project
