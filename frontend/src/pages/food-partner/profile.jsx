import React, { useState, useEffect } from "react";
import "../../styles/food-partner-profile.css";
import { useParams } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const { id } = useParams();
  const [foodPartner, setFoodPartner] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const stats = { totalMeals: 43, customersServed: "15k" };

  useEffect(() => {
    if (!id) return;

    const fetchFoodPartner = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/food-partner/${id}`,
          { withCredentials: true }
        );

        const partner = res.data.foodPartner || res.data;

        setFoodPartner(partner);
        setVideos(partner.foodItems || []);
      } catch (err) {
        console.error("Failed to fetch food partner:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFoodPartner();
  }, [id]);

  if (loading) {
    return <div className="fp-profile">Loading...</div>;
  }

  if (!foodPartner) {
    return <div className="fp-profile">Store not found</div>;
  }

  return (
    <div className="fp-profile">
      {/* HEADER */}
      <div className="fp-header">
      
        <img className="fp-avatar" src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hlZnxlbnwwfHwwfHx8MA%3D%3D" alt="Food Partner Avatar" />
   

        <div className="fp-info">
          <div className="fp-name-box">
            {foodPartner.fullName}
          </div>

          <div className="fp-restaurant-box">
            {foodPartner.restaurantName}
          </div>
        </div>
      </div>

      {/* ADDRESS */}
      <div className="fp-address">
        {foodPartner.restaurantAddress}
      </div>

      {/* STATS */}
      <div className="fp-stats">
        <div className="fp-card">
          <div className="fp-card-title">Total meals</div>
          <div className="fp-card-number">{stats.totalMeals}</div>
        </div>

        <div className="fp-card">
          <div className="fp-card-title">Customers served</div>
          <div className="fp-card-number">{stats.customersServed}</div>
        </div>
      </div>

      <hr className="fp-sep" />

      {/* VIDEOS */}
      <div className="fp-gallery">
        {videos.map((video) => (
          <div className="fp-video" key={video._id}>
            <video
              className="fp-video-thumb"
              src={video.video}
              muted
              controls
              preload="metadata"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Profile;
