
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api";

const themes = [
  { name: "Coral & Teal", accent: "#087F78", paper: "#E5F5F1" },
  { name: "Lavender", accent: "#8064A2", paper: "#F1ECF8" },
  { name: "Sunshine", accent: "#B98227", paper: "#FBF3DF" },
  { name: "Peach & Purple", accent: "#93628E", paper: "#F8ECEB" },
];

const fonts = [
  { name: "DM Sans", value: "'DM Sans', sans-serif" },
  { name: "Playfair Display", value: "'Playfair Display', serif" },
  { name: "Lora", value: "'Lora', serif" },
  { name: "Poppins", value: "'Poppins', sans-serif" },
  { name: "Merriweather", value: "'Merriweather', serif" },
];

const navigation = [
  { id: "journal", label: "My Journal", icon: "✎" },
  { id: "stories", label: "Story Corner", icon: "✧" },
  { id: "people", label: "People in My Life", icon: "♡" },
  { id: "vault", label: "Memory Vault", icon: "▤" },
  { id: "favorites", label: "My Favorites", icon: "☆" },
  { id: "moods", label: "Mood Garden", icon: "❀" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

const moods = [
  "Happy", "Calm", "Grateful", "Excited",
  "Loved", "Sad", "Anxious", "Tired",
];

function readStorage(key, fallback = []) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function AuthScreen({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isRegister ? "register" : "login";
      const response = await axios.post(`${API}/auth/${endpoint}`, {
        name,
        email,
        password,
      });

      const token = response.data.token;
      if (!token) throw new Error("The server did not return an authentication token.");

      localStorage.setItem("lumiros-token", token);
      onLogin(response.data.user);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-art">
        <div className="auth-brand">
          <span className="brand-mark">✧</span>
          <h2>LumiRos</h2>
        </div>

        <div className="auth-quote">
          <p className="eyebrow">A LITTLE SPACE FOR YOU</p>
          <h1>Where memories shine and stories bloom.</h1>
          <p>
            Your thoughts, your people, your little moments.
            Keep them somewhere beautiful.
          </p>
        </div>

        <p className="auth-art-footer">
          Every little moment deserves a place to shine.
        </p>
      </section>

      <section className="auth-panel">
        <div className="auth-form-wrap">
          <p className="eyebrow">
            {isRegister ? "YOUR STORY STARTS HERE" : "WELCOME BACK"}
          </p>

          <h1>{isRegister ? "Create your space." : "Hello again."}</h1>

          <p className="auth-subtitle">
            {isRegister
              ? "Create an account and begin collecting your moments."
              : "Come back to your little corner of memories."}
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isRegister && (
              <label>
                Your name
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
            )}

            <label>
              Email address
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </label>

            {error && <p className="form-error">{error}</p>}

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : isRegister
                  ? "Create my account"
                  : "Sign in"}
            </button>
          </form>

          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New to LumiRos?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
            >
              {isRegister ? "Sign in" : "Create an account"}
            </button>
          </p>

          <p className="auth-privacy">
            A personal space for your thoughts and memories.
          </p>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activePage, setActivePage] = useState("journal");

  const [entries, setEntries] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedMood, setSelectedMood] = useState("Happy");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loadingEntries, setLoadingEntries] = useState(false);

  const [stories, setStories] = useState(() => readStorage("lumiros-stories"));
  const [people, setPeople] = useState(() => readStorage("lumiros-people"));
  const [vault, setVault] = useState(() => readStorage("lumiros-vault"));
  const [favorites, setFavorites] = useState(() => readStorage("lumiros-favorites"));

  const [storyTitle, setStoryTitle] = useState("");
  const [storyContent, setStoryContent] = useState("");
  const [personName, setPersonName] = useState("");
  const [personNote, setPersonNote] = useState("");
  const [personPhoto, setPersonPhoto] = useState("");

  const [accent, setAccent] = useState(
    localStorage.getItem("lumiros-accent") || themes[0].accent
  );
  const [paper, setPaper] = useState(
    localStorage.getItem("lumiros-paper") || themes[0].paper
  );
  const [background, setBackground] = useState(
    localStorage.getItem("lumiros-background") || ""
  );
  const [view, setView] = useState(
    localStorage.getItem("lumiros-view") || "list"
  );
  const [font, setFont] = useState(
    localStorage.getItem("lumiros-font") || fonts[0].value
  );
  const [flowerBloom, setFlowerBloom] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("lumiros-token");

    if (!token) {
      setCheckingAuth(false);
      return;
    }

    axios.get(`${API}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => setUser(response.data.user || response.data))
      .catch(() => {
        localStorage.removeItem("lumiros-token");
        setUser(null);
      })
      .finally(() => setCheckingAuth(false));
  }, []);

  useEffect(() => {
    if (user) fetchEntries();
  }, [user]);

  useEffect(() => {
    localStorage.setItem("lumiros-stories", JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem("lumiros-people", JSON.stringify(people));
  }, [people]);

  useEffect(() => {
    localStorage.setItem("lumiros-vault", JSON.stringify(vault));
  }, [vault]);

  useEffect(() => {
    localStorage.setItem("lumiros-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const appStyle = {
    "--accent": accent,
    "--paper": paper,
    "--sidebar": "#FFFFFF",
    "--surface": "#FFFFFF",
    "--ink": "#263B38",
    "--app-font": font,
    backgroundImage: background
      ? `linear-gradient(#e5f5f1dd, #e5f5f1dd), url(${background})`
      : "none",
    backgroundSize: "cover",
    backgroundAttachment: "fixed",
  };

  async function fetchEntries() {
    const token = localStorage.getItem("lumiros-token");
    setLoadingEntries(true);

    try {
      const response = await axios.get(`${API}/journals`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEntries(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      setStatus(error.response?.data?.message || "Could not load journal entries.");
    } finally {
      setLoadingEntries(false);
    }
  }

  async function handleJournalSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !content.trim()) {
      setStatus("Please add a title and write something first.");
      return;
    }

    const token = localStorage.getItem("lumiros-token");
    const entryData = {
      title: title.trim(),
      content: content.trim(),
      mood: selectedMood,
    };

    try {
      if (editingId) {
        await axios.put(`${API}/journals/${editingId}`, entryData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStatus("Your memory has been updated.");
      } else {
        await axios.post(`${API}/journals`, entryData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setStatus("Your memory has been saved.");
      }

      setTitle("");
      setContent("");
      setSelectedMood("Happy");
      setEditingId(null);
      await fetchEntries();
    } catch (error) {
      setStatus(error.response?.data?.message || "Could not save your entry.");
    }
  }

  function editEntry(entry) {
    setEditingId(entry._id);
    setTitle(entry.title);
    setContent(entry.content);
    setSelectedMood(entry.mood || "Happy");
    setActivePage("journal");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteEntry(id) {
    if (!window.confirm("Are you sure you want to delete this memory?")) return;

    const token = localStorage.getItem("lumiros-token");

    try {
      await axios.delete(`${API}/journals/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEntries((current) => current.filter((entry) => entry._id !== id));
      setFavorites((current) => current.filter((item) => item !== id));
      setStatus("Entry deleted.");
    } catch {
      setStatus("Could not delete this entry.");
    }
  }

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function addStory(event) {
    event.preventDefault();
    if (!storyTitle.trim() || !storyContent.trim()) return;

    setStories((current) => [
      {
        id: Date.now(),
        title: storyTitle.trim(),
        content: storyContent.trim(),
        date: new Date().toISOString(),
      },
      ...current,
    ]);

    setStoryTitle("");
    setStoryContent("");
    setStatus("Your story has been saved.");
  }

  function addPerson(event) {
    event.preventDefault();
    if (!personName.trim()) return;

    setPeople((current) => [
      {
        id: Date.now(),
        name: personName.trim(),
        note: personNote.trim(),
        photo: personPhoto,
      },
      ...current,
    ]);

    setPersonName("");
    setPersonNote("");
    setPersonPhoto("");
    setStatus("Person added to your memories.");
  }

  function handlePhotoUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatus("Please choose an image file.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setStatus("Please choose an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPersonPhoto(reader.result);
    reader.readAsDataURL(file);
  }

  function addToVault(entry) {
    setVault((current) => {
      if (current.some((item) => item._id === entry._id)) return current;
      return [...current, entry];
    });
    setStatus("Memory added to your vault.");
  }

  function removeFromVault(id) {
    setVault((current) => current.filter((item) => item._id !== id));
  }

  function removePerson(id) {
    setPeople((current) => current.filter((person) => person.id !== id));
  }

  function removeStory(id) {
    setStories((current) => current.filter((story) => story.id !== id));
  }

  function changeTheme(theme) {
    setAccent(theme.accent);
    setPaper(theme.paper);
    localStorage.setItem("lumiros-accent", theme.accent);
    localStorage.setItem("lumiros-paper", theme.paper);
  }

  function changeAccent(value) {
    setAccent(value);
    localStorage.setItem("lumiros-accent", value);
  }

  function changeFont(value) {
    setFont(value);
    localStorage.setItem("lumiros-font", value);
  }

  function handleBackgroundUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setStatus("Please choose an image file.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setStatus("Please choose a background image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setBackground(reader.result);
      localStorage.setItem("lumiros-background", reader.result);
    };
    reader.readAsDataURL(file);
  }

  function logout() {
    localStorage.removeItem("lumiros-token");
    setUser(null);
    setEntries([]);
    setActivePage("journal");
  }

  const filteredEntries = entries.filter((entry) => {
    const query = search.toLowerCase();
    return (
      entry.title?.toLowerCase().includes(query) ||
      entry.content?.toLowerCase().includes(query) ||
      entry.mood?.toLowerCase().includes(query)
    );
  });

  const favoriteEntries = entries.filter((entry) =>
    favorites.includes(entry._id)
  );

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  function renderEntry(entry) {
    return (
      <article className="entry-card" key={entry._id}>
        <div className="entry-meta">
          <span>{entry.mood || "A memory"}</span>
          <span>
            {entry.date ? new Date(entry.date).toLocaleDateString() : ""}
          </span>
        </div>
        <h3>{entry.title}</h3>
        <p className="entry-content">{entry.content}</p>
        <div className="entry-actions">
          <button
            className={`favorite-button ${favorites.includes(entry._id) ? "is-favorite" : ""}`}
            onClick={() => toggleFavorite(entry._id)}
            type="button"
          >
            {favorites.includes(entry._id) ? "★ Saved" : "☆ Favorite"}
          </button>
          <button className="text-button" onClick={() => addToVault(entry)} type="button">
            Save to vault
          </button>
          <button className="text-button" onClick={() => editEntry(entry)} type="button">
            Edit
          </button>
          <button className="text-button" onClick={() => deleteEntry(entry._id)} type="button">
            Delete
          </button>
        </div>
      </article>
    );
  }

  if (checkingAuth) {
    return <div className="loading-screen">Opening LumiRos...</div>;
  }

  if (!user) return <AuthScreen onLogin={setUser} />;

  return (
    <div className="app-shell" style={appStyle}>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">✧</span>
          <h2>LumiRos</h2>
        </div>

        <p className="nav-caption">YOUR SPACE</p>

        <nav className="nav-menu">
          {navigation.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`nav-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => {
                setActivePage(item.id);
                setStatus("");
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-quote">
          <span>✦</span>
          <p>Every little moment deserves a place to shine.</p>
        </div>

        <div className="account-panel">
          <div className="account-avatar">
            {(user.name || user.email || "L").charAt(0).toUpperCase()}
          </div>
          <div className="account-details">
            <strong>{user.name || "My Account"}</strong>
            <span>{user.email}</span>
          </div>
          <button
            className="logout-button"
            type="button"
            onClick={logout}
            title="Log out"
          >
            ↗
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <span className="topbar-label">YOUR PERSONAL JOURNAL</span>
          <span className="today-date">{today}</span>
        </header>

        <div className="page-content">
          {status && <p className="status-message" role="status">{status}</p>}

          {activePage === "journal" && (
            <>
              <section className="page-heading">
                <div>
                  <p className="eyebrow">YOUR THOUGHTS, YOUR STORY</p>
                  <h1>My Journal</h1>
                  <p className="intro">
                    A quiet place to collect the little pieces of your life.
                  </p>
                </div>
                <button
                  type="button"
                  className={`heading-flower ${flowerBloom ? "blooming" : ""}`}
                  aria-label="Make the flower bloom"
                  title="Make the flower bloom"
                  onClick={() => setFlowerBloom(true)}
                  onAnimationEnd={() => setFlowerBloom(false)}
                >
                  ✿
                </button>
              </section>

              <section className="write-section">
                <div className="section-heading">
                  <span className="section-symbol">✎</span>
                  <div>
                    <h2>{editingId ? "Edit your memory" : "A page for today"}</h2>
                    <p>What's on your mind?</p>
                  </div>
                </div>

                <form className="journal-form" onSubmit={handleJournalSubmit}>
                  <input
                    type="text"
                    placeholder="Give this memory a title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                  <textarea
                    placeholder="Start writing your thoughts here..."
                    rows="5"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                  />

                  <div className="form-bottom">
                    <select
                      className="mood-select"
                      value={selectedMood}
                      onChange={(e) => setSelectedMood(e.target.value)}
                    >
                      {moods.map((mood) => (
                        <option key={mood} value={mood}>{mood}</option>
                      ))}
                    </select>

                    <div className="form-actions">
                      {editingId && (
                        <button
                          type="button"
                          className="text-button"
                          onClick={() => {
                            setEditingId(null);
                            setTitle("");
                            setContent("");
                            setSelectedMood("Happy");
                          }}
                        >
                          Cancel
                        </button>
                      )}
                      <button className="primary-button" type="submit">
                        {editingId ? "Update memory" : "Save memory"}
                      </button>
                    </div>
                  </div>
                </form>
              </section>

              <section className="entries-section">
                <div className="entries-heading">
                  <div>
                    <h2>Your memories</h2>
                    <p>{entries.length} moments collected</p>
                  </div>
                  <input
                    className="search-input"
                    type="search"
                    placeholder="Search memories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                {loadingEntries ? (
                  <p>Loading your memories...</p>
                ) : filteredEntries.length > 0 ? (
                  <div className={`entries-list ${view === "grid" ? "grid-view" : ""}`}>
                    {filteredEntries.map(renderEntry)}
                  </div>
                ) : (
                  <div className="empty-state">
                    <span>✧</span>
                    <h3>Your pages are waiting.</h3>
                    <p>
                      Start with a thought, a feeling, or a little moment from today.
                    </p>
                  </div>
                )}
              </section>
            </>
          )}

          {activePage === "stories" && (
            <section className="content-section">
              <div className="page-heading">
                <div>
                  <p className="eyebrow">LITTLE CHAPTERS OF LIFE</p>
                  <h1>Story Corner</h1>
                  <p className="intro">Write the stories you never want to forget.</p>
                </div>
                <span className="heading-flower">✧</span>
              </div>

              <form className="simple-form" onSubmit={addStory}>
                <h2>Write a new story</h2>
                <input
                  placeholder="Give your story a title..."
                  value={storyTitle}
                  onChange={(e) => setStoryTitle(e.target.value)}
                  required
                />
                <textarea
                  rows="6"
                  placeholder="Once upon a time..."
                  value={storyContent}
                  onChange={(e) => setStoryContent(e.target.value)}
                  required
                />
                <button className="primary-button" type="submit">Save my story</button>
              </form>

              <div className="collection-list">
                {stories.length === 0 ? (
                  <div className="empty-state">
                    <span>✧</span>
                    <h3>Your stories will live here.</h3>
                    <p>Give your memories a beginning, middle and end.</p>
                  </div>
                ) : stories.map((story) => (
                  <article className="entry-card" key={story.id}>
                    <div className="entry-meta">
                      <span>Story</span>
                      <span>{new Date(story.date).toLocaleDateString()}</span>
                    </div>
                    <h3>{story.title}</h3>
                    <p className="entry-content">{story.content}</p>
                    <button className="remove-button" type="button" onClick={() => removeStory(story.id)}>
                      Remove story
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activePage === "people" && (
            <section className="content-section">
              <div className="page-heading">
                <div>
                  <p className="eyebrow">THE PEOPLE WHO MAKE LIFE SPECIAL</p>
                  <h1>People in My Life</h1>
                  <p className="intro">Keep a little space for the people who matter.</p>
                </div>
                <span className="heading-flower">♡</span>
              </div>

              <form className="simple-form person-form" onSubmit={addPerson}>
                <h2>Add someone special</h2>
                <input
                  placeholder="Their name..."
                  value={personName}
                  onChange={(e) => setPersonName(e.target.value)}
                  required
                />
                <textarea
                  rows="3"
                  placeholder="Write something about this person..."
                  value={personNote}
                  onChange={(e) => setPersonNote(e.target.value)}
                />
                <label className="photo-upload">
                  <span className="photo-placeholder">
                    {personPhoto ? "Photo selected ✓" : "＋ Add their photo"}
                  </span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} hidden />
                </label>
                <button className="primary-button" type="submit">Add to my memories</button>
              </form>

              <div className="collection-list people-grid">
                {people.length === 0 ? (
                  <div className="empty-state">
                    <span>♡</span>
                    <h3>Your favourite people belong here.</h3>
                    <p>Add a photo and write what makes them special.</p>
                  </div>
                ) : people.map((person) => (
                  <article className="person-card" key={person.id}>
                    {person.photo ? (
                      <img className="person-photo" src={person.photo} alt={person.name} />
                    ) : (
                      <div className="person-symbol">♡</div>
                    )}
                    <div>
                      <h3>{person.name}</h3>
                      <p>{person.note}</p>
                    </div>
                    <button className="remove-button" type="button" onClick={() => removePerson(person.id)}>
                      Remove
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activePage === "vault" && (
            <section className="content-section">
              <div className="page-heading">
                <div>
                  <p className="eyebrow">THE MOMENTS WORTH KEEPING</p>
                  <h1>Memory Vault</h1>
                  <p className="intro">A collection of memories you want close to your heart.</p>
                </div>
                <span className="heading-flower">▤</span>
              </div>

              <div className="collection-list">
                {vault.length === 0 ? (
                  <div className="empty-state">
                    <span>▤</span>
                    <h3>Your vault is waiting.</h3>
                    <p>Open My Journal and choose "Save to vault" on an entry.</p>
                  </div>
                ) : vault.map((entry) => (
                  <article className="entry-card" key={entry._id}>
                    <div className="entry-meta">
                      <span>{entry.mood}</span>
                      <span>{entry.date ? new Date(entry.date).toLocaleDateString() : ""}</span>
                    </div>
                    <h3>{entry.title}</h3>
                    <p className="entry-content">{entry.content}</p>
                    <button className="remove-button" type="button" onClick={() => removeFromVault(entry._id)}>
                      Remove from vault
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activePage === "favorites" && (
            <section className="content-section">
              <div className="page-heading">
                <div>
                  <p className="eyebrow">THE ONES CLOSEST TO YOUR HEART</p>
                  <h1>My Favorites</h1>
                  <p className="intro">Your most-loved journal moments, all in one place.</p>
                </div>
                <span className="heading-flower">☆</span>
              </div>

              <div className="entries-list">
                {favoriteEntries.length === 0 ? (
                  <div className="empty-state">
                    <span>☆</span>
                    <h3>No favourites just yet.</h3>
                    <p>Mark a journal entry as a favourite to find it here.</p>
                  </div>
                ) : favoriteEntries.map(renderEntry)}
              </div>
            </section>
          )}

          {activePage === "moods" && (
            <section className="content-section">
              <div className="page-heading">
                <div>
                  <p className="eyebrow">A LITTLE CHECK-IN WITH YOURSELF</p>
                  <h1>Mood Garden</h1>
                  <p className="intro">Notice the feelings that colour your days.</p>
                </div>
                <span className="heading-flower">❀</span>
              </div>

              <div className="mood-grid">
                {moods.map((mood) => {
                  const count = entries.filter((entry) => entry.mood === mood).length;
                  return (
                    <article className="mood-card" key={mood}>
                      <h3>{mood}</h3>
                      <p>{count} {count === 1 ? "memory" : "memories"}</p>
                    </article>
                  );
                })}
              </div>

              <div className="entries-section mood-journey">
                <h2>Your mood journey</h2>
                {entries.length === 0 ? (
                  <p>Write your first journal entry to begin your mood journey.</p>
                ) : (
                  <div className="collection-list">
                    {entries.map((entry) => (
                      <article className="entry-card" key={entry._id}>
                        <div className="entry-meta">
                          <span>{entry.mood || "No mood selected"}</span>
                          <span>{entry.date ? new Date(entry.date).toLocaleDateString() : ""}</span>
                        </div>
                        <h3>{entry.title}</h3>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {activePage === "settings" && (
            <section className="content-section">
              <div className="page-heading">
                <div>
                  <p className="eyebrow">MAKE THIS SPACE YOURS</p>
                  <h1>Settings</h1>
                  <p className="intro">Add your own colours, fonts and personal touches.</p>
                </div>
                <span className="heading-flower">⚙</span>
              </div>

              <section className="settings-section">
                <div className="setting-block">
                  <h2>Choose your colour mood</h2>
                  <p>Pick a theme for your journal workspace.</p>
                  <div className="theme-grid">
                    {themes.map((theme) => (
                      <button
                        type="button"
                        key={theme.name}
                        className={`theme-choice ${accent === theme.accent ? "chosen" : ""}`}
                        onClick={() => changeTheme(theme)}
                      >
                        <span
                          className="theme-swatch"
                          style={{
                            background: `linear-gradient(90deg, ${theme.accent} 50%, ${theme.paper} 50%)`,
                          }}
                        />
                        {theme.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="setting-block">
                  <h2>Choose your own accent colour</h2>
                  <p>Make your buttons and highlights your favourite colour.</p>
                  <label className="custom-color">
                    <input type="color" value={accent} onChange={(e) => changeAccent(e.target.value)} />
                    <span>{accent}</span>
                  </label>
                </div>

                <div className="setting-block">
                  <h2>Choose your font style</h2>
                  <p>Change the typography across your entire LumiRos space.</p>
                  <div className="font-options">
                    {fonts.map((item) => (
                      <button
                        type="button"
                        key={item.name}
                        className={`font-choice ${font === item.value ? "chosen" : ""}`}
                        onClick={() => changeFont(item.value)}
                        style={{ fontFamily: item.value }}
                      >
                        <span>{item.name}</span>
                        <small>The little moments matter.</small>
                        {font === item.value && <span className="font-selected">✓ Selected</span>}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="setting-block">
                  <h2>Your page background</h2>
                  <p>Upload a photo to give your journal a personal touch.</p>
                  <label className="upload-button">
                    Upload a background photo
                    <input type="file" accept="image/*" onChange={handleBackgroundUpload} hidden />
                  </label>
                  {background && (
                    <div className="background-preview">
                      <img src={background} alt="Your chosen background" />
                      <button
                        className="secondary-button"
                        type="button"
                        onClick={() => {
                          setBackground("");
                          localStorage.removeItem("lumiros-background");
                        }}
                      >
                        Remove background
                      </button>
                    </div>
                  )}
                </div>

                <div className="setting-block">
                  <h2>Journal layout</h2>
                  <p>Choose how your journal entries appear.</p>
                  <div className="form-actions">
                    <button
                      type="button"
                      className={view === "list" ? "primary-button" : "secondary-button"}
                      onClick={() => {
                        setView("list");
                        localStorage.setItem("lumiros-view", "list");
                      }}
                    >
                      List view
                    </button>
                    <button
                      type="button"
                      className={view === "grid" ? "primary-button" : "secondary-button"}
                      onClick={() => {
                        setView("grid");
                        localStorage.setItem("lumiros-view", "grid");
                      }}
                    >
                      Grid view
                    </button>
                  </div>
                </div>
              </section>
            </section>
          )}

          <footer className="main-footer">
            Made with care in LumiRos <span>✧</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
