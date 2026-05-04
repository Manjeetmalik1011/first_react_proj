
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './Pages/Home';
import About from './Pages/About';
import Register from './Pages/Register';
import Layout from './layout/Layout';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Login from './Pages/Login';
import ChatAgent from './Pages/ChatAgent';


function App() {

  return (
    <BrowserRouter>
      <Routes>
        {/* Layout wrapper */}
        <Route path="/" element={<Layout />}>
          <Route element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
          <Route index element={<ChatAgent />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
