import { useState } from 'react';
import './App.css';

const App = () => {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(1);

  const updateCount = () => {
    console.log('click: increment by', multiplier);
    setCount(prevCount => prevCount + multiplier);
  };

  const buyDoubleStuffed = () => {
    console.log('attempt buy Double Stuffed, count=', count);
    if (count >= 10) {
      setMultiplier(prev => prev * 2);
      setCount(prev => prev - 10);
    }
  };

  const buyPartyPack = () => {
    console.log('attempt buy Party Pack, count=', count);
    if (count >= 100) {
      setMultiplier(prev => prev * 5);
      setCount(prev => prev - 100);
    }
  };

  const buyFullFeast = () => {
    console.log('attempt buy Full Feast, count=', count);
    if (count >= 1000) {
      setMultiplier(prev => prev * 10);
      setCount(prev => prev - 1000);
    }
  };

  return (
    <div className="App">
      <div className="header">
        <h1>Samosa Selector</h1>
        <h2>Count: {count}</h2>

        <figure>
          <img
            src="/samosa-unit2.jpeg"
            alt="samosa"
            className="samosa"
            onClick={updateCount}
            onPointerDown={updateCount}
          />
          <figcaption>samosa</figcaption>
        </figure>

        {/* fallback control to verify clicks */}
        <button type="button" onClick={updateCount}>Tap samosa</button>
      </div>

      <div className="container">
        <div className="upgrade">
          <h3>Double Stuffed</h3>
          <p>2x per click</p>
          <button type="button" onClick={buyDoubleStuffed}>10 samosas</button>
        </div>
        <div className="upgrade">
          <h3>Party Pack</h3>
          <p>5x per click</p>
          <button type="button" onClick={buyPartyPack}>100 samosas</button>
        </div>
        <div className="upgrade">
          <h3>Full Feast</h3>
          <p>10x per click</p>
          <button type="button" onClick={buyFullFeast}>1000 samosas</button>
        </div>
      </div>
    </div>
  );
};

export default App;