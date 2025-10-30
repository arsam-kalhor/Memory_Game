import React, { useEffect, useState} from 'react';
import _ from 'lodash';
import "./Cards.css";
const cards = [
  { "src": "/img/potion-1.png", matched: false,  flipped : false, id : 1},
  { "src": "/img/ring-1.png", matched: false,  flipped : false, id : 2},
  { "src": "/img/scroll-1.png", matched: false,  flipped : false, id : 3},
  { "src": "/img/shield-1.png", matched: false,  flipped : false, id : 4},
  { "src": "/img/sword-1.png", matched: false,  flipped : false, id : 5},
  { "src": "/img/helmet-1.png", matched: false , flipped : false , id : 6}
    //
];

export default function Cards({restart , setRestart}) {
  const [allCards , setAllCards] = useState([]);
  const [choice1 , setChoice1] = useState(null);
  const [choice2 , setChoice2] = useState(null);
  const [point , setPoint] = useState(0);

  function shuffleCards() {
    const shuffled = _.shuffle([...cards, ...cards]).map((card, index) => ({
      ...card,
      id: index,
      flipped: false,
      matched: false
    }));
    setAllCards(shuffled);
  }


  useEffect(() => {
    if(restart){
      shuffleCards();
      setRestart(false);
    }
    setPoint(0);
  }, [restart]);

  function handelChoice(selectedCard) {
    if (!selectedCard.flipped && !selectedCard.matched) {
      setAllCards(prev =>
          prev.map(card =>
              card.id === selectedCard.id ? { ...card, flipped: true } : card
          )
      );
      choice1 ? setChoice2(selectedCard) : setChoice1(selectedCard);
    }
  }


  useEffect(() => {
    if (choice1 && choice2) {
      if (choice1.src === choice2.src) {
        setAllCards(prevCards =>
            prevCards.map(thisCard =>
                thisCard.src === choice1.src ? { ...thisCard, matched: true } : thisCard));
      } else {
        setPoint(prev => prev + 1);
        setTimeout(() => {
          setAllCards(prevCards =>
              prevCards.map(thisCard =>
                  thisCard.src === choice1.src || thisCard.src === choice2.src
                      ? { ...thisCard, flipped: false }
                      : thisCard
              )
          );
        }, 500);
      }
      setChoice1(null);
      setChoice2(null);
    }
  }, [choice1, choice2]);


  return (
      <div>
        <span className="point" >Tries : {point}</span>
    <div className='img-container'>{allCards.map((thisCard , index) => (
        <div className={`card ${thisCard.flipped ? "flipped" : ""}` } key={index}>
          <img className={`back `} src="/img/cover.png" onClick={() =>{
            handelChoice(thisCard);
          }}/>
          <img className='front' src={thisCard.src}/>
        </div>
    ))}
    </div>
  </div>
  )
}