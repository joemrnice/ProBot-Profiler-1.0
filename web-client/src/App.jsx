import { Routes, Route } from "react-router-dom";
import ChatEditor from "./pages/ChatBot";

import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 via-pink-100 to-purple-100 text-black flex flex-col items-center justify-center p-4 sm:p-6 transition-all duration-500">
      <Routes>
        <Route path="/" element={<ChatEditor />} />
      </Routes>
    </div>
  );
}