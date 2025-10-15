import React, { useEffect, useState } from "react";
import "../../styles/profile.css";
import axios from "axios";

const Saved = () => {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function loadSaved() {
      setLoading(true);
      setError(null);
      try {
        // use relative path so dev proxy or same-origin works
        const response = await axios.get("/api/food/save", { withCredentials: true });

        // backend returns { savedFoodItems } according to controller; tolerate multiple shapes
        const items = response?.data?.savedFoodItems || response?.data?.saved || [];

        const savedFoods = (items || []).map((item) => ({
          _id: item._id || item?.food?._id || item?.food?._id,
          video: item.food ? item.food.video : item.video || item?.food?.video,
          desc: item.food ? item.food.description : item.description || item?.food?.description,
        }));

        if (mounted) setSaved(savedFoods);
      } catch (err) {
        // set user-friendly message but keep developer error in console
        console.error("Failed to load saved items:", err);
        if (mounted) setError(err.response?.data?.message || err.message || "Failed to load saved items");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadSaved();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading)
    return <div style={{ color: "#fff", padding: 16 }}>Loading saved...</div>;

  return (
    <div className="partner-profile">
      <div style={{ padding: 16 }}>
        <h2>Saved Videos</h2>
      </div>

      {error && (
        <div style={{ color: "#f88", padding: 12 }}>
          Error: {error}
        </div>
      )}

      <div className="video-grid">
        {saved.length === 0 && <div className="no-videos">No saved videos</div>}
        {saved.map((s) => (
          <div className="video-card" key={s._id || s.id}>
            {s.video ? (
              // Try to play as video first; if it errors, show the raw url and fallback image
              <VideoOrFallback src={s.video} alt={s.desc || 'saved'} />
            ) : (
              "video"
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

function VideoOrFallback({ src, alt }) {
  const [failed, setFailed] = React.useState(false);

  if (!src) return <div style={{ color: '#fff' }}>no media</div>;

  if (failed) {
    // show the raw URL and an img fallback (if it happens to be a thumbnail)
    return (
      <div>
        <div style={{ color: '#fff', fontSize: 12, marginBottom: 6 }}>{src}</div>
        <img src={src} alt={alt} className="video-thumb" />
      </div>
    );
  }

  // attempt to play video; on error show fallback
  return (
    <video
      className="video-thumb"
      src={src}
      muted
      loop
      controls
      playsInline
      onError={() => setFailed(true)}
    />
  );
}

export default Saved;
