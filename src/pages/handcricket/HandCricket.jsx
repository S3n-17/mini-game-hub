
import React from 'react'
import './handcricket.css'

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const HandCricket = () => {
    const [latest, setLatest] = React.useState(0)
    const [sum, setSum] = React.useState(0)
    const [computer, setComputer] = React.useState(randomNumber(1, 6))
    const [score, setScore] = React.useState(0)

    function play(num) {
        setLatest(num);
        setComputer(randomNumber(1, 6));
        if (num === computer) {
            setScore(sum);
            setSum(0);
            setLatest(0);
        }
        else {
            setSum(sum + num);
        }

        
    }

    return (
        <>
            <div id='heading'>
                <h2>HAND CRICKET</h2>
            </div>

            <div id='game'>
                <div className='handcricket'>
                    <div className='row'>
                        <button onClick={() => play(1)}>1</button>
                        <button onClick={() => play(2)}>2</button>
                    </div>

                    <div className='row'>
                        <button onClick={() => play(3)}>3</button>
                        <button onClick={() => play(4)}>4</button>
                    </div>

                    <div className='row'>
                        <button onClick={() => play(5)}>5</button>
                        <button onClick={() => play(6)}>6</button>
                    </div>
                </div>

                <div id='computer'>
                    <h3>Computer</h3>
                    <div id='computer-latest'>{computer}</div>
                </div>
            </div>

            <div id='result'>
                <h3>Latest: {latest}</h3>
                <h3>Sum: {sum}</h3>
                <h3>Score: {score}</h3>
            </div>
        </>
    )
}

export default HandCricket
