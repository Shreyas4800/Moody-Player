import { useState } from "react";
import React from 'react'
import MoodyDashboard from "./components/MoodyDashboard";


function App() {
  const [Songs, setSongs] = useState([]);
  return (
    <>
      <MoodyDashboard />
    </>
  )
}

export default App
