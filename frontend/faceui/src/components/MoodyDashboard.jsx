// src/pages/MoodyDashboard.jsx
import React, { useState } from "react";
import FaceExpressionDetector from "../components/FaceExpressionDetector";
import MoodSongs from "../components/MoodSongs";



export default function MoodyDashboard() {
  const [songs, setSongs] = useState([]);

  return (
 <div
  className="relative min-h-screen w-full text-white flex flex-col md:flex-row items-center justify-center gap-10 p-6 bg-cover bg-center"
  style={{ backgroundImage: "url('/bgg.jpg')" }}
>
  {/* Overlay for opacity */}
  <div className="absolute inset-0 bg-black/80"></div>

  

  {/* Content */}
  <div className="relative flex-1 flex justify-center">
    <FaceExpressionDetector setSongs={setSongs} />
  </div>

  <div className="relative flex-1 flex justify-center">
    {songs.length > 0 ? (
      <MoodSongs Songs={songs} />
    ) : (
      <div className="text-center text-gray-300 max-w-md bg-black/40 p-6 rounded-xl">
        <h2 className="text-2xl font-semibold mb-3">No songs yet 🎶</h2>
        <p>Detect your mood using the camera and we’ll recommend songs for you!</p>
      </div>
    )}
  </div>
</div>


    
  );
}
