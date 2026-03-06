import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: imdbId } = await params;

  if (!TMDB_API_KEY || !OPENAI_API_KEY) {
    return NextResponse.json({ error: 'API keys not configured' }, { status: 500 });
  }

  try {
    // Find movie by IMDb ID
    const findResponse = await fetch(`https://api.themoviedb.org/3/find/${imdbId}?api_key=${TMDB_API_KEY}&external_source=imdb_id`);
    const findData = await findResponse.json();

    if (!findData.movie_results || findData.movie_results.length === 0) {
      return NextResponse.json({ error: 'Movie not found' }, { status: 404 });
    }

    const movie = findData.movie_results[0];
    const movieId = movie.id;

    // Get movie details
    const detailsResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${TMDB_API_KEY}`);
    const details = await detailsResponse.json();

    // Get cast
    const creditsResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${TMDB_API_KEY}`);
    const credits = await creditsResponse.json();

    // Get reviews
    const reviewsResponse = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/reviews?api_key=${TMDB_API_KEY}`);
    const reviewsData = await reviewsResponse.json();

    const reviews = reviewsData.results.map((r: any) => r.content).join(' ');

    // AI analysis
    let sentimentSummary = '';
    let overallSentiment = 'mixed';

    if (reviews) {
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'Analyze the movie reviews and provide a summary of audience sentiment and classify overall sentiment as positive, mixed, or negative.' },
          { role: 'user', content: reviews },
        ],
      });

      sentimentSummary = completion.choices[0].message.content || '';

      // Simple classification
      if (sentimentSummary.toLowerCase().includes('positive')) overallSentiment = 'positive';
      else if (sentimentSummary.toLowerCase().includes('negative')) overallSentiment = 'negative';
    }

    const result = {
      title: details.title,
      poster: `https://image.tmdb.org/t/p/w500${details.poster_path}`,
      cast: credits.cast.slice(0, 10).map((c: any) => c.name),
      releaseYear: details.release_date ? new Date(details.release_date).getFullYear() : '',
      rating: details.vote_average,
      plot: details.overview,
      sentimentSummary,
      overallSentiment,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}