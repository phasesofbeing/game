import React from 'react';
import {useEffect, useState} from 'react'
import './App.css';
import SingleCard from './components/SingleCard';

const cardImages = [
    {"src": "/img/helmet-1.png", matched: false},
    {"src": "/img/cure-1.png", matched: false},
    {"src": "/img/dagger-1.png", matched: false},
    {"src": "/img/potion-1.png", matched: false},
    {"src": "/img/ring-1.png", matched: false},
    {"src": "/img/shield-1.png", matched: false}
]

function App() {
    const [cards, setCards] = useState([])
    const [turns, setTurns] = useState(0)
    const [choiceOne, setChoiceOne] = useState(null)
    const [choiceTwo, setChoiceTwo] = useState(null)
    const [disabled, setDisabled] = useState(false)
    const [gameCompleted, setGameCompleted] = useState(false)

    const shuffleCards = () => {
        const shuffleCards = [...cardImages, ...cardImages]
        .sort(() => Math.random() - 0.5)
        .map((card) => ({...card, id: Math.random() }))
        setChoiceOne(null)
        setChoiceTwo(null)
        setCards(shuffleCards)
        setTurns(0)
        setGameCompleted(false)
    }

    const handleChoice = (card) => {
        if (!disabled && card !== choiceOne) {
            choiceOne ? setChoiceTwo(card) : setChoiceOne(card)
        }
    }

    useEffect(() => {
        if (cards.length > 0) {
            const allMatched = cards.every(card => card.matched)
            if (allMatched && turns > 0) {
                setGameCompleted(true)
            }
        }
    }, [cards, turns])

    useEffect (() => {
        if(choiceOne && choiceTwo) {
            setDisabled(true)
            if(choiceOne.src === choiceTwo.src) {
                setCards(prevCards => {
                    return prevCards.map(card => {
                        if(card.src === choiceOne.src) {
                            return {...card, matched: true}
                        } else {
                            return card
                        }
                    })
                })
                resetTurn()
            } else {
                setTimeout(() => resetTurn(), 1000)
            }
        }
    }, [choiceOne, choiceTwo])

    const resetTurn = () => {
        setChoiceOne(null)
        setChoiceTwo(null)
        setTurns(prevTurns => prevTurns + 1)
        setDisabled(false)
    }

    const startNewGame = () => {
        shuffleCards()
    }

    useEffect(() => {shuffleCards()}, [])

    return (
        <div className="App">
            <h1>игра найди пару</h1>
            <button className='btn' onClick={startNewGame}>новая игра</button>
            
            {gameCompleted && (
                <div className="completion-message">
                    <div className="message-content">
                        <h2>Игра окончена! Ты молодец!</h2>
                        <button className='btn message-btn' onClick={startNewGame}>
                            Начать заново
                        </button>
                    </div>
                </div>
            )}
            
            <div className='card-grid'>
                {cards.map(card =>(
                    <SingleCard 
                        key={card.id} 
                        card={card} 
                        handleChoice={handleChoice} 
                        flipped={card === choiceOne || card === choiceTwo || card.matched} 
                        disabled={disabled}
                    />
                ))}
            </div>
            
            <p>количество повторов: &#32;{turns}</p>
        </div>
    );
}

export default App;