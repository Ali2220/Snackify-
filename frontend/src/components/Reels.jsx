import React, { useEffect, useState } from "react";
import "../styles/reels.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Reels = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await axios.get("/api/food", { withCredentials: true });

        if (cancelled) return;
        const items = res.data.foodItems || [];
        // yhn pr data humne normalized kra hai, ab hum html me is data ko render krenge.
        const normalized = items.map((it) => ({
          id: it._id || it.id,
          src: it.video || it.videoUrl || it.src || "",
          desc: it.description || it.name || "",
          foodPartner: it.foodPartner,
          // try several common shapes for counts
          likeCount: Array.isArray(it.likeCount)
            ? it.likes.length
            : it.likeCount ?? it.likes ?? 0,
          saveCount: Array.isArray(it.saves)
            ? it.saves.length
            : it.saveCount ?? it.saves ?? 0,
          commentCount: Array.isArray(it.comments)
            ? it.comments.length
            : it.commentCount ?? it.comments ?? 0,
        }));
        setVideos(normalized);
      } catch (err) {
        if (!cancelled)
          setError(
            err?.response?.data?.message || err.message || "Failed to load"
          );
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);
  async function likeVideo(item) {
    try {
      // our normalized items use `id` as the identifier
      const foodId = item.id || item._id || item.foodId;
      const response = await axios.post(
        "/api/food/like",
        { foodId },
        { withCredentials: true }
      );

      if (response.data && response.data.like) {
        // liked
        setVideos((prev) =>
          prev.map((v) =>
            v.id === item.id ? { ...v, likeCount: (v.likeCount || 0) + 1 } : v
          )
        );
      } else {
        // unliked
        setVideos((prev) =>
          prev.map((v) =>
            v.id === item.id
              ? { ...v, likeCount: Math.max(0, (v.likeCount || 1) - 1) }
              : v
          )
        );
      }
    } catch (err) {
      // show a console error; backend may return 401 if unauthenticated or 500 for server errors
      console.error("like failed", err);
    }
  }

  async function saveVideo(item) {
    try {
      const foodId = item.id || item._id || item.foodId;
      const response = await axios.post(
        "/api/food/save",
        { foodId },
        { withCredentials: true }
      );

      // controller returns `save` when saved (201) and no `save` when unsaved (200 with message)
      if (response?.data?.save) {
        setVideos((prev) =>
          prev.map((v) =>
            v.id === item.id ? { ...v, saveCount: (v.saveCount || 0) + 1 } : v
          )
        );
      } else {
        setVideos((prev) =>
          prev.map((v) =>
            v.id === item.id
              ? { ...v, saveCount: Math.max(0, (v.saveCount || 1) - 1) }
              : v
          )
        );
      }
    } catch (err) {
      console.error("Save failed", err);
      // optional: show a toast or set an error state. If error is 401, user needs to login.
    }
  }

  if (loading)
    return <div style={{ color: "#fff", padding: 16 }}>Loading...</div>;
  if (error)
    return <div style={{ color: "salmon", padding: 16 }}>Error: {error}</div>;

  return (
    <div className="reels-container">
      {videos.length === 0 && (
        <div style={{ color: "#fff", padding: 16 }}>No videos</div>
      )}
      {videos.map((v) => (
        <div className="reel-item" key={v.id}>
          <video
            className="reel-video"
            src={v.src}
            muted
            loop
            playsInline
            autoPlay
          />

          {/* right-side action column */}
          <div className="reel-actions">
            <div className="action">
              <button className="icon-btn" onClick={() => likeVideo(v)}>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 21s-6-4.35-9-7.07A5.5 5.5 0 012 9.5C2 6.46 4.46 4 7.5 4c1.74 0 3.19.88 4.5 2.09C13.31 4.88 14.76 4 16.5 4 19.54 4 22 6.46 22 9.5a5.5 5.5 0 01-1 3.43C18 16.65 12 21 12 21z"
                    stroke="#e7e7e7"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>
              <div className="action-label">likes</div>
              <div className="action-count">{v.likeCount ?? 0}</div>
            </div>

            <div className="action">
              <button className="icon-btn" onClick={() => saveVideo(v)}>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 2h10a2 2 0 012 2v16l-7-3-7 3V4a2 2 0 012-2z"
                    stroke="#e7e7e7"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>
              <div className="action-label">Save</div>
              <div className="action-count">{v.saveCount ?? 0}</div>
            </div>

            <div className="action">
              <button className="icon-btn">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                  stroke="#e7e7e7"
                  strokeWidth="1.2"
                />

              </svg>
              </button>
              <div className="action-label">Comment</div>
              <div className="action-count">{v.commentCount ?? 0}</div>
            </div>
          </div>

          <div className="reel-bottom reel-bottom--left">
            <div className="reel-bottom-inner">
              <p className="reel-desc">{v.desc}</p>
              <a className="visit-btn" href={"/foodpartner/" + v.foodPartner}>
                visit Profile
              </a>
            </div>
          </div>

          <div className="reel-gradient" />
          {/* bottom navigation */}
          <div className="reel-nav">
            <Link to={"/"} className="nav-item active">
              home
            </Link>
            <Link to="/saved" className="nav-item active">
              saved
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Reels;
