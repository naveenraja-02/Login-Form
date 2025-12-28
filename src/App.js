import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Loginregister from './Components/LoginRegistration/Loginregister';
import Signup from './Components/LoginRegistration/signup';
import Forgetpassword from './Components/LoginRegistration/Forgetpassword';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Loginregister />} />
        <Route path="/signup" element={<Signup />} />
        <Route path='/forget' element={<Forgetpassword />} />
      </Routes>
    </Router>
  );
}

export default App;