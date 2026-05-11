import logo from './logo.svg';
import './App.css';
import {useSelector, useDispatch} from "react-redux"

function App() {
  const counter = useSelector((state)=>state.counter);
  const dispatch = useDispatch();

  const onClickIncHandler = () => {
    dispatch({type:"increment"});
  };

  const onClickDecHandler = () => {
    dispatch({type:"decrement"});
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
