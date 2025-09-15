import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../../styles/reels.css'
import ReelFeed from '../../components/ReelFeed'

const Home = () => {
  const [videos, setVideos] = useState([])

  // Fetch videos on mount
  useEffect(() => {
    axios.get("http://localhost:3000/api/food", { withCredentials: true })
      .then(response => {
        console.log("API Response:", response.data)
        setVideos(response.data.foodItems || [])   // ✅ safe fallback
      })
      .catch(err => {
        console.error("Error fetching videos:", err)
      })
  }, [])

  // Like handler
  async function likeVideo(item) {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/like",
        { foodId: item._id },
        { withCredentials: true }
      )

      // ✅ backend not ready → fallback
      if (response.data.like) {
        setVideos(prev => prev.map(v =>
          v._id === item._id ? { ...v, likeCount: (v.likeCount || 0) + 1 } : v
        ))
      } else {
        setVideos(prev => prev.map(v =>
          v._id === item._id ? { ...v, likeCount: (v.likeCount || 1) - 1 } : v
        ))
      }
    } catch (err) {
      console.warn("Like API not implemented yet, just updating frontend")
      setVideos(prev => prev.map(v =>
        v._id === item._id ? { ...v, likeCount: (v.likeCount || 0) + 1 } : v
      ))
    }
  }

  // Save handler
  async function saveVideo(item) {
    try {
      const response = await axios.post(
        "http://localhost:3000/api/food/save",
        { foodId: item._id },
        { withCredentials: true }
      )

      if (response.data.save) {
        setVideos(prev => prev.map(v =>
          v._id === item._id ? { ...v, savesCount: (v.savesCount || 0) + 1 } : v
        ))
      } else {
        setVideos(prev => prev.map(v =>
          v._id === item._id ? { ...v, savesCount: (v.savesCount || 1) - 1 } : v
        ))
      }
    } catch (err) {
      console.warn("Save API not implemented yet, just updating frontend")
      setVideos(prev => prev.map(v =>
        v._id === item._id ? { ...v, savesCount: (v.savesCount || 0) + 1 } : v
      ))
    }
  }

  return (
    <ReelFeed
      items={videos}
      onLike={likeVideo}
      onSave={saveVideo}
      emptyMessage="No videos available."
    />
  )
}

export default Home
