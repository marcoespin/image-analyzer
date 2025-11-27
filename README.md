# Image Content Analyzer

An intelligent full-stack application that analyzes images using AI and returns descriptive tags with confidence scores.

## Tech Stack

### Backend
- **Runtime:** Node.js v20
- **Framework:** Express.js v5
- **Language:** TypeScript v5
- **AI Provider:** OpenAI GPT-4o Vision API
- **Testing:** Jest v30, Supertest
- **Architecture:** Controller-Service-Repository Pattern

### Frontend
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript v5
- **Styling:** Tailwind CSS v4
- **HTTP Client:** Axios
- **Architecture:** Clean Architecture (Models-Adapters-Services)

### DevOps
- **Containerization:** Docker, Docker Compose
- **Package Manager:** npm

## Project Structure

```
image-analyzer/
├── backend/                    # Express.js API
│   ├── src/
│   │   ├── config/            # Environment configuration
│   │   ├── controllers/       # Request handlers
│   │   ├── services/          # Business logic
│   │   ├── repositories/      # External API interactions
│   │   ├── middlewares/       # Express middlewares
│   │   ├── routes/            # Route definitions
│   │   └── utils/             # Types and constants
│   ├── tests/                 # Unit tests
│   └── Dockerfile
├── frontend/                   # Next.js Application
│   ├── src/
│   │   ├── models/            # Domain interfaces
│   │   ├── adapters/          # API response transformers
│   │   ├── services/          # HTTP communication
│   │   ├── hooks/             # Custom React hooks
│   │   ├── components/        # UI components
│   │   ├── utilities/         # Helper functions
│   │   ├── config/            # Environment config
│   │   └── app/               # Next.js pages
│   └── Dockerfile
├── docker-compose.yml          # Container orchestration
└── README.md
```

## Prerequisites

- Node.js >= 20.x
- npm >= 10.x
- Docker & Docker Compose (optional, for containerized deployment)
- OpenAI API Key with GPT-4o Vision access

## Quick Start

### Option 1: Local Development

#### 1. Clone the repository

```bash
git clone <repository-url>
cd image-analyzer
```

#### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env and add your OpenAI API key
# OPENAI_API_KEY=your_openai_api_key_here

# Start development server
npm run dev
```

The backend will be available at `http://localhost:3001`

#### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Option 2: Docker Deployment

```bash
# Navigate to the project directory (if not already there)
cd image-analyzer

# Set your OpenAI API key
export OPENAI_API_KEY=your_openai_api_key_here

# Build and run containers
docker-compose up --build

# Or run in detached mode
docker-compose up --build -d
```

Access the application:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:3001`

To stop the containers:
```bash
docker-compose down
```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `PORT` | Server port | No | `3001` |
| `OPENAI_API_KEY` | OpenAI API key | **Yes** | - |
| `NODE_ENV` | Environment mode | No | `development` |

### Frontend (`frontend/.env.local`)

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | No | `http://localhost:3001` |

## API Documentation

### Endpoints

#### Health Check

```
GET /health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

#### Analyze Image

```
POST /api/analyze
```

**Request:**
- Content-Type: `multipart/form-data`
- Body: `image` (file) - Image file (JPEG, PNG, GIF, WebP)
- Max file size: 5MB

**Success Response (200):**
```json
{
  "tags": [
    { "label": "Dog", "confidence": 0.98 },
    { "label": "Golden Retriever", "confidence": 0.95 },
    { "label": "Park", "confidence": 0.91 },
    { "label": "Grass", "confidence": 0.88 }
  ]
}
```

**Error Response (400/500):**
```json
{
  "error": "Error message",
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 400 | Bad Request (invalid file type, missing file, file too large) |
| 500 | Internal Server Error (API failure) |

## Testing

### Backend Tests

```bash
cd backend

# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm run test:watch
```

## Architecture

### Backend (Controller-Service-Repository)

```
Request → Controller → Service → Repository → OpenAI API
                ↓
            Response
```

- **Controllers:** Handle HTTP requests and responses
- **Services:** Contain business logic and orchestration
- **Repositories:** Manage external API communications

### Frontend (Clean Architecture)

```
API Response → Adapter → Model → Hook → Component → UI
```

- **Models:** Define domain interfaces (TypeScript types)
- **Adapters:** Transform API responses to domain models
- **Services:** Handle HTTP communication
- **Hooks:** Manage state and business logic
- **Components:** Presentational UI components

## Features

- Drag & drop image upload
- File type validation (JPEG, PNG, GIF, WebP)
- File size validation (max 5MB)
- Real-time image preview
- Loading indicator during analysis
- Confidence score visualization with color coding
- Responsive design (mobile-first)
- Error handling with user-friendly messages

## Scripts

### Backend

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm test` | Run tests |

### Frontend

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## License

MIT
