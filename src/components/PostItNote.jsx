function PostItNote({ quote, author, color, isLoading }) {
  return (
    <div
      className="post-it"
      style={{ backgroundColor: color || '#fef08a' }}
    >
      <div className="post-it-pin" aria-hidden="true"></div>

      {isLoading ? (
        <p className="loading-text">Grabbing a fresh sticker...</p>
      ) : (
        <div className="post-it-content">
          <blockquote className="quote-text">"{quote}"</blockquote>
          <cite className="quote-author">— {author}</cite>
        </div>
      )}
    </div>
  );
}

export default PostItNote;