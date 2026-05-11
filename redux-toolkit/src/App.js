import logo from './logo.svg';
import './App.css';
import { useSelector, useDispatch } from "react-redux"
import { decrement, increment } from './reduxtoolkit/counterSlice';

function App() {
  const counter = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const onClickIncHandler = () => {
    dispatch(increment());
  };

  const onClickDecHandler = () => {
    dispatch(decrement());
  };

  return (
    <div className="App">
      <p>The Count is: {counter}</p>
      <button onClick={onClickIncHandler}>Increment</button>
      <button onClick={onClickDecHandler}>Decrement</button>
    </div>
  );
}

export default App;
