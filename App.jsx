import React, { useState, useEffect } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Search,
  Heart,
  Plus,
  Disc,
  Music,
  Mic2,
  BarChart2,
} from "lucide-react";

const initialSongs = [
  { id: 1, title: "Love On Top", artist: "Beyoncé", album: "4", duration: 267 },
  {
    id: 2,
    title: "Halo",
    artist: "Beyoncé",
    album: "I Am... Sasha Fierce",
    duration: 224,
  },
  {
    id: 3,
    title: "thank u, next",
    artist: "Ariana Grande",
    album: "thank u, next",
    duration: 207,
  },
];

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

function App() {
  const [songs] = useState(initialSongs);
  const [currentSong, setCurrentSong] = useState(initialSongs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [playlists, setPlaylists] = useState([
    "Pop Diva",
    "Mood Triste",
    "Faxina",
  ]);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= currentSong.duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentSong]);

  const handleSongSelect = (song) => {
    setCurrentSong(song);
    setProgress(0);
    setIsPlaying(true);
  };

  const toggleFavorite = (id) => {
    if (favorites.includes(id))
      setFavorites(favorites.filter((favId) => favId !== id));
    else setFavorites([...favorites, id]);
  };

  const createPlaylist = () => {
    const name = prompt("Nome da Playlist:");
    if (name) setPlaylists([...playlists, name]);
  };

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <style>{`
        :root {
          --bg-deep: #0f0518;
          --glass-bg: rgba(255, 255, 255, 0.05);
          --glass-border: rgba(255, 255, 255, 0.1);
          --accent: #d056fc;
          --accent-glow: #bd00ff;
          --text-main: #ffffff;
          --text-muted: #aaa5b5;
        }

        body {
          margin: 0;
          padding: 0;
          font-family: 'Montserrat', sans-serif;
          background-color: var(--bg-deep);
          color: var(--text-main);
          overflow: hidden;
        }

        .purple-universe {
          width: 100vw;
          height: 100vh;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          background: radial-gradient(circle at top left, #240b36, #0f0518);
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.6;
          z-index: 0;
        }

        .orb-1 { width: 400px; height: 400px; background: #7b2cbf; top: -100px; left: -100px; }
        .orb-2 { width: 500px; height: 500px; background: #3c096c; bottom: -150px; right: -100px; }

        .glass-dashboard {
          position: relative;
          z-index: 1;
          width: 95vw;
          height: 90vh;
          background: rgba(20, 10, 30, 0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          border-radius: 24px;
          display: grid;
          grid-template-columns: 220px 1fr 320px;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
          overflow: hidden;
        }

        .glass-sidebar { padding: 30px 20px; border-right: 1px solid var(--glass-border); display: flex; flex-direction: column; }
        .brand { margin-bottom: 40px; display: flex; align-items: center; gap: 10px; }
        .logo-circle { width: 40px; height: 40px; background: linear-gradient(135deg, var(--accent), #7b2cbf); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 15px var(--accent-glow); }
        .nav-menu { display: flex; flex-direction: column; gap: 15px; }
        .nav-btn { background: none; border: none; display: flex; align-items: center; gap: 12px; color: var(--text-muted); font-size: 14px; font-weight: 600; padding: 12px; border-radius: 12px; cursor: pointer; transition: all 0.3s; }
        .nav-btn:hover, .nav-btn.active { background: rgba(208, 86, 252, 0.15); color: var(--text-main); }
        .mini-playlists { margin-top: auto; }
        .playlist-head { display: flex; justify-content: space-between; font-size: 11px; color: var(--text-muted); letter-spacing: 1.5px; margin-bottom: 15px; }
        .mini-playlists ul { list-style: none; padding: 0; }
        .mini-playlists li { font-size: 13px; color: var(--text-muted); padding: 8px 0; cursor: pointer; }
        .mini-playlists li:hover { color: #fff; }
        .icon-btn { background: none; border: none; color: #fff; cursor: pointer; }

        .glass-main { padding: 40px; overflow-y: auto; }
        .glass-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; }
        .header-text h1 { font-size: 28px; font-weight: 800; margin: 0; }
        .header-text p { color: var(--text-muted); font-size: 14px; margin: 5px 0 0 0; }
        .search-pill { background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: 50px; padding: 10px 20px; display: flex; align-items: center; width: 250px; }
        .search-pill input { background: transparent; border: none; outline: none; color: #fff; margin-left: 10px; width: 100%; }
        .search-icon { color: var(--text-muted); }

        .cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 20px; }
        .music-card { background: var(--glass-bg); border: 1px solid var(--glass-border); padding: 15px; border-radius: 20px; position: relative; transition: transform 0.3s, background 0.3s; cursor: pointer; }
        .music-card:hover { transform: translateY(-5px); background: rgba(255,255,255,0.1); }
        .music-card.card-active { border-color: var(--accent); box-shadow: 0 0 20px rgba(208, 86, 252, 0.2); }

        .card-image-placeholder {
          position: relative;
          width: 100%;
          aspect-ratio: 1;
          border-radius: 15px;
          overflow: hidden;
          margin-bottom: 12px;
          background: linear-gradient(135deg, #2a0a40, #5a1a80);
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255,255,255,0.3);
        }

        .play-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; opacity: 0; transition: 0.3s; }
        .card-image-placeholder:hover .play-overlay { opacity: 1; }
        .card-info h3 { font-size: 16px; margin: 0 0 5px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .card-info p { font-size: 13px; color: var(--text-muted); margin: 0; }
        .card-fav { position: absolute; bottom: 15px; right: 15px; background: rgba(0,0,0,0.3); border: none; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.2s; }
        .card-fav:hover { background: rgba(0,0,0,0.6); }

        .glass-player-panel { background: rgba(0,0,0,0.2); border-left: 1px solid var(--glass-border); padding: 40px 30px; display: flex; flex-direction: column; align-items: center; text-align: center; }
        .player-top-info { font-size: 12px; letter-spacing: 2px; color: var(--text-muted); margin-bottom: 30px; }

        .now-playing-placeholder {
          position: relative;
          width: 220px;
          height: 220px;
          margin-bottom: 30px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--accent), #4a0a70);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 30px rgba(208, 86, 252, 0.3);
        }

        .spinning-disc {
           animation: spin 8s linear infinite;
           animation-play-state: paused;
        }
        .spinning-disc.spinning {
           animation-play-state: running;
        }
        @keyframes spin { 100% { transform: rotate(360deg); } }

        .player-track-info h2 { font-size: 20px; margin: 0 0 5px 0; }
        .player-track-info p { font-size: 14px; color: var(--text-muted); margin: 0; }
        .player-controls-wrapper { width: 100%; margin-top: auto; }
        .progress-wrap { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; }
        .time-text { font-size: 11px; color: var(--text-muted); width: 35px; }
        .custom-progress-bar { flex: 1; height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; position: relative; overflow: hidden; }
        .fill { height: 100%; background: var(--accent); transition: width 0.3s; }
        .main-controls { display: flex; justify-content: center; align-items: center; gap: 20px; }
        .ctrl-btn { color: var(--text-muted); cursor: pointer; transition: 0.2s; }
        .ctrl-btn:hover { color: #fff; }
        .play-btn-large { width: 60px; height: 60px; background: var(--accent); border: none; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 0 20px rgba(208, 86, 252, 0.4); transition: transform 0.2s; }
        .play-btn-large:hover { transform: scale(1.05); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 3px; }
      `}</style>

      <div className="purple-universe">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>

        <div className="glass-dashboard">
          <aside className="glass-sidebar">
            <div className="brand">
              <div className="logo-circle">
                <Disc size={24} color="#fff" />
              </div>
            </div>
            <nav className="nav-menu">
              <button className="nav-btn active">
                <Music size={20} /> <span>Músicas</span>
              </button>
              <button className="nav-btn">
                <Mic2 size={20} /> <span>Artistas</span>
              </button>
              <button className="nav-btn">
                <BarChart2 size={20} /> <span>Top Charts</span>
              </button>
            </nav>

            <div className="mini-playlists">
              <div className="playlist-head">
                <span>MY PLAYLISTS</span>
                <button className="icon-btn" onClick={createPlaylist}>
                  <Plus size={16} />
                </button>
              </div>
              <ul>
                {playlists.map((pl, i) => (
                  <li key={i}>{pl}</li>
                ))}
              </ul>
            </div>
          </aside>

          <main className="glass-main">
            <header className="glass-header">
              <div className="header-text">
                <h1>Good Vibes Only</h1>
                <p>Pop Hits Selection</p>
              </div>
              <div className="search-pill">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search track..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </header>

            <div className="cards-grid">
              {filteredSongs.map((song) => (
                <div
                  key={song.id}
                  className={`music-card ${
                    currentSong.id === song.id ? "card-active" : ""
                  }`}
                  onClick={() => handleSongSelect(song)}
                >
                  <div className="card-image-placeholder">
                    <Music size={64} strokeWidth={1} />
                    <div className="play-overlay">
                      <Play fill="white" size={24} />
                    </div>
                  </div>
                  <div className="card-info">
                    <h3>{song.title}</h3>
                    <p>{song.artist}</p>
                  </div>
                  <button
                    className="card-fav"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(song.id);
                    }}
                  >
                    <Heart
                      size={18}
                      fill={favorites.includes(song.id) ? "#d056fc" : "none"}
                      color={favorites.includes(song.id) ? "#d056fc" : "#fff"}
                    />
                  </button>
                </div>
              ))}
            </div>
          </main>

          <aside className="glass-player-panel">
            <div className="player-top-info">NOW PLAYING</div>

            <div className="now-playing-placeholder">
              <Disc
                size={120}
                color="#fff"
                strokeWidth={1}
                className={`spinning-disc ${isPlaying ? "spinning" : ""}`}
              />
            </div>

            <div className="player-track-info">
              <h2>{currentSong.title}</h2>
              <p>{currentSong.artist}</p>
            </div>

            <div className="player-controls-wrapper">
              <div className="progress-wrap">
                <span className="time-text">{formatTime(progress)}</span>
                <div className="custom-progress-bar">
                  <div
                    className="fill"
                    style={{
                      width: `${(progress / currentSong.duration) * 100}%`,
                    }}
                  ></div>
                </div>
                <span className="time-text">
                  {formatTime(currentSong.duration)}
                </span>
              </div>

              <div className="main-controls">
                <SkipBack size={24} className="ctrl-btn" />
                <button
                  className="play-btn-large"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? (
                    <Pause size={28} fill="#fff" />
                  ) : (
                    <Play size={28} fill="#fff" style={{ marginLeft: "4px" }} />
                  )}
                </button>
                <SkipForward size={24} className="ctrl-btn" />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

export default App;