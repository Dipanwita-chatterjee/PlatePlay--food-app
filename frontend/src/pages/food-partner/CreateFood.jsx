import React, { useRef, useState } from "react";
import "../../styles/create-food.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateFood = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [duration, setDuration] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef(null);

  const navigate = useNavigate();

  function handleFile(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  }

  function handleVideoLoadedMeta(e) {
    if (!e.target?.duration) return;
    const sec = Math.floor(e.target.duration);
    const mm = Math.floor(sec / 60);
    const ss = sec % 60;
    setDuration(`${mm}:${ss.toString().padStart(2, "0")}`);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file || !name) return;

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("video", file);          // MUST match backend field name
      formData.append("name", name);
      formData.append("description", description);

      await axios.post(
        "http://localhost:3000/api/food",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Food created successfully ✅");
      navigate("/");

    } catch (err) {
      console.error("Create food failed:", err);
      alert("Failed to create food ❌");
    } finally {
      setSubmitting(false);
    }
  }

  function clearFile() {
    setFile(null);
    setPreview(null);
    setDuration(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="cf-container">
      <h2 className="cf-heading">Create Food Item</h2>

      <form className="cf-form" onSubmit={handleSubmit}>
        <div className="cf-layout">
          {/* LEFT */}
          <div>
            <div className="cf-field">
              <label className="cf-label">Video</label>

              <div className="cf-file">
                <label
                  className="cf-file-label"
                  onClick={() => fileRef.current?.click()}
                >
                  <span>Select video</span>
                </label>

                <div className="cf-file-name">
                  {file ? file.name : "No file chosen"}
                </div>

                {file && (
                  <button
                    type="button"
                    className="cf-file-label cf-file-remove"
                    onClick={clearFile}
                  >
                    Remove
                  </button>
                )}

                <input
                  ref={fileRef}
                  className="cf-file-input"
                  accept="video/*"
                  type="file"
                  onChange={handleFile}
                />
              </div>

              <div className="cf-video-preview">
                {preview ? (
                  <>
                    <video
                      src={preview}
                      onLoadedMetadata={handleVideoLoadedMeta}
                      controls
                      muted
                    />
                    {duration && (
                      <div className="cf-preview-overlay">{duration}</div>
                    )}
                  </>
                ) : (
                  <div className="cf-video-placeholder">
                    No preview — choose a video
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div className="cf-field">
              <label className="cf-label">Food name</label>
              <input
                className="cf-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Chicken Tikka"
              />
            </div>

            <div className="cf-field">
              <label className="cf-label">Description</label>
              <textarea
                className="cf-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write a short description..."
              />
            </div>

            <div className="cf-actions">
              <button
                type="submit"
                className="cf-submit"
                disabled={submitting || !file || !name}
              >
                {submitting ? "Uploading..." : "Create"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateFood;
