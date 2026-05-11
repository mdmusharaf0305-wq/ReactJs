import './App.css';
import CounterUseReducer from "./CounterUseReducer";
import CounterUseState from "./CounterUseState";

function App() {
  return (
    <div className="App">
      <h1>Welcome to React Hooks</h1>
      <h2>Counter handle with useReducer Hook</h2>
      <CounterUseReducer />
      <hr />
      <h2>Counter handle with useState Hook</h2>
      <CounterUseState />
    </div>
  );
}

export default App;
