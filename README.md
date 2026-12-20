# LLM Deployment — Vercel

This repository demonstrates FastAPI serverless deployment and GenAI-powered application deployment using Vercel and GitHub continuous deployment.

## Live Deployments

| Application | Technology | Production URL |
|---|---|---|
| Basic SaaS API | Python, FastAPI | https://6pmdeployment-chi.vercel.app |
| GenAI Chatbot SaaS | FastAPI, Gemini 3.5 Flash Lite, JavaScript | https://genai-chatbot-saas-tawny.vercel.app |

## Repository Structure

```text
LLM-Deployment/
├── saas/
└── genai_chatbot_saas/
    ├── backend/
    ├── frontend/
    ├── requirements.txt
    ├── vercel.json
    └── .gitignore
```

## Monorepo Deployment

Both applications are maintained in the same GitHub repository and deployed as independent Vercel projects using separate root directories.

| Vercel Project | Root Directory |
|---|---|
| 6pmdeployment | saas |
| genai-chatbot-saas | genai_chatbot_saas |

## GenAI Chatbot Architecture

```text
User Browser
     |
     v
HTML / CSS / JavaScript
     |
     v
FastAPI Serverless Backend
     |
     v
Google GenAI SDK
     |
     v
Gemini 3.5 Flash Lite
```

## Environment Variables

The GenAI application uses the following environment variables:

- `GEMINI_API_KEY`
- `MODEL_NAME`

Local secrets are managed through `.env` files, while cloud secrets are configured in Vercel Environment Variables.

## Continuous Deployment

- GitHub repository is integrated with Vercel.
- Changes pushed to the `main` branch automatically trigger deployments, subject to project build settings.
- Each deployment receives a unique deployment URL.
- The stable production URL points to the current successful production deployment.
- Previous deployments are retained for inspection and rollback, subject to retention settings.

## Manual Deployment

Run the following commands from the directory linked to the intended Vercel project:

- Preview deployment: `vercel .`
- Production deployment: `vercel --prod`
- List deployments: `vercel ls`

## Troubleshooting and Learning Outcomes

- Python dependency compatibility and version management.
- Environment-aware frontend API routing.
- Python package-based imports for serverless execution.
- LLM model configuration and API integration.
- Git synchronization and continuous deployment.
- Cloud runtime monitoring and troubleshooting.

## Security

- HTTPS communication.
- Backend-managed API keys.
- Secret exclusion through `.gitignore`.
- Authentication and rate limiting are planned future enhancements.

The GenAI chatbot is a learning and portfolio demonstration. Live access may be disabled to protect API quotas.

## Acknowledgements

Original GenAI chatbot template by Prakaash Senapati.

Adapted, configured, tested, troubleshot and deployed by Rajashekar Kanukula.
