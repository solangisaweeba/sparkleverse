
import React, { useState } from "react";
import {
  Sparkles, Home, MessageCircle, Heart, Gamepad2,
  User, Moon, Send, Star, Smile, Music, Quote
} from "lucide-react";

const quotes = [
  "You are made of magic and possibilities. ✨",
  "Even the darkest night has sparkling stars. 🌟",
  "Your story is still being written. Make it beautiful. 🖤",
  "Be your own kind of extraordinary. 👑",
  "Small steps can create beautiful journeys. 🦋"
];

const moods = [
  { name: "Happy", emoji: "🥰" },
  { name: "Excited", emoji: "🤩" },
  { name: "Calm", emoji: "😌" },
  { name: "Sad", emoji: "🥺" },
  { name: "Tired", emoji: "😴" },
  { name: "Confused", emoji: "🥴" }
];

export default function App() {
  const [page, setPage] = useState("Home");
  const [mood, setMood] = useState("");
  const [quote, setQuote] = useState(quotes[0]);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Welcome to SparkleVerse! ✨ What's on your mind today?"
    }
  ]);
  const [message, setMessage] = useState("");

  function sendMessage(e) {
    e.preventDefault();
    if (!message.trim()) return;

    const userText = message.trim();

    setMessages(old => [
      ...old,
      { from: "user", text: userText },
      {
        from: "bot",
        text: "Thanks for sharing! 💖 I'm here to listen. Your feelings matter. ✨"
      }
    ]);
    setMessage("");
  }

  const navItems = [
    { name: "Home", icon: Home },
    { name: "AI Chat", icon: MessageCircle },
    { name: "My Mood", icon: Heart },
    { name: "Fun Zone", icon: Gamepad2 },
    { name: "Profile", icon: User }
  ];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon"><Sparkles /></span>
          <div>
            <h1>SPARKLEVERSE</h1>
            <small>YOUR WORLD. YOUR SPARKLE.</small>
          </div>
        </div>
        <button className="theme-button" onClick={() =>
          setQuote(quotes[Math.floor(Math.random() * quotes.length)])
        }>
          <Moon size={19} />
        </button>
      </header>

      <main className="main">
        <div className="welcome">
          <span className="eyebrow">✦ YOUR PRIVATE LITTLE UNIVERSE ✦</span>
          <h2>Welcome to your<br />
            <span>magic world.</span> ✨
          </h2>
          <p>A little sparkle can change your day. 🖤</p>
        </div>

        <nav className="mobile-nav">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={page === item.name ? "active" : ""}
                onClick={() => setPage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {page === "Home" && (
          <>
            <section className="quote-card">
              <Quote size={25} />
              <p>{quote}</p>
              <button onClick={() =>
                setQuote(quotes[Math.floor(Math.random() * quotes.length)])
              }>
                New inspiration ✨
              </button>
            </section>

            <section className="section">
              <h3><Star /> Your little universe</h3>
              <div className="feature-grid">
                <button onClick={() => setPage("AI Chat")}>
                  <MessageCircle />
                  <strong>AI Chat</strong>
                  <small>Let's talk 💬</small>
                </button>
                <button onClick={() => setPage("My Mood")}>
                  <Heart />
                  <strong>Mood Diary</strong>
                  <small>How are you? 💗</small>
                </button>
                <button onClick={() => setPage("Fun Zone")}>
                  <Gamepad2 />
                  <strong>Fun Zone</strong>
                  <small>Play & smile 🎮</small>
                </button>
                <button onClick={() => setQuote(
                  quotes[Math.floor(Math.random() * quotes.length)]
                )}>
                  <Sparkles />
                  <strong>Magic Quote</strong>
                  <small>Get inspired 🌟</small>
                </button>
              </div>
            </section>

            <section className="section">
              <h3><Smile /> Today's mood</h3>
              <div className="mood-row">
                {moods.map(m => (
                  <button
                    key={m.name}
                    className={mood === m.name ? "selected" : ""}
                    onClick={() => setMood(m.name)}
                  >
                    <span>{m.emoji}</span>
                    <small>{m.name}</small>
                  </button>
                ))}
              </div>
              {mood && <p className="success">Your mood is {mood} 💖</p>}
            </section>
          </>
        )}

        {page === "AI Chat" && (
          <section className="section">
            <h3><MessageCircle /> Sparkle Chat 💬</h3>
            <p className="muted">A friendly space to share your thoughts.</p>
            <div className="chat-box">
              {messages.map((m, i) => (
                <div key={i} className={`bubble ${m.from}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <form className="chat-form" onSubmit={sendMessage}>
              <input
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Write something..."
              />
              <button type="submit"><Send size={19} /></button>
            </form>
            <small className="muted">
              Demo chat for now. We'll connect real AI in a later step.
            </small>
          </section>
        )}

        {page === "My Mood" && (
          <section className="section">
            <h3><Heart /> Your mood diary 💗</h3>
            <p>Choose how you feel today.</p>
            <div className="mood-grid">
              {moods.map(m => (
                <button
                  key={m.name}
                  className={mood === m.name ? "selected" : ""}
                  onClick={() => setMood(m.name)}
                >
                  <span>{m.emoji}</span>
                  {m.name}
                </button>
              ))}
            </div>
            {mood && <p className="success">
              Mood selected: {mood} ✨ Be kind to yourself!
            </p>}
          </section>
        )}

        {page === "Fun Zone" && (
          <section className="section">
            <h3><Gamepad2 /> Fun Zone 🎮</h3>
            <div className="fun-card">
              <span>🎲</span>
              <h3>Random Emoji</h3>
              <p>Discover your surprise emoji!</p>
              <button onClick={() => {
                const emojis = ["🦋","🌸","👑","💎","🧸","🌈","✨","🐼"];
                alert(emojis[Math.floor(Math.random() * emojis.length)]);
              }}>Surprise me!</button>
            </div>
            <div className="fun-card">
              <span>💫</span>
              <h3>Magic Number</h3>
              <p>Discover a random lucky number.</p>
              <button onClick={() =>
                alert("Your magic number is " +
                  (Math.floor(Math.random() * 99) + 1) + " ✨")
              }>Reveal number</button>
            </div>
          </section>
        )}

        {page === "Profile" && (
          <section className="section profile">
            <div className="avatar">👑</div>
            <h2>Your Sparkle Profile</h2>
            <p className="muted">A new universe, a new adventure.</p>
            <div className="profile-info">
              <p>✨ App: SparkleVerse</p>
              <p>💗 Current mood: {mood || "Not selected"}</p>
              <p>🌟 Favourite theme: Black Luxury</p>
            </div>
          </section>
        )}
      </main>

      <footer>
        <Sparkles size={16} /> Made with magic & love ✨
      </footer>
    </div>
  );
}
