import logo from './logo.svg';
import './App.css';
import Greetings from './Greetings/Greetings';

function App() {
  const onClick = () => {
    alert("Button clicked");
  };
  return (
    <>
    <h1>App Component</h1>
    <Greetings name="Divya" onClick={onClick} />
    </>
  );
}

export default App;