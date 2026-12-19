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
- **Pydantic** - Data validation

## Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- An OpenAI-compatible AI provider API key (Groq or another compatible provider)
- IndLan runtime extras: `pip install -r requirements.txt`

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

### Backend (environment variables)
```
AI_API_BASE_URL=https://api.groq.com/openai/v1
AI_API_KEY=your-provider-api-key
DEFAULT_MODEL=llama-3.3-70b-versatile
SECONDARY_MODEL=llama-3.1-8b-instant
OPTIONAL_MODEL=qwen/qwen3-32b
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

## Deployment

### Vercel + Render Deployment

#### Backend Deployment (Render)

1. **Create Render Account**
   - Go to [render.com](https://render.com) and sign up
   - Connect your GitHub account

2. **Create PostgreSQL Database**
   - Go to Render Dashboard → New → PostgreSQL
   - Name: `indlan-db`
   - Choose region closest to your users
   - Click "Create Database"
   - Copy the internal database URL

3. **Update Backend for PostgreSQL**
   - Install `psycopg2-binary` in backend requirements:
   ```bash
   pip install psycopg2-binary
   ```
   - Update `backend/app/core/config.py`:
   ```python
   DATABASE_URL = os.getenv("DATABASE_URL")
   ```

4. **Deploy Backend**
   - Go to Render Dashboard → New → Web Service
   - Connect your GitHub repo
   - Select `indlanAi/backend` as root directory
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Add Environment Variables:
     - `DATABASE_URL`: Your PostgreSQL connection string
     - `AI_API_BASE_URL`: OpenAI-compatible API base URL
     - `AI_API_KEY`: Provider API key
     - `SECRET_KEY`: Generate a random secret key
   - Click "Create Web Service"
   - Copy the deployed backend URL

5. **Note**: Store the provider API key only in Render environment variables. Never commit it to GitHub.

#### Frontend Deployment (Vercel)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com) and sign up
   - Connect your GitHub account

2. **Deploy Frontend**
   - Go to Vercel Dashboard → Add New Project
   - Import your GitHub repo `BSS2707/indlanAi`
   - Set Root Directory to `frontend`
   - Framework Preset: Next.js
   - Add Environment Variable:
     - `NEXT_PUBLIC_API_URL`: Your Render backend URL (e.g., `https://your-backend.onrender.com`)
   - Click "Deploy"
   - Wait for deployment to complete

3. **Custom Domain (Optional)**
   - Go to project settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

#### Post-Deployment Steps

1. **Run Database Migrations**
   - Access your Render service
   - Use the Render shell to run migrations if needed

2. **Test the Application**
   - Visit your Vercel URL
   - Test registration and login
   - Test chat functionality
   - Verify API connectivity

3. **Monitor Logs**
   - Check Render logs for backend issues
   - Check Vercel logs for frontend issues

### Alternative: Railway (All-in-One)

1. Create account at [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select `BSS2707/indlanAi`
4. Railway will detect both services
5. Add environment variables for each service
6. Deploy both frontend and backend together

## Troubleshooting

### Backend won't start
- Ensure Python 3.9+ is installed
- Check that all dependencies are installed
- Verify `AI_API_BASE_URL` and `AI_API_KEY` are configured

### Frontend can't connect to backend
- Check that backend is running on port 8000
- Verify NEXT_PUBLIC_API_URL in .env.local
- Check CORS settings in backend

### AI responses are slow
- Use `llama-3.1-8b-instant` for faster responses
- Lower temperature in settings
- Verify provider API connectivity and quota

### Deployment Issues
- Check Render logs for backend errors
- Verify environment variables are set correctly
- Ensure database connection string is valid
- Check Vercel deployment logs for frontend errors

## License

This project is created by Bhavya S Solanki at IndLan Technologies.

## Support

For issues and questions, please contact the development team.
