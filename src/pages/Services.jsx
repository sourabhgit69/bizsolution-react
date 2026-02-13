import { useEffect, useState } from "react";

function Services() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section className="section">
      <h2>Our Services & Insights</h2>

      {loading && (
        <div className="loading">
          <p>Loading amazing content...</p>
        </div>
      )}

      {!loading && (
        <div className="grid">
          {posts.map((post) => (
            <div key={post.id} className="card">
              <h3>{post.title.slice(0, 20)}...</h3>
              <p>{post.body.slice(0, 80)}...</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Services;
