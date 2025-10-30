import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import EventsList from './pages/EventsList';
import CreateEvent from './pages/CreateEvent';
import EventDetail from './pages/EventDetail';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<EventsList />} />
          <Route path="create" element={<CreateEvent />} />
          <Route path="events/:id" element={<EventDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);