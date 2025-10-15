import React, { useState } from "react";
import "../../styles/createfood.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateFood = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const navigate = useNavigate();

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file); // ✅ video file save
      const previewURL = URL.createObjectURL(file);
      setVideoPreview(previewURL);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!name || !description || !videoFile) {
      alert("Please fill all fields and select a video!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("video", videoFile);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/food",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log(response.data);

      // Reset form
      setName("");
      setDescription("");
      setVideoFile(null);
      setVideoPreview(null);
      document.getElementById("videoInput").value = "";
    } catch (err) {
      console.error("❌ Error creating food:", err);
      alert("Failed to create food video.");
    }

    navigate("/");
  };

  const handleCancel = () => {
    setVideoPreview(null);
    setVideoFile(null);
    const input = document.getElementById("videoInput");
    if (input) input.value = "";
  };

  return (
    <div className="create-food-page">
      <div className="create-card">
        <div className="create-header">
          <div>
            <div className="create-title">Create Food Video</div>
            <div className="create-sub">
              Add a short video and details about the food item
            </div>
          </div>
        </div>

        <form onSubmit={onSubmit}>
          <div className="form-row">
            <label className="form-label">Name</label>
            <input
              className="input"
              name="name"
              placeholder="e.g. Cheesy Burger"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label className="form-label">Description</label>
            <textarea
              className="textarea"
              name="description"
              placeholder="Short description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label className="form-label">Video</label>
            <div
              className="upload-area"
              role="button"
              tabIndex={0}
              onClick={() => document.getElementById("videoInput")?.click()}
            >
              <input
                id="videoInput"
                type="file"
                accept="video/*"
                style={{ display: "none" }}
                onChange={handleVideoChange}
              />
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="2"
                    y="3"
                    width="20"
                    height="14"
                    rx="2"
                    stroke="#9FE6C6"
                    strokeWidth="1.2"
                    fill="rgba(159,230,198,0.06)"
                  />
                  <path d="M7 9l6 3-6 3V9z" fill="#9FE6C6" />
                </svg>

                <div>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>
                    Drop or select a video
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(230,238,248,0.7)" }}>
                    MP4, MOV — up to 50MB
                  </div>
                </div>
              </div>
            </div>

            {/* ✅ Video Preview */}
            {videoPreview && (
              <div style={{ marginTop: "1rem" }}>
                <video
                  src={videoPreview}
                  controls
                  width="100%"
                  height="240px"
                  style={{
                    borderRadius: "8px",
                    border: "1px solid rgba(159,230,198,0.3)",
                  }}
                />
              </div>
            )}
          </div>

          <div className="controls">
            <button type="button" className="btn ghost" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit" className="btn primary">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFood;
