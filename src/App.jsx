import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import About from './components/About';

function App() {
  const [mode, setMode] = useState('light'); //dark mode is inible or not
  const toggleMode = ()=>{
    if(mode === 'light') {
      setMode('dark');
    }
    else {
      setMode('light');
    }
  }
  return (
  <>

    <Navbar title="Neha" aboutText="Amol" mode={mode} toggleMode={toggleMode}/>
    <div className="container my-3">
      <TextForm heading="Enter the text to analyze below" />
    </div>
    {<About /> }
  </>
  );
}

export default App;
