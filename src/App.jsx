import { useState } from 'react'
import './App.css'

const App = () => {

  const [firstOne, setFirstOne] = useState(0)
  const [secondOne, setSecondOne] = useState(0)
  const [result, setResult] = useState('')

  const random = () => {
    setFirstOne(Math.floor(Math.random() * 100))
    setSecondOne(Math.floor(Math.random() * 100))
    setResult('')
  }

  const add = () => {
    setResult(firstOne + secondOne)
  }

  const subtract = () => {
    setResult(firstOne - secondOne)
  }

  return (
    <div className='body'>

      <h1>Quick Math Generator</h1>

      <button onClick={random} className='randombutton'>
        Generate Numbers
      </button>

      <p className='text'>
        Generate two numbers, then add or subtract.
      </p>

      <div className='numbers'>
        <p>First Number: {firstOne}</p>
        <p>Second Number: {secondOne}</p>
      </div>

      <div className='operations'>
        <button onClick={add} className='operationbutton'>
          Add
        </button>

        <button onClick={subtract} className='operationbutton'>
          Subtract
        </button>
      </div>

      <h2>Result: {result}</h2>

    </div>
  )
}

export default App