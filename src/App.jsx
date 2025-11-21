import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CalculatorPage from './pages/CalculatorPage';

function App() {
  return (
    <Routes>
      {}
      <Route path="/" element={<HomePage />} />
      {}
      <Route path="/calculator" element={<CalculatorPage />} />
    </Routes>
  );
}

export default App;