# Deployment Guide

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## Deployment Options

### 1. Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### 2. Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

Or use Netlify's drag-and-drop deployment:
1. Build: `npm run build`
2. Drag `dist/` folder to netlify.com/drop

### 3. GitHub Pages

Add to `vite.config.js`:
```js
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

Then deploy:
```bash
npm run build
npx gh-pages -d dist
```

### 4. Firebase Hosting

```bash
# Install Firebase CLI
npm i -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Deploy
npm run build
firebase deploy
```

Set `dist` as your public directory.

### 5. Docker

```dockerfile
# Dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t ecommerce-app .
docker run -p 80:80 ecommerce-app
```

## Environment Variables

For production, set these environment variables:

```
VITE_APP_NAME=ModernShop
VITE_ENV=production
VITE_API_URL=https://your-api.com
```

## Performance Checklist

- ✅ Images optimized and lazy-loaded
- ✅ Code splitting with React Router
- ✅ Minified CSS and JS
- ✅ Gzip/Brotli compression (handled by hosting)
- ✅ CDN for static assets
- ✅ Browser caching configured

## Post-Deployment

1. Test all routes work correctly
2. Check mobile responsiveness
3. Verify cart persistence
4. Test form validations
5. Check animations performance
6. Monitor lighthouse scores

## Monitoring

Consider adding:
- Google Analytics
- Sentry for error tracking
- Vercel Analytics
- LogRocket for session replay

## Continuous Deployment

For automatic deployments:

1. Push to GitHub
2. Connect to Vercel/Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Node version: 18+

Every push to main branch will auto-deploy.

## Domain Configuration

1. Purchase domain
2. Add DNS records:
   - A record to hosting IP
   - CNAME for www subdomain
3. Configure SSL (automatic on most platforms)

## Maintenance

- Update dependencies regularly
- Monitor bundle size
- Review lighthouse reports
- A/B test features
- Collect user feedback
