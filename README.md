# Image Content Analyzer

An intelligent full-stack application that analyzes images using AI and returns descriptive tags.

## Tech Stack

- **Backend:** Node.js v20, Express.js, TypeScript
- **Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS
- **AI Provider:** OpenAI GPT-4o Vision API
- **Containerization:** Docker, Docker Compose

## Prerequisites

- Node.js >= 20.x
- npm >= 10.x
- Docker & Docker Compose (optional)
- OpenAI API Key

## Project Structure

```
image-analyzer/
├── backend/           # Express.js API
├── frontend/          # Next.js Application
├── docker-compose.yml # Container orchestration
└── README.md
```

## Quick Start

### Local Development

#### Backend

```bash
cd backend
npm install
cp .env.example .env
# Add your OPENAI_API_KEY to .env
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

### Docker

```bash
# Set your OpenAI API key
export OPENAI_API_KEY=your_key_here

# Run with Docker Compose
docker-compose up --build
```

## Environment Variables

### Backend (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3001` |
| `OPENAI_API_KEY` | OpenAI API key | Required |

### Frontend (.env.local)

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:3001` |

## API Documentation

### POST /api/analyze

Analyzes an uploaded image and returns descriptive tags.

**Request:**
- Content-Type: `multipart/form-data`
- Body: `image` (file) - Image file (JPEG, PNG, GIF, WebP)

**Response:**
```json
{
  "tags": [
    { "label": "Dog", "confidence": 0.98 },
    { "label": "Golden Retriever", "confidence": 0.95 },
    { "label": "Park", "confidence": 0.91 }
  ]
}
```

**Error Response:**
```json
{
  "error": "Error message",
  "statusCode": 400
}
```

## Architecture

### Backend (Controller-Service-Repository)

- **Controllers:** Handle HTTP requests/responses
- **Services:** Business logic layer
- **Repositories:** External API interactions (OpenAI)

### Frontend (Clean Architecture)

- **Models:** Domain interfaces and types
- **Adapters:** Transform API responses to domain models
- **Services:** HTTP communication layer
- **Hooks:** State management and business logic
- **Components:** Presentational UI components

## License

MIT

