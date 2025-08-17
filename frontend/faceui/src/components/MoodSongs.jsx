// MoodSongs.jsx
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiMusic,
  FiPlayCircle,
  FiPauseCircle,
  FiVolume2,
  FiVolumeX,
  FiSkipBack,
  FiSkipForward,
} from "react-icons/fi";

const MoodSongs = ({ Songs }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef(null);

  // Handle Play / Pause
  const handlePlayPause = (song) => {
    if (currentSong?.audio === song.audio && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setCurrentSong(song);
      setTimeout(() => {
        audioRef.current.play();
        setIsPlaying(true);
      }, 200);
    }
  };

  // Update progress bar
  useEffect(() => {
    if (!audioRef.current) return;
    const updateProgress = () => {
      setProgress(
        (audioRef.current.currentTime / audioRef.current.duration) * 100 || 0
      );
    };
    audioRef.current.addEventListener("timeupdate", updateProgress);
    return () =>
      audioRef.current?.removeEventListener("timeupdate", updateProgress);
  }, [currentSong]);

  // Handle seek
  const handleSeek = (e) => {
    const newTime = (e.target.value / 100) * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setProgress(e.target.value);
  };

  // Handle volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  return (
    <div className="w-full flex flex-col items-center py-10 px-4 text-white relative">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-extrabold tracking-wide drop-shadow-lg mb-8 flex items-center gap-3"
      >
        <FiMusic className="text-pink-400" /> Recommended Songs
      </motion.h2>

      {/* Song List */}
      <div className="w-full max-w-3xl flex flex-col gap-6">
        {Songs.map((song, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between bg-gradient-to-r from-[#1e293b] to-[#0f172a] backdrop-blur-lg rounded-2xl shadow-lg p-5 hover:scale-[1.02] hover:shadow-xl transition"
          >
            {/* Song Info */}
            <div>
              <h3 className="text-xl font-semibold mb-1">
                Song according to your mood 🎶
              </h3>
              <p className="text-sm text-gray-400">
                {song.title || "Unknown Song"}
              </p>
            </div>

            {/* Play Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.1 }}
              onClick={() => handlePlayPause(song)}
              className="text-4xl text-pink-400 hover:text-pink-500 transition"
            >
              {currentSong?.audio === song.audio && isPlaying ? (
                <FiPauseCircle />
              ) : (
                <FiPlayCircle />
              )}
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Global Music Player */}
      {currentSong && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-5 w-[90%] md:w-[70%] lg:w-[50%] bg-gradient-to-r from-[#0f172a] to-[#1e293b] backdrop-blur-xl rounded-3xl shadow-2xl p-5 flex flex-col gap-4"
        >
          {/* Hidden Audio */}
          <audio
            ref={audioRef}
            src={currentSong.audio}
            autoPlay
            onEnded={() => setIsPlaying(false)}
          />

          {/* Song Info */}
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">{currentSong.title}</h3>
            <div className="flex items-center gap-4">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                onClick={() => {
                  if (isPlaying) {
                    audioRef.current.pause();
                  } else {
                    audioRef.current.play();
                  }
                  setIsPlaying(!isPlaying);
                }}
                className="text-3xl text-pink-400"
              >
                {isPlaying ? <FiPauseCircle /> : <FiPlayCircle />}
              </motion.button>
            </div>
          </div>

          {/* Progress Bar */}
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="w-full accent-pink-400 cursor-pointer"
          />

          {/* Controls Row */}
          <div className="flex justify-between items-center text-gray-300 text-sm">
            <div className="flex gap-3 items-center">
              <FiSkipBack className="text-xl cursor-pointer hover:text-pink-400 transition" />
              <FiSkipForward className="text-xl cursor-pointer hover:text-pink-400 transition" />
            </div>
            {/* Volume */}
            <div className="flex items-center gap-2">
              {volume > 0 ? (
                <FiVolume2
                  className="cursor-pointer"
                  onClick={() => setVolume(0)}
                />
              ) : (
                <FiVolumeX
                  className="cursor-pointer"
                  onClick={() => setVolume(0.7)}
                />
              )}
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="accent-pink-400 cursor-pointer w-24"
              />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default MoodSongs;
