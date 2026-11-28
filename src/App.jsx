import { useState, useEffect } from 'react';
import PostItNote from './components/PostItNote';
import localQuotes from './data/quotes.json';
import './App.css';
const STICKER_COLORS = ['#fef08a', '#fbcfe8', '#bbf7d0', '#bae6fd', '#fed7aa'];

function App() {
  const [quoteData, setQuoteData] = useState({ text: '', author: '' });
  const [noteColor, setNoteColor] = useState(STICKER_COLORS[0]);
  const [isLoading, setIsLoading] = useState(true);

  const getRandomColor = () => {
    const randomIndex = Math.floor(Math.random() * STICKER_COLORS.length);
    return STICKER_COLORS[randomIndex];
  };

  const fetchRandomQuote = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/quotes/random');
      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      setQuoteData({ text: data.quote, author: data.author });
    } catch {
      const randomIndex = Math.floor(Math.random() * localQuotes.length);
      const fallback = localQuotes[randomIndex];
      setQuoteData({ text: fallback.text, author: fallback.author });
    } finally {
      setNoteColor(getRandomColor());
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomQuote();
  }, []);

  return (
    <main className="app-container">
      <h1 className="app-title">Daily Motivation Sticker</h1>
      <PostItNote
        quote={quoteData.text}
        author={quoteData.author}
        color={noteColor}
        isLoading={isLoading}
      />
      <button
        className="new-quote-btn"
        onClick={fetchRandomQuote}
        disabled={isLoading}
      >
        {isLoading ? 'Loading...' : 'New Sticker'}
      </button>
    </main>
  );
}

export default App;