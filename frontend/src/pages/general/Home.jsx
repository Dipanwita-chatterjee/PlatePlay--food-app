import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import axios from "axios";
import {
  FaHeart,
  FaRegHeart,
  FaBookmark,
  FaRegBookmark,
  FaCommentDots,
  FaHome,
} from "react-icons/fa";
import "../../styles/home.css";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [likedFoodIds, setLikedFoodIds] = useState(new Set());
  const [savedFoodIds, setSavedFoodIds] = useState(new Set());

  const containerRef = useRef(null);
  const videoRefs = useRef([]);

  /* ---------------- FETCH VIDEOS ---------------- */
  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/food",
          { withCredentials: true }
        );

        const items = (res.data.foodItems || []).map(v => ({
          ...v,
          liked: false,
          saved: false,
          likesCount: v.likesCount ?? 0,
        }));

        setVideos(items);
      } catch (err) {
        console.error("Failed to load videos:", err);
      }
    };

    fetchVideos();
  }, []);

  /* ---------------- FETCH LIKED ---------------- */
  useEffect(() => {
    const fetchLiked = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/food/liked",
          { withCredentials: true }
        );

        setLikedFoodIds(new Set(res.data.likedFoods || []));
      } catch (err) {
        console.error("Failed to load liked foods:", err);
      }
    };

    fetchLiked();
  }, []);

  /* ---------------- FETCH SAVED ---------------- */
  useEffect(() => {
    const fetchSaved = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/api/food/saved",
          { withCredentials: true }
        );

        const ids = (res.data.savedFoods || []).map(f => f._id);
        setSavedFoodIds(new Set(ids));
      } catch (err) {
        console.error("Failed to load saved foods:", err);
      }
    };

    fetchSaved();
  }, []);

  /* ---------------- HYDRATE LIKE + SAVE FLAGS ---------------- */
  useEffect(() => {
    if (videos.length === 0) return;

    setVideos(prev =>
      prev.map(v => ({
        ...v,
        liked: likedFoodIds.has(v._id),
        saved: savedFoodIds.has(v._id),
      }))
    );
  }, [likedFoodIds, savedFoodIds]);

  /* ---------------- AUTOPLAY ---------------- */
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      if (index === currentIndex) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });
  }, [currentIndex]);

  /* ---------------- SCROLL SYNC ---------------- */
  const handleScroll = () => {
    const scrollTop = containerRef.current.scrollTop;
    const height = window.innerHeight;
    const index = Math.round(scrollTop / height);

    if (index !== currentIndex) {
      setCurrentIndex(index);
    }
  };

  /* ---------------- LIKE / UNLIKE ---------------- */
  const handleLike = async (foodId) => {
    try {
      await axios.post(
        "http://localhost:3000/api/food/like",
        { foodId },
        { withCredentials: true }
      );

      setVideos(prev =>
        prev.map(v => {
          if (v._id !== foodId) return v;

          const isNowLiked = !v.liked;

          return {
            ...v,
            liked: isNowLiked,
            likesCount: isNowLiked
              ? v.likesCount + 1
              : Math.max(0, v.likesCount - 1),
          };
        })
      );
    } catch (err) {
      console.error("Like toggle failed:", err);
    }
  };

  /* ---------------- SAVE / UNSAVE ---------------- */
  const handleSave = async (foodId) => {
    try {
      await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId },
        { withCredentials: true }
      );

      setVideos(prev =>
        prev.map(v =>
          v._id === foodId
            ? { ...v, saved: !v.saved }
            : v
        )
      );
    } catch (err) {
      console.error("Save toggle failed:", err);
    }
  };

  return (
    <>
      <div
        className="reels-container"
        ref={containerRef}
        onScroll={handleScroll}
      >
        {videos.map((video, index) => {
          const partnerId =
            typeof video.foodpartner === "string"
              ? video.foodpartner
              : video.foodpartner?._id;

          return (
            <div className="reel-item" key={video._id}>
              <video
                ref={(el) => (videoRefs.current[index] = el)}
                src={video.video}
                className="reel-video"
                muted
                playsInline
              />

              {/* ACTION ICONS */}
              <div className="reel-actions">
                <div
                  className={`reel-action-btn ${video.liked ? "liked" : ""}`}
                  onClick={() => handleLike(video._id)}
                >
                  {video.liked ? <FaHeart /> : <FaRegHeart />}
                  <span>{video.likesCount}</span>
                </div>

                <div className="reel-action-btn">
                  <FaCommentDots />
                  <span>Comment</span>
                </div>

                <div
                  className={`reel-action-btn ${video.saved ? "saved" : ""}`}
                  onClick={() => handleSave(video._id)}
                >
                  {video.saved ? <FaBookmark /> : <FaRegBookmark />}
                  <span>Save</span>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="video-overlay">
                <div className="video-info">
                  <p className="video-description">
                    {video.description}
                  </p>

                  {partnerId && (
                    <Link
                      to={`/food-partner/${partnerId}`}
                      className="visit-store-btn"
                    >
                      Visit Store
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* BOTTOM NAV */}
      <div className="bottom-nav">
        <NavLink to="/" end>
          <FaHome />
        </NavLink>

        <NavLink to="/saved">
          <FaBookmark />
        </NavLink>
      </div>
    </>
  );
};

export default Home;
