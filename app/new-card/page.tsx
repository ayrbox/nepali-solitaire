'use client';
import React, { MouseEventHandler } from 'react';

import NewCard, { Card } from '../../components/Card/NewCard';
import { shuffle } from 'lodash';

type CardStack = {
  key: string;
  card: Card;
  value: number;
}[];

// generate a deck/s of card
// get new deck of card
// assign unique key
// assign the value
// name of the card
/*
 
const newDeck = decks.cars.map<CardStack>((c) => {

let value = -1;
switch(c) {
case "A":
  value = 1;
  break;
case "2":
  value = 1;
  break;
...
default:
  value = 0;
}

return {
  key: crypto.randomUUID(),
  name: c.name,
}
});


 */

const deckOfCards: CardStack = [
  {
    key: crypto.randomUUID(),
    card: 'Ace_Of_Heart',
    value: 1,
  },
  {
    key: crypto.randomUUID(),
    card: 'Ace_Of_Club',
    value: 1,
  },
  {
    key: crypto.randomUUID(),
    card: 'King_Of_Spade',
    value: 1,
  },
  {
    key: crypto.randomUUID(),
    card: '7_Of_Spade',
    value: 7,
  },
];

const Samples: React.FC = () => {
  const [deck, setDeck] = React.useState<CardStack>(deckOfCards);

  const handleShuffle: MouseEventHandler = (e) => {
    e.preventDefault();
    setDeck(shuffle(deck));
  };

  return (
    <>
      <button
        type="button"
        onClick={handleShuffle}
        className="p-3 bg-red-400 rounded"
      >
        Shuffle
      </button>
      <div className="grid grid-cols-7 gap-y-4 justify-items-center">
        {deck.map((c) => (
          <NewCard key={c.key} card={c.card} selected={false} />
        ))}
      </div>
      <pre>{JSON.stringify(deck, null, 2)}</pre>
    </>
  );
};

export default Samples;
