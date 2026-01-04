# Corgi Games Website

Static website for [corgigames.com](https://corgigames.com) - home of Corgi Sudoku and other delightful games.

This site provides the required pages for iOS App Store submission:
- Privacy Policy
- Terms of Service
- Support/Contact

## Tech Stack

- Next.js 16 with static export
- Tailwind CSS v4
- TypeScript
- Cloudflare Pages (hosting)

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npx serve out
```

## Deployment

The site automatically deploys to Cloudflare Pages on push to `main` via GitHub Actions.

### Required Secrets

Add these secrets in your GitHub repository settings (Settings > Secrets and variables > Actions):

- `CLOUDFLARE_API_TOKEN` - Cloudflare API token with Pages edit permissions
- `CLOUDFLARE_ACCOUNT_ID` - Your Cloudflare account ID

### Creating a Cloudflare API Token

1. Go to [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Click "Create Token"
3. Use "Edit Cloudflare Workers" template or create custom token with:
   - Account > Cloudflare Pages > Edit
   - Account > Account Settings > Read

## URLs for App Store Connect

After deployment, use these URLs in App Store Connect:

- **Privacy Policy:** https://corgigames.com/privacy
- **Support URL:** https://corgigames.com/support
- **Terms of Service:** https://corgigames.com/terms
