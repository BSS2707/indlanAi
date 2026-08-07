# IndLan AI

A modern AI chat application with support for multiple Indian languages, built with Next.js (frontend) and FastAPI (backend).

## Features

- **Multi-Language Support**: Responds in 22 Indian languages including Hindi, Gujarati, Tamil, Bengali, and more
- **Dark Mode**: Default dark theme with light mode toggle
- **Model Selection**: Choose from multiple AI models (Qwen 2.5, Llama 3)
- **Streaming Responses**: Real-time AI response streaming
- **Stop Generation**: Ability to stop AI responses mid-generation
- **User Authentication**: Secure login and registration
- **Chat History**: Persistent chat sessions
- **Settings Management**: Customize model preferences, temperature, and language
- **Responsive Design**: Works seamlessly on desktop and mobile

## Tech Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Markdown** - Markdown rendering

### Backend
- **FastAPI** - Python web framework
- **SQLAlchemy** - ORM
- **SQLite** - Database
- **Ollama** - Local AI model hosting
- **Pydantic** - Data validation

## Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- Ollama installed and running
- At least one AI model pulled in Ollama (e.g., `ollama pull qwen2.5:3b`)

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. The database will be created automatically on first run

6. Start the backend server:
```bash
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your API URL:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

5. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Ollama Setup

1. Install Ollama from [ollama.com](https://ollama.com)

2. Pull a model:
```bash
ollama pull qwen2.5:3b
```

3. Start Ollama:
```bash
ollama serve
```

## Usage

1. Open `http://localhost:3000` in your browser
2. Register a new account or login
3. Start chatting with IndLan AI
4. Customize your experience in Settings:
   - Choose your preferred language
   - Select AI model
   - Adjust temperature and top_p parameters

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Chat
- `POST /api/chat/stream` - Stream chat response
- `GET /api/chat/sessions` - Get chat sessions
- `GET /api/chat/sessions/{id}/messages` - Get session messages

### Settings
- `GET /api/settings` - Get user settings
- `PUT /api/settings` - Update user settings
- `GET /api/settings/models` - Get available models

## Project Structure

```
indlanAi/
├── backend/
│   ├── app/
│   │   ├── api/          # API endpoints
│   │   ├── core/         # Core functionality
│   │   ├── models/       # Database models
│   │   ├── schemas/      # Pydantic schemas
│   │   └── services/     # Business logic
│   ├── requirements.txt
│   └── indlan.db         # SQLite database
├── frontend/
│   ├── src/
│   │   ├── app/          # Next.js app directory
│   │   ├── components/   # React components
│   │   ├── context/      # React context
│   │   ├── lib/          # Utility functions
│   │   └── types/        # TypeScript types
│   └── package.json
└── README.md
```

## Supported Languages

- English
- Hindi (हिन्दी)
- Bengali (বাংলা)
- Telugu (తెలుగు)
- Marathi (मराठी)
- Tamil (தமிழ்)
- Gujarati (ગુજરાતી)
- Kannada (ಕನ್ನಡ)
- Malayalam (മലയാളം)
- Punjabi (ਪੰਜਾਬੀ)
- Odia (ଓଡ଼ିଆ)
- Assamese (অসমীয়া)
- Urdu (اردو)
- Sindhi (سنڌي)
- Nepali (नेपाली)
- Kashmiri (کٲشُر)
- Konkani (कोंकणी)
- Maithili (मैथिली)
- Sanskrit (संस्कृतम्)
- Dogri (डोगरी)
- Manipuri (মৈতৈলোন্)
- Bhojpuri (भोजपुरी)

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (app/core/config.py)
```
OLLAMA_BASE_URL=http://localhost:11434
DEFAULT_MODEL=qwen2.5:3b
```

## Development

### Backend Development
```bash
cd backend
python -m uvicorn app.main:app --reload
```

### Frontend Development
```bash
cd frontend
npm run dev
```

## Building for Production

### Frontend
```bash
cd frontend
npm run build
npm start
```

### Backend
```bash
cd backend
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## Troubleshooting

### Backend won't start
- Ensure Python 3.9+ is installed
- Check that all dependencies are installed
- Verify Ollama is running

### Frontend can't connect to backend
- Check that backend is running on port 8000
- Verify NEXT_PUBLIC_API_URL in .env.local
- Check CORS settings in backend

### AI responses are slow
- Use a smaller model (qwen2.5:3b)
- Lower temperature in settings
- Ensure Ollama has sufficient resources

## License

This project is created by Bhavya S Solanki at IndLan Technologies.

## Support

For issues and questions, please contact the development team.
