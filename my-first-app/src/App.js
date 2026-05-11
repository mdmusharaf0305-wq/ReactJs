import logo from './logo.svg';
import './App.css';
import Welcome from './Welcome';
import Names from './Names';
import MyForm from './MyForm';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Welcome name="Musharraf"/> //Passing name as props to Welcome component
       <Names />
       <MyForm />
      </header>
    </div>
  );
}

export default App;

