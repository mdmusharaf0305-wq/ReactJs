
import React from "react";
import "./Card.css";
import worldMap from "../ImagesData/Images/world-map.jpg"

const Cards = (props) => {

    const {card, handleChoice, flipped, disabled} = props;

    const handleClick = () => {
        if(!disabled){
            handleChoice()
        }
    }
    return (
        <div key={card.id} className="card">
            <div className={`card-inner ${flipped ? 'flipped' : ''}`}>
                <img src={card.src} alt="card front" className="card-front"/>
                <img src={worldMap}alt="card back" className="card-back"/>
            </div>
        </div>
    )
}

export default Cards;