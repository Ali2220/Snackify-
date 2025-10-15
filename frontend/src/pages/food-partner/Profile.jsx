import React, { useEffect, useState } from "react";
import "../../styles/profile.css";
import axios from "axios";
import { useParams } from "react-router-dom";

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/foodpartner/${id}`, { withCredentials: true })
      .then((response) => {
        const data = response.data || {};
        setProfile(data.foodPartner);
        setVideos(data.foodPartner?.foodItems || []);
      })
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="partner-profile">
      {/* ===== HEADER ===== */}
      <header className="partner-header">
        <div className="partner-top">
          <img className="partner-avatar" src="https://avatars.githubusercontent.com/u/136538269?v=4"/>
          <div className="partner-info">
            <h1 className="partner-name">{profile?.name || "Business Name"}</h1>
            <p className="partner-tag">@{profile?.username || "partner"}</p>
          </div>
        </div>

        <div className="partner-stats">
          <div className="stat">
            <span className="stat-value">{profile?.totalMeals || 43}</span>
            <span className="stat-label">Total Meals</span>
          </div>
          <div className="stat">
            <span className="stat-value">{profile?.customerServed || "15K"}</span>
            <span className="stat-label">Customers Served</span>
          </div>
        </div>
      </header>

      {/* ===== VIDEO GRID ===== */}
      <section className="video-grid">
        {videos.length === 0 ? (
          <div className="no-videos">No videos available</div>
        ) : (
          videos.map((v) => (
            <div className="video-card" key={v._id}>
              {v.video ? (
                <div className="video-wrapper">
                  <video
                    className="video-thumb"
                    src={v.video}
                    muted
                    loop
                    playsInline
                    autoPlay
                  />
                  <div className="video-desc">
                    {v.description || "Delicious Meal"}
                  </div>
                </div>
              ) : (
                <div className="no-preview">No Preview</div>
              )}
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default Profile;
