// FaceExpressionDetector.jsx
import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";
import { motion } from "framer-motion";
import { FiSmile, FiCamera, FiPlay } from "react-icons/fi";

export default function FaceExpressionDetector({ setSongs }) {
  const videoRef = useRef();
  const [loading, setLoading] = useState(true);
  const [detectedMood, setDetectedMood] = useState("");

  const loadModels = async () => {
    const MODEL_URL = "/models";
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
  };

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
        setLoading(false);
      })
      .catch((err) => console.error("Error accessing webcam: ", err));
  };

  async function detectMood() {
    const detections = await faceapi
      .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();
    let mostProableExpression = 0;
    let _expression = "";

    if (!detections || detections.length === 0) {
      setDetectedMood("No face detected 😶");
      return;
    }

    for (const expression of Object.keys(detections[0].expressions)) {
      if (detections[0].expressions[expression] > mostProableExpression) {
        mostProableExpression = detections[0].expressions[expression];
        _expression = expression;
      }
    }

    setDetectedMood(_expression);

    axios
      .get(`http://localhost:3000/songs?mood=${_expression}`)
      .then((response) => {
        setSongs(response.data.songs);
      });
  }

  useEffect(() => {
    loadModels().then(startVideo);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-white p-4 md:p-6 w-full">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-wide drop-shadow-lg text-center"
      >
        🎶 Moody Player
      </motion.h1>

      {/* Video Feed */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-[90vw] max-w-[360px] h-[220px] sm:h-[260px] md:h-[300px] rounded-2xl overflow-hidden border-4 border-pink-400 shadow-[0_0_20px_rgba(236,72,153,0.8)]"
      >
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
            <FiCamera className="text-3xl animate-pulse" />
            <span className="ml-2">Starting Camera...</span>
          </div>
        )}
        <video
          ref={videoRef}
          autoPlay
          muted
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Mood Display */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-6 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 shadow-lg text-base sm:text-lg md:text-xl font-semibold flex items-center gap-2"
      >
        <FiSmile className="text-yellow-300" />
        {detectedMood ? (
          <span className="capitalize">{detectedMood}</span>
        ) : (
          "Your mood will appear here"
        )}
      </motion.div>

      {/* Detect Button */}
      <motion.button
        
        whileTap={{ scale: 0.9 }}
        whileHover={{
          scale: 1.05,
          boxShadow: "0 0 20px rgba(236,72,153,0.7)",
        }}
        onClick={detectMood}
        className="mt-6 px-6 sm:px-8 py-2 sm:py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 font-semibold text-white flex items-center gap-2 shadow-lg hover:shadow-xl transition text-sm sm:text-base md:text-lg cursor-pointer"
      >
        <FiPlay /> Detect Mood
      </motion.button>
    </div>
  );
}
