## Live Deployment

The FastAPI SaaS application is deployed on Vercel.

**Production URL:** https://6pmdeployment-chi.vercel.app

### Continuous Deployment

- GitHub repository is integrated with Vercel.
- Changes pushed to the `main` branch automatically trigger production deployments.
- Each deployment receives a unique deployment URL.
- The stable production URL points to the current successful production deployment.
- Previous deployments are retained for inspection and rollback, subject to retention settings.

### Manual Deployment

- Preview deployment: `vercel .`
- Production deployment: `vercel --prod`
- List deployments: `vercel ls`
