'use client';

import { useState } from 'react';
import Image from 'next/image';

interface MovieData {
  title: string;
  poster: string;
  cast: string[];
  releaseYear: string;
  rating: number;
  plot: string;
  sentimentSummary: string;
  overallSentiment: string;
}

export default function Home() {
  const [imdbId, setImdbId] = useState('');
  const [movieData, setMovieData] = useState<MovieData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imdbId.trim()) return;

    setLoading(true);
    setError('');
    setMovieData(null);

    try {
      const response = await fetch(`/api/movie/${imdbId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch movie data');
      }
      const data = await response.json();
      setMovieData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="mx-auto max-w-4xl">
        <header className="text-center py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Movie Insight Builder</h1>
          <p className="text-lg text-gray-600">Enter an IMDb movie ID to get insights powered by AI</p>
        </header>

        <form onSubmit={handleSubmit} className="mb-8 flex gap-4 justify-center">
          <input
            type="text"
            value={imdbId}
            onChange={(e) => setImdbId(e.target.value)}
            placeholder="e.g., tt0133093"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent flex-1 max-w-md"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Loading...' : 'Get Insights'}
          </button>
        </form>

        {error && (
          <div className="text-center text-red-600 mb-4">
            {error}
          </div>
        )}

        {movieData && (
          <div className="bg-white rounded-lg shadow-lg p-6 animate-fade-in">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Image
                  src={movieData.poster}
                  alt={movieData.title}
                  width={300}
                  height={450}
                  className="rounded-lg shadow-md"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">{movieData.title}</h2>
                <p className="text-gray-600 mb-4">{movieData.releaseYear} • Rating: {movieData.rating}/10</p>
                <p className="mb-4">{movieData.plot}</p>
                <h3 className="text-xl font-semibold mb-2">Cast</h3>
                <ul className="list-disc list-inside mb-4">
                  {movieData.cast.map((actor, index) => (
                    <li key={index}>{actor}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-2">AI Sentiment Analysis</h3>
              <p className="mb-2">
                <span className="font-medium">Overall Sentiment:</span>{' '}
                <span className={`px-2 py-1 rounded ${
                  movieData.overallSentiment === 'positive' ? 'bg-green-100 text-green-800' :
                  movieData.overallSentiment === 'negative' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {movieData.overallSentiment}
                </span>
              </p>
              <p>{movieData.sentimentSummary}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
