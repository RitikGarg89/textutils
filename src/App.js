import './App.css';
import React, { useState } from 'react'
import Navbar from './Components/NavBar';
import Alert from './Components/Alert';
import TextForm from './Components/TextForm';

function App() {
  const [mode, setMode] = useState('light');
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {

    setAlert({
      msg: message,
      type: type
    });

    setTimeout(() => {
      setAlert(null);
    }, 2000);

  };

  const toggleMode = () => {

    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#1a1a1a';
    }

    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
    }

  }
  return (
    <div>
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />
      <TextForm showAlert={showAlert} />
    </div>
  )
}

export default App

