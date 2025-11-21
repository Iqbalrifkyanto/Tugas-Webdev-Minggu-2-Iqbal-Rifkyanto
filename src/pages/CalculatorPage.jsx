import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Display from '../components/calculator/Display';
import ButtonGrid from '../components/calculator/ButtonGrid';

function CalculatorPage() {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);

  const handleClear = () => {
    setCurrentValue('0');
    setPreviousValue(null);
    setOperation(null);
    setShouldResetDisplay(false);
  };

  const handleInput = (input) => {
    if (input === '.' && currentValue.includes('.')) {
      return;
    }
    
    if (shouldResetDisplay) {
      setCurrentValue(input === '.' ? '0.' : input);
      setShouldResetDisplay(false);
      return;
    }

    if (currentValue === '0' && input !== '.') {
      setCurrentValue(input);
    } else {
      setCurrentValue(prev => prev + input);
    }
  };

  const handleToggleSign = () => {
    setCurrentValue(prev => (parseFloat(prev) * -1).toString());
  };

  const handleOperation = (op) => {
    if (previousValue !== null && operation !== null) {
      calculate();
    }
    
    setOperation(op);
    setPreviousValue(currentValue);
    setShouldResetDisplay(true);
  };
  
  const calculate = () => {
    let result = 0;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    if (isNaN(prev) || isNaN(current) || operation === null) return;

    switch (operation) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '*':
        result = prev * current;
        break;
      case '/':
        result = current !== 0 ? prev / current : 'Error'; 
        break;
      default:
        return;
    }

    const finalResult = result.toString().includes('Error') ? 'Error' : parseFloat(result.toFixed(10)).toString();
    setCurrentValue(finalResult);
    setPreviousValue(null);
    setOperation(null);
    setShouldResetDisplay(true);
  };

  const handleEquals = () => {
    calculate();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <Link 
        to="/"
        className="self-start mb-6 px-4 py-2 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition duration-150"
      >
        &larr; Kembali ke Kartu Mahasiswa
      </Link>
      
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">Kalkulator Sederhana</h1>

      <div className="w-full max-w-sm bg-gray-900 rounded-xl shadow-2xl">
        {}
        <Display value={currentValue} />

        {}
        <ButtonGrid 
          handleInput={handleInput}
          handleOperation={handleOperation}
          handleClear={handleClear}
          handleEquals={handleEquals}
          handleToggleSign={handleToggleSign}
        />
      </div>
    </div>
  );
}

export default CalculatorPage;