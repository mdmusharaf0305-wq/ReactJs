import logo from './logo.svg';
import './App.css';
import { useState,useEffect } from 'react';
import Header from './Header/header';

import cardImages from './ImagesData/imageData';


function App() {

  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [fastestTime, setFastestTime] = useState(null);
  const [cards, setCards] = useState([]);
  const [choiceOne,setChoiceOne] = useState(null);
  const [choiceTwo,setChoiceTwo] = useState(null);
  const [disabled,setDisabled] = useState(false);

  const handleChoice = (card) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  }

  function reset() {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  }

  const shuffledCards = () => {

    const shuffled = [...cardImages, ...cardImages]
    
    .sort(() => Math.random() - 0.5)
    .map((card) => ({ ...card, id: Math.random() }))
    setCards(shuffled)
    
  }
  useEffect(() => {
    let interval
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  useEffect(() => {
    shuffledCards()
  }, [])

  const handleReset = () => {
    if(isRunning){
      setIsRunning(false)
      if(fastestTime === null || time < fastestTime){
        setFastestTime(time)
      }
      setTime(0)
      shuffledCards()
    }
  }

  const handleStart = () => {
    setIsRunning(true)
  }

  return (
    <div className="App">
     <Header handleStart={handleStart} handleReset={handleReset} time={time} fastestTime={fastestTime}/>
    </div>
  );
}

export default App;
