import { useState } from "react";

const Social = () => {
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([]);
  const maxChars = 280;

  const handleChange = (e) => {
    if (e.target.value.length <= maxChars) {
      setText(e.target.value);
    }
  };

  const handlePost = () => {
    if (text.trim() === "") return; // Inget tomt inlägg
    const newPost = {
      id: Date.now(),
      content: text,
      time: new Date().toLocaleTimeString(),
      likes: 0, // Like-räknare
    };
    setPosts([newPost, ...posts]); // Nytt inlägg först
    setText(""); // Töm input
  };

  const handleLike = (id) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  return (
    <div style={{ maxWidth: "500px", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <h2>Mini Social</h2>

      {/* Lista med inlägg över input */}
      <div style={{ maxHeight: "300px", overflowY: "auto", marginBottom: "20px", paddingRight: "5px" }}>
        {posts.map(post => (
          <div key={post.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px", borderRadius: "8px", backgroundColor: "gray" }}>
            <p style={{ margin: "0 0 5px 0" }}>{post.content}</p>
            <small style={{ color: "#555" }}>Postat: {post.time}</small>
            <div style={{ marginTop: "5px" }}>
              <button onClick={() => handleLike(post.id)} style={{ padding: "3px 8px", marginRight: "5px" }}>Like</button>
              <span>{post.likes} Likes</span>
            </div>
          </div>
        ))}
      </div>

      {/* Inputfältet */}
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Skriv något..."
        rows={4}
        style={{ width: "100%", padding: "10px", fontSize: "16px", boxSizing: "border-box" }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "5px" }}>
        <span>{text.length}/{maxChars}</span>
        <button onClick={handlePost} style={{ padding: "5px 10px" }}>Posta</button>
      </div>
    </div>
  );
};

export default Social;
