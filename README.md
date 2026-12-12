# Vaibhav Sable - AI Engineer Portfolio

A modern, responsive personal portfolio for an AI engineer focused on Generative AI, Agentic AI, Retrieval-Augmented Generation (RAG), MLOps, and cloud-native application development.

**Live website:** <https://www.vaibhavsable.com/>

## Features

- Responsive portfolio sections for profile, hiring availability, about, experience, skills, achievements, certificates, projects, and contact
- Animated UI built with Framer Motion
- Project cards with video demos, GitHub links, live demos, and architecture diagrams
- Groq-powered portfolio AI assistant
- Pinecone-backed semantic search API
- Voice command navigation for supported browsers
- Speech playback for project summaries
- Working contact form with Nodemailer and SMTP delivery
- Dark, responsive design optimized for desktop and mobile

## Tech Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- React Icons

### AI and Data

- Groq LLaMA 3.3
- LangChain
- LangGraph
- Pinecone
- FAISS
- RAG
- Vector embeddings
- Semantic search
- Prompt engineering

### Backend and APIs

- Next.js Route Handlers
- REST APIs
- Nodemailer
- FastAPI
- PostgreSQL
- MongoDB
- Redis

### Cloud and DevOps

- AWS
- Microsoft Azure
- Docker
- Kubernetes
- GitHub Actions
- MLflow
- Prometheus
- Grafana
- Netlify

## Portfolio Sections

- **Home / Hero**
- **Hiring availability**
- **About**
- **Developer activity**
- **Experience**
- **Skills and expertise**
- **Achievements**
- **Certificates**
- **Featured projects**
- **Contact**

## Project Structure

```text
src/
  app/
    api/
      contact/       # SMTP contact form endpoint
      groq/          # Groq chat completion endpoint
      pinecone/      # Pinecone semantic search endpoint
    layout.tsx       # Root layout and metadata
    page.tsx         # Portfolio page composition
  components/        # Portfolio sections, chat, voice navigation, and UI
public/              # Images, videos, PDFs, and project assets
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm, yarn, pnpm, or Bun

### Installation

```bash
npm install
```

### Environment Variables

Create `.env.local` in the project root:

```env
GROQ_API_KEY=
PINECONE_API_KEY=
PINECONE_INDEX_NAME=porfolio

SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=
SMTP_PASS=
CONTACT_RECEIVER_EMAIL=
```

Use a dedicated SMTP/app password for `SMTP_PASS`. Do not commit real credentials to the repository.

### Run Locally

```bash
npm run dev
```

Open <http://localhost:3000>.

## Available Scripts

```bash
npm run dev       # Start the development server
npm run build     # Create a production build
npm run start     # Start the production server
npm run lint      # Run lint checks
```

## API Endpoints

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/groq` | `POST` | Sends a prompt to Groq and returns an AI-generated response |
| `/api/pinecone` | `POST` | Queries a configured Pinecone vector index |
| `/api/contact` | `POST` | Validates the contact form and sends an SMTP email |

## Deployment

The project can be deployed on Netlify or any platform that supports Next.js.

For Netlify:

1. Import the GitHub repository.
2. Set the environment variables listed above.
3. Use `npm run build` as the build command.
4. Configure Next.js support using `@netlify/plugin-nextjs`.

## Contact

- GitHub: <https://github.com/Vaibhavsable451>
- LinkedIn: <https://www.linkedin.com/in/vaibhavsable-ai-engineer/>
- Portfolio: <https://www.vaibhavsable.com/>
