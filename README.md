# AI Movie Insight Builder

A full-stack web application that fetches movie details from IMDb IDs and provides AI-powered sentiment analysis of audience reviews.

## Features

- Input IMDb movie ID (e.g., tt0133093)
- Display movie title, poster, cast, release year, rating, and plot summary
- AI-generated summary of audience sentiment
- Overall sentiment classification (positive/mixed/negative)
- Responsive design with modern UI
- Error handling and validation

## Tech Stack

- **Frontend**: Next.js 14 with React and TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **APIs**: The Movie Database (TMDB) API for movie data, OpenAI API for sentiment analysis
- **Deployment**: Vercel

## Setup Instructions

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file in the root directory with your API keys:
   ```
   TMDB_API_KEY=your_tmdb_api_key_here
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   - Get TMDB API key from [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
   - Get OpenAI API key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Testing

Run the test suite:
```bash
npm test
```

## Deployment

Deploy to Vercel:
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Assumptions

- Users will provide valid IMDb IDs
- TMDB API and OpenAI API are available and functioning
- Sufficient API rate limits for demo purposes
- Reviews are available in English for sentiment analysis

## Rationale for Tech Stack

- Next.js provides excellent performance with server-side rendering and API routes
- TypeScript ensures type safety and better development experience
- Tailwind CSS allows for rapid UI development with consistent styling
- TMDB API provides comprehensive movie data including reviews
- OpenAI enables advanced natural language processing for sentiment analysis
