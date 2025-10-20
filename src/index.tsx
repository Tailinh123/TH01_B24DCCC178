import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import News from './TH_02/components/News/News';
import WeatherApp from './TH_02/components/Weather/Weather';
import Placeholder1 from './TH_02/news/Placeholder1';
import Placeholder2 from './TH_02/news/Placeholder2';
import StudentList from './TH_02/components/Students/StudentList';
import StudentDetail from './TH_02/components/Students/StudentDetail';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <div style={{padding:12, fontFamily:'Arial'}}>
        <nav style={{display:'flex', gap:12, marginBottom:12}}>
          <Link to="/news">Bài 3 - Tin tức</Link>
          <Link to="/weather">Bài Thời tiết</Link>
          <Link to="/bai1">Bài 1</Link>
          <Link to="/bai2">Bài 2</Link>
        </nav>

        <Routes>
          <Route path="/" element={<News/>} />
          <Route path="/news" element={<News/>} />
          <Route path="/weather" element={<WeatherApp/>} />
          <Route path="/bai1" element={<Placeholder1/>} />
          <Route path="/bai2" element={<StudentList/>} />
          <Route path="/bai2/:id" element={<StudentDetail/>} />
        </Routes>
      </div>
    </BrowserRouter>
  </React.StrictMode>
);
