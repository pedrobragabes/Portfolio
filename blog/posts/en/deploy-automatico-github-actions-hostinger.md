---
title: "Deploying to Hostinger with GitHub Actions and FTP"
description: "How I publish a static site on each push to main and check the result."
---

I use GitHub Actions to publish the site whenever a change lands on `main`.

## 1. Repository secrets

I store the FTP connection details in GitHub Secrets under `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`. The values stay out of the repository.

## 2. The workflow

1. Check out the repository.
2. Build and test the public files.
3. Use an FTP action to upload the release to `public_html/`.

The release excludes Git metadata, documentation and Markdown sources.

## 3. Before merging

Protect the main branch, review pull requests and keep a record of previous deployments so you can restore a working version.

## 4. After publishing

I check HTTPS, the main links, the contact option and the sitemap. Comparing hashes also lets me catch files that failed to upload.
