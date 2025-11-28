import { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

function App() {
  const [allPosts, setAllPosts] = useState([]);
  const [displayedPosts, setDisplayedPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const postsPerPage = 6;

  useEffect(() => {
    setTimeout(() => {
      axios.get('https://jsonplaceholder.typicode.com/posts')
        .then(res => {
          const postsWithImages = res.data.map((post, index) => ({
            ...post,
            image: `https://picsum.photos/600/400?random=${index + 1}`
          }));
          setAllPosts(postsWithImages);
          updateDisplayedPosts(postsWithImages, 1);
          setLoading(false);
        });
    }, 5000);
  }, []);

  const updateDisplayedPosts = (posts, page) => {
    const start = (page - 1) * postsPerPage;
    const selected = posts.slice(start, start + postsPerPage);
    setDisplayedPosts(selected);
  };

  const removePost = (id) => {
    const updatedPosts = allPosts.filter(post => post.id !== id);
    setAllPosts(updatedPosts);

    const totalPages = Math.ceil(updatedPosts.length / postsPerPage);
    const newPage = currentPage > totalPages ? totalPages : currentPage;
    if (newPage < 1) {
      setCurrentPage(1);
      updateDisplayedPosts(updatedPosts, 1);
    } else {
      setCurrentPage(newPage);
      updateDisplayedPosts(updatedPosts, newPage);
    }
  };

  const goToPage = (page) => {
    setCurrentPage(page);
    updateDisplayedPosts(allPosts, page);
  };

  const totalPages = Math.ceil(allPosts.length / postsPerPage);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="container">
      <div className="grid">
        {displayedPosts.map(post => (
          <div key={post.id} className="card">
            <button 
              className="close-btn" 
              onClick={() => removePost(post.id)}
              aria-label="Remove post"
            >
              ×
            </button>

            <div className="card-content">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <small>Mon, 21 Dec 2020 14:57 GMT</small>
            </div>

            <img src={post.image} alt={post.title} className="card-image" />
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="arrow"
        >
          ←
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            onClick={() => goToPage(i + 1)}
            className={currentPage === i + 1 ? 'active' : ''}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="arrow"
        >
          →
        </button>
      </div>
    </div>
  );
}

export default App;