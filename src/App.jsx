import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import DoorScreen from './pages/DoorScreen.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/door/:roomId" element={<DoorScreen />} />
      </Routes>
    </BrowserRouter>
  );
}