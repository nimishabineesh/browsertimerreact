import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import TimerView from "./components/TimerView.jsx";
//import './App.css'

function App() {
  return (
    <div className="min-h-screen flex items-start justify-end bg-gray-100 p-4">
      <TimerView />
    </div>
  );
}
export default App;
