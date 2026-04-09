import { useState } from 'react';
import './App.css';

// SVG Loader Component matching modern requirements
const Loader = () => (
  <svg className="spinner" viewBox="0 0 50 50">
    <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="4"></circle>
  </svg>
);

function DogFinder() {
  const [dog, setDog] = useState("");
  const [breed, setBreed] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const fetchDog = async () => {
    setLoading(true);
    setError("");
    setCopied(false);
    try {
      const res = await fetch("https://dog.ceo/api/breeds/image/random");
      if (!res.ok) throw new Error("Failed to fetch dog data");
      const data = await res.json();
      setDog(data.message);
      // Extract breed from URL
      const breedStr = data.message.split("/")[4].replace("-", " ");
      setBreed(breedStr);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(dog);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="card">
      <h2>🐶 Dog Finder</h2>
      {error && <p className="error">{error}</p>}
      <div className="card-content">
        {loading ? <Loader /> : 
          dog ? (
            <div className="result fadeIn">
              <img src={dog} alt="Random Dog" className="dog-image" />
              <p className="breed">Breed: <span>{breed}</span></p>
            </div>
          ) : <p className="placeholder">Click the button to find a dog.</p>
        }
      </div>
      <div className="actions">
        <button className="primary-btn" onClick={fetchDog} disabled={loading}>
          {loading ? "Fetching..." : "Get Dog"}
        </button>
        {dog && (
          <button className={copied ? "success-btn" : "secondary-btn"} onClick={copyUrl}>
            {copied ? "✨ Copied!" : "📋 Copy URL"}
          </button>
        )}
      </div>
    </div>
  );
}

function JokeGenerator() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://v2.jokeapi.dev/joke/Any");
      if (!res.ok) throw new Error("Failed to fetch joke");
      const data = await res.json();
      setJoke(data);
    } catch (err) {
      setError("Failed to fetch joke. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>🎭 Joke Generator</h2>
       {error && <p className="error">{error}</p>}
      <div className="card-content centered">
        {loading ? <Loader /> : 
          joke ? (
            <div className="joke-result fadeIn">
              {joke.type === "single" ? (
                 <p className="setup">{joke.joke}</p>
              ) : (
                 <>
                   <p className="setup">{joke.setup}</p>
                   <p className="punchline">{joke.delivery}</p>
                 </>
              )}
            </div>
          ) : <p className="placeholder">Need a laugh? Let's hear it.</p>
        }
      </div>
      <div className="actions">
        <button className="primary-btn" onClick={fetchJoke} disabled={loading}>
          {loading ? "Loading..." : (joke ? "✨ Next Joke" : "🎭 Get Joke")}
        </button>
      </div>
    </div>
  );
}

function RandomUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("https://randomuser.me/api/");
      if (!res.ok) throw new Error("Failed to fetch user");
      const data = await res.json();
      setUser(data.results[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>👤 Random User</h2>
      {error && <p className="error">{error}</p>}
      <div className="card-content">
        {loading ? <Loader /> : 
          user ? (
            <div className="user-profile fadeIn">
              <img src={user.picture.large} alt="User Profile" className="avatar" />
              <h3 style={{ margin: "0 0 0.5rem 0" }}>{user.name.first} {user.name.last}</h3>
              <p className="user-detail">📧 {user.email}</p>
              <p className="user-detail">🌍 {user.location.country}</p>
              <p className="user-detail">🎂 {user.dob.age} years old</p>
              <p className="user-detail">📞 {user.phone}</p>
            </div>
          ) : <p className="placeholder">Discover someone new today.</p>
        }
      </div>
       <div className="actions">
        <button className="primary-btn" onClick={fetchUser} disabled={loading}>
          {loading ? "Fetching..." : "🔍 Get User"}
        </button>
      </div>
    </div>
  );
}

function JsonPosts() {
  const [post, setPost] = useState(null);
  const [postId, setPostId] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPost = async (id) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      if (!res.ok) throw new Error("Failed to fetch post");
      const data = await res.json();
      setPost(data);
      setPostId(id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>📝 JSON Post</h2>
      {error && <p className="error">{error}</p>}
      <div className="card-content" style={{ padding: "0" }}>
        {loading ? <Loader /> : 
          post ? (
            <div className="post-result fadeIn">
              <span className="post-id">Post #{post.id}</span>
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </div>
          ) : <p className="placeholder">Fetch a mock post.</p>
        }
      </div>
      <div className="actions">
        <button className="primary-btn" onClick={() => fetchPost(post ? post.id + 1 : 1)} disabled={loading}>
          {loading ? "Fetching..." : (post ? "✨ Next Post" : "📥 Get Post")}
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1>Public API Playground</h1>
        <p className="subtitle">Explore real-world APIs in one interactive dashboard</p>
      </header>
      
      <main className="grid-container">
        <DogFinder />
        <JokeGenerator />
        <RandomUser />
        <JsonPosts />
      </main>
    </div>
  );
}

export default App;
