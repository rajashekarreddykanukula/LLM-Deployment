# LLM Deployment — Vercel

This repository demonstrates serverless application deployment and Generative AI application integration using Python, FastAPI, Google Gemini, Vercel and GitHub.

The project focuses on hands-on cloud engineering, LLM integration, continuous deployment, environment configuration and production troubleshooting.

## Live Deployments

| Application | Production URL | Current Status |
|---|---|---|
| Basic FastAPI SaaS | https://6pmdeployment-chi.vercel.app | Active |
| GenAI Chatbot SaaS | https://genai-chatbot-saas-tawny.vercel.app | Intentionally Paused |

The GenAI chatbot was successfully deployed and validated. It is currently paused to protect LLM API usage quotas and can be resumed when required.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Large Language Model | Gemini 3.5 Flash Lite |
| LLM Integration | Google GenAI SDK |
| Local API Server | Uvicorn |
| Cloud Platform | Vercel |
| Deployment Model | Serverless |
| Version Control | Git, GitHub |
| Continuous Deployment | Vercel GitHub Integration |
| Secret Management | Environment Variables |

## Repository Structure

```text
LLM-Deployment/
├── saas/
│   ├── app.py
│   ├── requirements.txt
│   └── vercel.json
│
├── genai_chatbot_saas/
│   ├── backend/
│   │   ├── __init__.py
│   │   ├── index.py
│   │   ├── config.py
│   │   └── gemini_service.py
│   ├── frontend/
│   │   ├── index.html
│   │   ├── app.js
│   │   └── style.css
│   ├── requirements.txt
│   ├── vercel.json
│   └── .gitignore
│
└── README.md
```

## Monorepo Deployment

Both applications are maintained within the same GitHub repository and deployed as independent Vercel projects using separate root directories.

| Vercel Project | Root Directory |
|---|---|
| 6pmdeployment | saas |
| genai-chatbot-saas | genai_chatbot_saas |

## Application 1 — Basic FastAPI SaaS

A lightweight Python FastAPI application demonstrating:

- Serverless application deployment.
- HTTP endpoint configuration.
- Vercel CLI integration.
- GitHub-based continuous deployment.
- Preview and production environments.
- Stable production domains and deployment-specific URLs.

## Application 2 — GenAI Chatbot SaaS

A Generative AI chatbot integrating a JavaScript frontend with a Python FastAPI backend and Google's Gemini API.

### Application Architecture

```text
             User Browser
                  |
                HTTPS
                  |
                  v
          Vercel Frontend
       HTML / CSS / JavaScript
                  |
           POST /api/chat
                  |
                  v
       FastAPI Serverless Backend
                  |
           Google GenAI SDK
                  |
                  v
           Google Gemini API
          Gemini 3.5 Flash Lite
                  |
                  v
           Generated Response
```

The application is hosted on Vercel, while the LLM is hosted and managed by Google. The backend invokes the model through the Gemini API.

### Application Features

- Interactive chatbot interface.
- Real-time LLM-generated responses.
- Light and dark themes.
- New chat functionality.
- REST API integration.
- Environment-aware API routing.
- Backend-managed API credentials.
- Basic error handling.

## Local Development

Navigate to the GenAI application directory:

```bash
cd genai_chatbot_saas
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment using Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

Create a local `.env` file:

```env
GEMINI_API_KEY=your_api_key
MODEL_NAME=gemini-3.5-flash-lite
```

### Start Backend

From the `genai_chatbot_saas` root directory:

```bash
python -m uvicorn backend.index:app --port 8001
```

### Start Frontend

Open a separate terminal from the application root:

```bash
cd frontend
python -m http.server 5500
```

### Local Endpoints

| Service | URL |
|---|---|
| Frontend | http://127.0.0.1:5500 |
| Backend | http://127.0.0.1:8001 |
| Swagger API Documentation | http://127.0.0.1:8001/docs |

## Environment Variables

| Variable | Purpose |
|---|---|
| GEMINI_API_KEY | Authentication with Google Gemini API |
| MODEL_NAME | Gemini model selection |

Local environment variables are managed through the `.env` file.

Cloud environment variables are configured through Vercel Project Settings.

Sensitive credentials are excluded from Git using `.gitignore`.

## Continuous Deployment

```text
Local Development
        |
        v
    Git Commit
        |
        v
 GitHub Push (main)
        |
        v
 Vercel Build Process
        |
        v
 Production Deployment
        |
        v
 Stable Production URL
```

- GitHub repository is integrated with Vercel.
- Changes pushed to the `main` branch automatically trigger deployments, subject to project build settings.
- Each deployment receives a unique deployment URL.
- The stable production URL points to the current successful production deployment.
- Previous deployments are retained for inspection and rollback, subject to retention settings.
- Manual deployment is not required for every code change.

## Manual Deployment

Run the following commands from the directory linked to the intended Vercel project.

| Command | Purpose |
|---|---|
| `vercel login` | Authenticate with Vercel |
| `vercel whoami` | Verify authenticated user |
| `vercel link` | Link local directory to a Vercel project |
| `vercel git connect` | Connect GitHub repository |
| `vercel .` | Create preview deployment |
| `vercel --prod` | Create production deployment |
| `vercel ls` | List deployments |
| `vercel project ls` | List Vercel projects |

## Production Troubleshooting

| Issue | Resolution |
|---|---|
| Python dependency incompatibility | Upgraded and pinned compatible dependencies |
| Hardcoded localhost API endpoint | Implemented environment-aware API routing |
| Git push rejection | Synchronized remote changes using Git rebase |
| Backend HTTP 500 error | Corrected Python package imports |
| ModuleNotFoundError | Implemented package-based imports and added `__init__.py` |
| Gemini API 404 model error | Updated model configuration |
| Cloud API key configuration | Configured Vercel environment variables |
| Unauthorized API usage risk | Intentionally paused GenAI deployment |

## Security Considerations

### Implemented

- HTTPS communication.
- Server-side API key management.
- Environment-based configuration.
- Sensitive file exclusion using `.gitignore`.
- Deployment pause and resume capability.

### Planned Enhancements

- User authentication and authorization.
- API rate limiting.
- Input validation and request size limits.
- LLM token consumption monitoring.
- Restricted CORS configuration.
- API usage and cost controls.

The GenAI chatbot is a learning and portfolio demonstration rather than a fully secured production SaaS platform.

## Deployment Lifecycle Management

The GenAI application was successfully deployed, tested and intentionally paused.

While paused, the production URL returns:

```text
HTTP 503: SERVICE_UNAVAILABLE
Code: DEPLOYMENT_PAUSED
```

The project configuration and production domain are retained for future use.

## Future Enhancements

- Conversation history and memory.
- Streaming LLM responses.
- Markdown response rendering.
- Retrieval-Augmented Generation (RAG).
- Multiple LLM provider integration.
- Application monitoring and observability.
- Automated API testing.
- LLM response evaluation.
- Authentication and rate limiting.

## Key Learning Outcomes

- Serverless cloud architecture.
- End-to-end GenAI application deployment.
- LLM API integration.
- Python dependency management.
- Frontend and backend integration.
- Monorepo deployment architecture.
- GitHub-based continuous deployment.
- Cloud environment and secret management.
- Production runtime troubleshooting.
- Deployment lifecycle management.
- API security and usage considerations.

## Acknowledgements

Original GenAI chatbot template by Prakaash Senapati.

Adapted, configured, tested, troubleshot and deployed by Rajashekar Kanukula as part of hands-on GenAI, cloud and software engineering practice.
