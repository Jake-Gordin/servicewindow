import { useState } from 'react'
import axios from 'axios';
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  function counter() {
    setCount(count + 1)
    console.log(count)
  }
  const testCom = () => {
    axios.get('http://172.29.197.224:5555').then((data) => {
      console.log(data);
    });
  }
  return (
    <>
      <section id="center">
        <button
          type="button"
          className="counter"
          onClick={counter}
        >
          Count is {count}
        </button>
        <button
          type="button"
          className="counter"
          onClick={testCom}
        >
          Test Com
        </button>
      </section>
    </>
  )
}

export default App
