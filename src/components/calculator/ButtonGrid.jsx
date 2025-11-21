import Button from './Button';

function ButtonGrid({ handleInput, handleOperation, handleClear, handleEquals, handleToggleSign }) {
  const buttons = [
    { label: 'AC', action: handleClear, type: 'clear' },
    { label: '+/-', action: handleToggleSign, type: 'sign' },
    { label: '/', action: handleOperation, type: 'op' },
    { label: '*', action: handleOperation, type: 'op' },
    { label: '7', action: handleInput, type: 'num' },
    { label: '8', action: handleInput, type: 'num' },
    { label: '9', action: handleInput, type: 'num' },
    { label: '-', action: handleOperation, type: 'op' },
    { label: '4', action: handleInput, type: 'num' },
    { label: '5', action: handleInput, type: 'num' },
    { label: '6', action: handleInput, type: 'num' },
    { label: '+', action: handleOperation, type: 'op' },
    { label: '1', action: handleInput, type: 'num' },
    { label: '2', action: handleInput, type: 'num' },
    { label: '3', action: handleInput, type: 'num' },
    { label: '=', action: handleEquals, type: 'eq', className: 'row-span-2' },
    { label: '0', action: handleInput, type: 'num', className: 'col-span-2' },
    { label: '.', action: handleInput, type: 'dot' },
  ];

  return (
    <div className="grid grid-cols-4 grid-rows-5 gap-2 p-2 bg-gray-900 rounded-b-lg">
      {buttons.map((btn, index) => (
        <Button 
          key={index}
          label={btn.label}
          onClick={btn.action}
          className={btn.className} 
        />
      ))}
    </div>
  );
}

export default ButtonGrid;