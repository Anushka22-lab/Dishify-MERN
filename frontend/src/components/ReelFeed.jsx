import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const ReelFeed = ({ items = [], onLike, onSave, emptyMessage = "No videos yet." }) => {
  const videoRefs = useRef(new Map());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (!(video instanceof HTMLVideoElement)) return;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.7) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: [0.7] }
    );

    videoRefs.current.forEach((vid) => observer.observe(vid));
    return () => observer.disconnect();
  }, [items]);

  const setVideoRef = (id) => (el) => {
    if (!el) {
      videoRefs.current.delete(id);
      return;
    }
    videoRefs.current.set(id, el);
  };

  return (
    <div className="reels-page">
      <div className="reels-feed" role="list">
        {items.length === 0 && (
          <div className="empty-state">
            <p>{emptyMessage}</p>
          </div>
        )}

        {items.map((item) => (
          <section key={item._id} className="reel" role="listitem">
            <div className="reel-wrapper">
              
              <div className="reel-video-box">
                <video
                  ref={setVideoRef(item._id)}
                  className="reel-video"
                  src={item.video}
                  muted
                  playsInline
                  loop
                  preload="metadata"
                />
              </div>

              {/* Sidebar Actions */}
              <div className="reel-sidebar">
                <div className="reel-action-group">
                  <button
                    onClick={onLike ? () => onLike(item) : undefined}
                    className="reel-action"
                    aria-label="Like"
                  >
                    👍
                  </button>
                  <div className="reel-action__count">{item.likeCount ?? 0}</div>
                </div>

                <div className="reel-action-group">
                  <button
                    onClick={onSave ? () => onSave(item) : undefined}
                    className="reel-action"
                    aria-label="Save"
                  >
                    🔖
                  </button>
                  <div className="reel-action__count">{item.savesCount ?? 0}</div>
                </div>

                <div className="reel-action-group">
                  <button className="reel-action" aria-label="Comment">
                    💬
                  </button>
                  <div className="reel-action__count">
                    {item.commentsCount ?? 0}
                  </div>
                </div>

                <div className="reel-action-group">
                  <button className="reel-action" aria-label="Share">
                    🔗
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Info */}
            <div className="reel-info">
              <div className="reel-channel">
                <img
                  src="/avatar.png"
                  alt="channel"
                  className="reel-avatar"
                />
                <span>@{item.foodPartner || "partner"}</span>
                <button className="subscribe-btn">Subscribe</button>
              </div>
              <p className="reel-description">{item.description}</p>
              {item.foodPartner && (
                <Link className="reel-btn" to={`/food-partner/${item.foodPartner}`}>
                  Visit store
                </Link>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default ReelFeed;
