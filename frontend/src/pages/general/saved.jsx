import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
import { FaHome, FaBookmark } from "react-icons/fa";
import "../../styles/saved.css";

const Saved = () => {
  const [videos, setVideos] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const videoRefs = useRef([]);

  /* ---------- FETCH SAVED ---------- */
  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/food/saved",
          { withCredentials: true }
        );

        setVideos(res.data.savedFoods || []);
      } catch (err) {
        console.error("Failed to load saved videos", err);
      }
    };

    fetchSaved();
  }, []);

  /* ---------- AUTOPLAY FULLSCREEN ---------- */
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;

      if (i === activeIndex) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [activeIndex]);

  /* ---------- GRID VIEW ---------- */
  if (activeIndex === null) {
    return (
      <div className="saved-page">
        <h2 className="saved-title">Saved</h2>

        {videos.length === 0 ? (
          <p className="saved-empty">No saved videos yet</p>
        ) : (
          <div className="saved-grid">
            {videos.map((video, index) => (
              <div
                key={video._id}
                className="saved-thumb"
                onClick={() => setActiveIndex(index)}
              >
                <video src={video.video} muted playsInline />
                <div className="saved-overlay">▶</div>
              </div>
            ))}
          </div>
        )}

        {/* ---------- BOTTOM NAV ---------- */}
        <div className="bottom-nav">
          <NavLink to="/" className="nav-item">
            <FaHome />
          </NavLink>

          <NavLink to="/saved" className="nav-item active">
            <FaBookmark />
          </NavLink>
        </div>
      </div>
    );
  }

  /* ---------- FULLSCREEN VIEW ---------- */
  return (
    <div className="saved-reel">
      <button
        className="saved-back"
        onClick={() => setActiveIndex(null)}
      >
        ← Back
      </button>

      <video
        ref={(el) => (videoRefs.current[activeIndex] = el)}
        src={videos[activeIndex].video}
        className="saved-reel-video"
        controls
        playsInline
      />
    </div>
  );
};

export default Saved;
