
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://ascentlabs-shrinkr.onrender.com/api/urls";
const BACKEND_URL = "https://ascentlabs-shrinkr.onrender.com";

function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [urls, setUrls] = useState([]);
  const [fetching, setFetching] = useState(true);

  // Fetch all URLs
  const fetchUrls = async () => {
    setFetching(true);

    try {
      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to fetch URLs"
        );
      }

      setUrls(result.data);
      setError("");
    } catch (err) {
      setError(
        err.message || "Unable to load dashboard"
      );
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  // Create short URL
  const handleShorten = async (e) => {
    e.preventDefault();

    if (!originalUrl.trim()) {
      setError("Please enter a URL first.");
      return;
    }

    setLoading(true);
    setError("");
    setShortUrl("");
    setCopied("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          originalUrl: originalUrl.trim(),
          customCode: customCode.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Something went wrong"
        );
      }

      // Build HTTPS short URL
      const newShortUrl =
        `${BACKEND_URL}/${result.data.shortCode}`;

      setShortUrl(newShortUrl);
      setOriginalUrl("");
      setCustomCode("");

      await fetchUrls();
    } catch (err) {
      setError(
        err.message || "Unable to connect to server."
      );
    } finally {
      setLoading(false);
    }
  };

  // Copy URL
  const copyUrl = async (url, code) => {
    try {
      await navigator.clipboard.writeText(url);

      setCopied(code);

      setTimeout(() => {
        setCopied((current) =>
          current === code ? "" : current
        );
      }, 2000);
    } catch {
      setError(
        "Unable to copy link. Please copy it manually."
      );
    }
  };

  // Calculate total clicks
  const totalClicks = urls.reduce(
    (total, url) => total + (url.clicks || 0),
    0
  );

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">S</span>
          SHRINKR
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#about">About</a>
        </div>

        <button
          className="nav-button"
          onClick={() =>
            document.getElementById("url-input")?.focus()
          }
        >
          Get Started ↗
        </button>
      </nav>

      {/* HERO SECTION */}
      <main className="hero" id="home">
        <div className="hero-content">
          <div className="tag">
            ✦ SIMPLE. FAST. SMART.
          </div>

          <h1>
            Shorten links.
            <br />
            <span>Expand possibilities.</span>
          </h1>

          <p className="hero-description">
            Long URLs are a thing of the past.
            Create clean, powerful and shareable links
            with SHRINKR.
          </p>

          {/* URL FORM */}
          <form
            className="url-box"
            onSubmit={handleShorten}
          >
            <span className="link-icon">↗</span>

            <input
              id="url-input"
              type="url"
              placeholder="Paste your long URL here..."
              value={originalUrl}
              onChange={(e) =>
                setOriginalUrl(e.target.value)
              }
              disabled={loading}
              required
            />

            <button type="submit" disabled={loading}>
              {loading
                ? "Creating..."
                : "Shorten URL ↗"}
            </button>
          </form>

          {/* CUSTOM CODE */}
          <div className="custom-code-box">
            <label htmlFor="custom-code">
              Custom short code <span>(optional)</span>
            </label>

            <div className="custom-code-input">
              <span>shrinkr/</span>

              <input
                id="custom-code"
                type="text"
                placeholder="e.g. omkar"
                value={customCode}
                onChange={(e) =>
                  setCustomCode(e.target.value)
                }
                maxLength={20}
                disabled={loading}
              />
            </div>

            <p>
              3-20 characters. Letters, numbers and
              hyphens only.
            </p>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="url-error">{error}</p>
          )}

          {/* SHORT URL RESULT */}
          {shortUrl && (
            <div className="result-box">
              <span>Your shortened URL</span>

              <div className="result-link">
                <a
                  href={shortUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {shortUrl}
                </a>

                <button
                  type="button"
                  onClick={() =>
                    copyUrl(shortUrl, "new")
                  }
                >
                  {copied === "new"
                    ? "✓ Copied!"
                    : "Copy"}
                </button>
              </div>
            </div>
          )}

          <p className="helper-text">
            ✨ Free to use • Fast redirects • Track your clicks
          </p>
        </div>

        {/* PREVIEW CARD */}
        <div className="preview-card">
          <div className="preview-top">
            <span>LINK ANALYTICS</span>
            <span className="live-dot">● LIVE</span>
          </div>

          <div className="preview-heading">
            Your links, simplified.
          </div>

          <div className="stat-grid">
            <div className="stat-box">
              <span>Total Links</span>
              <h2>{urls.length}</h2>
            </div>

            <div className="stat-box">
              <span>Total Clicks</span>
              <h2>{totalClicks}</h2>
            </div>
          </div>

          <div className="chart-area">
            <div className="chart-label">
              <span>Your link activity</span>
              <span>All time</span>
            </div>

            <p className="chart-message">
              {urls.length} links created so far
            </p>
          </div>

          <div className="preview-footer">
            <span>⚡ Powered by SHRINKR</span>
            <span>● Active</span>
          </div>
        </div>
      </main>

      {/* LINK DASHBOARD */}
      <section
        className="dashboard-section"
        id="dashboard"
      >
        <div className="dashboard-heading">
          <div>
            <span className="dashboard-tag">
              YOUR WORKSPACE
            </span>

            <h2>Link Dashboard</h2>

            <p>
              Manage and track all your shortened links.
            </p>
          </div>

          <button
            className="refresh-button"
            onClick={fetchUrls}
            disabled={fetching}
          >
            ↻ Refresh
          </button>
        </div>

        {/* DASHBOARD STATS */}
        <div className="dashboard-stats">
          <div className="dashboard-stat">
            <span>Total Links</span>
            <h3>{urls.length}</h3>
          </div>

          <div className="dashboard-stat">
            <span>Total Clicks</span>
            <h3>{totalClicks}</h3>
          </div>
        </div>

        {/* ALL LINKS */}
        <div className="links-container">
          <div className="links-header">
            <h3>All Links</h3>
            <span>{urls.length} links</span>
          </div>

          {fetching ? (
            <p className="empty-state">
              Loading your links...
            </p>
          ) : urls.length === 0 ? (
            <p className="empty-state">
              No links created yet. Shorten your first
              URL above!
            </p>
          ) : (
            <div className="links-list">
              {urls.map((url) => {
                const shortLink =
                  `${BACKEND_URL}/${url.shortCode}`;

                return (
                  <div
                    className="link-item"
                    key={url._id}
                  >
                    <div className="link-details">
                      <a
                        className="short-link"
                        href={shortLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {shortLink}
                      </a>

                      <p className="original-link">
                        {url.originalUrl}
                      </p>
                    </div>

                    <div className="link-actions">
                      <span className="click-count">
                        ◉ {url.clicks} clicks
                      </span>

                      <button
                        className="copy-dashboard-button"
                        onClick={() =>
                          copyUrl(
                            shortLink,
                            url.shortCode
                          )
                        }
                      >
                        {copied === url.shortCode
                          ? "✓ Copied!"
                          : "Copy"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* FEATURES */}
      <section className="features" id="about">
        <div className="section-heading">
          <span>WHY SHRINKR?</span>
          <h2>
            Everything you need. Nothing you don't.
          </h2>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">↗</div>
            <h3>Quick Shortening</h3>
            <p>
              Turn long and complicated URLs into
              short, clean links.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">◉</div>
            <h3>Click Analytics</h3>
            <p>
              Keep track of how many times your links
              are visited.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast Redirects</h3>
            <p>
              Get people to their destination with a
              simple click.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="logo">
          <span className="logo-icon">S</span>
          SHRINKR
        </div>

        <p>Make every link count. © 2026 SHRINKR.</p>
      </footer>
    </div>
  );
}

export default App;
