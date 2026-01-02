# Cloudflare Workers Deployment Setup

This guide explains how to deploy your portfolio to Cloudflare Workers using GitHub Actions.

## Prerequisites

- A Cloudflare account (free tier works)
- GitHub repository with your portfolio code
- Git installed locally

## Step-by-Step Setup

### 1. Get Cloudflare Credentials

#### A. Get your Account ID
1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Go to **Workers & Pages**
3. Copy your **Account ID** from the right sidebar

#### B. Create an API Token
1. Go to **My Profile** → **API Tokens** → **Create Token**
2. Use the **Edit Cloudflare Workers** template
3. Or create a custom token with these permissions:
   - **Account** → **Cloudflare Workers Scripts** → **Edit**
   - **Account** → **Account Settings** → **Read**
4. Click **Continue to summary** → **Create Token**
5. **Copy the token** (you won't see it again!)

### 2. Add Secrets to GitHub

1. Go to your GitHub repository
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add these two secrets:

   **Secret 1:**
   - Name: `CLOUDFLARE_API_TOKEN`
   - Value: [paste the API token from step 1B]

   **Secret 2:**
   - Name: `CLOUDFLARE_ACCOUNT_ID`
   - Value: [paste the Account ID from step 1A]

### 3. Project Structure

Your repository should have this structure:
```
portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── src/
│   └── index.js                # Cloudflare Worker script
├── index.html                  # Your portfolio HTML
├── wrangler.toml              # Cloudflare Workers config
├── PORTFOLIO_DATA.md          # Your portfolio data
└── CLOUDFLARE_SETUP.md        # This file
```

### 4. Configuration Files

#### wrangler.toml
This file configures your Cloudflare Worker:
- `name`: Your worker name (will be `portfolio.your-subdomain.workers.dev`)
- `main`: Entry point for the worker
- `compatibility_date`: Cloudflare Workers API version

#### src/index.js
This worker serves your `index.html` file for all requests.

### 5. Deploy

#### Automatic Deployment (Recommended)
Every time you push to the `main` branch, GitHub Actions will automatically deploy your portfolio.

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

#### Manual Deployment
You can also trigger deployment manually:
1. Go to **Actions** tab in GitHub
2. Click **Deploy to Cloudflare Workers**
3. Click **Run workflow** → **Run workflow**

### 6. Access Your Portfolio

After deployment (takes ~1-2 minutes), your portfolio will be live at:
```
https://portfolio.[your-account-name].workers.dev
```

You can find the exact URL in:
- The GitHub Actions logs (click on the deployment run)
- Cloudflare Dashboard → Workers & Pages → your worker

### 7. Custom Domain (Optional)

To use your own domain:

1. Add your domain to Cloudflare
2. Go to **Workers & Pages** → Your worker → **Settings** → **Triggers**
3. Click **Add Custom Domain**
4. Enter your domain (e.g., `portfolio.yourdomain.com`)
5. Cloudflare will automatically configure DNS

## Troubleshooting

### Deployment fails with "Authentication error"
- Check that your `CLOUDFLARE_API_TOKEN` is correct
- Ensure the API token has the correct permissions
- Regenerate the token if needed

### Deployment fails with "Account ID not found"
- Verify your `CLOUDFLARE_ACCOUNT_ID` is correct
- Copy it again from the Cloudflare dashboard

### Worker returns 404
- Check that `index.html` exists in your repository root
- Verify the worker is deployed in Cloudflare Dashboard
- Check the worker logs in Cloudflare Dashboard

### Changes not appearing
- Wait 1-2 minutes for global propagation
- Clear your browser cache (Ctrl+Shift+R / Cmd+Shift+R)
- Check if deployment succeeded in GitHub Actions

## Local Testing

To test your worker locally:

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Start local dev server
wrangler dev
```

Your portfolio will be available at `http://localhost:8787`

## Cost

Cloudflare Workers free tier includes:
- 100,000 requests per day
- 10ms CPU time per request
- Unlimited bandwidth

This is more than enough for a personal portfolio!

## Updating Your Portfolio

1. Edit `PORTFOLIO_DATA.md` with your projects
2. Regenerate HTML using the agent
3. Commit and push to GitHub
4. Automatic deployment happens within 1-2 minutes

## Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [Wrangler CLI Docs](https://developers.cloudflare.com/workers/wrangler/)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
