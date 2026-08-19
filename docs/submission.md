# GitHub and submission steps

## 1. Create the Git commit

Run these in PowerShell from the project folder. Replace the email with the email attached to your GitHub account.

```powershell
cd "D:\web application backed by CognoDB"
git config user.name "Perala Srivenkat"
git config user.email "YOUR_GITHUB_EMAIL"
git add .
git commit -m "Build SkillBridge CognoDB graph application"
```

Before committing, run `git status --short`. It must not show `.env`, any password, or any `node_modules` files.

## 2. Publish to GitHub

Create a new empty GitHub repository named `skillbridge-cognodb` (public is simplest for review). Do **not** ask GitHub to create a README, `.gitignore`, or license because this project already has them.

Then run:

```powershell
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/skillbridge-cognodb.git
git push -u origin main
```

## 3. Deploy and record

1. Deploy the pushed repository with [the Render checklist](deployment.md).
2. Record the two-minute walkthrough using [the recording script](recording-script.md).
3. Put the hosted app link and recording link at the top of `README.md` before the final commit.

## 4. Send the submission email

To: `hr@wexa.ai`
Subject: `CognoDB Assignment 2 – Perala Srivenkat`

Suggested body:

```text
Hello WEXA AI team,

Please find my CognoDB take-home submission below.

GitHub repository: <repository URL>
Hosted demo: <deployed application URL>
Screen recording: <recording URL>

The CognoDB instance is running for review.

Regards,
Perala Srivenkat
```
