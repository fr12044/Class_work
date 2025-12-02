// import './App.css';
// import { useEffect, useState } from 'react';

// function App() {
//   const [count, setCount] = useState(0)

//   useEffect(() => {
//     document.title = `Count: ${count}`
//   }, [count])

//   return (
//     <div className="App">
//       <h2>Count: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//       <button onClick={() => setCount(count - 1)}>Decrement</button>
//     </div>
//   );
// }

// export default App;

import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const [color, setColor] = useState("white")

  useEffect(() => {
    document.title = `Color: ${color}`
  }, [color])

  return (
    <div className="App" style={{
      background: color
    }}>
      <h2>Color: {color}</h2>
      <div className="app__buttons">
        <button className="app__button" onClick={() => setColor("red")}>Red</button>
        <button className="app__button" onClick={() => setColor("green")}>Green</button>
        <button className="app__button" onClick={() => setColor("blue")}>Blue</button>
      </div>
    </div>
  );
}

export default App;