import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import AdminPanel from './pages/AdminPanel/AdminPanel';

import NotFound from './pages/NotFound/NotFound';



function App() {



  return (
    <>

        <Routes>
          <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminPanel />} />
          {/* صفحة الخطأ */}
          <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
    </>
  );
}

export default App;