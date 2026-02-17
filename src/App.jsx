import React from 'react'
import "./App.css";

const App = () => {

  const [num, setnum] = React.useState(0)

  function increseNum() {
    setnum(num + 1)
  }

  function decreseNum() {
    setnum(num - 1)
  }

  function increseby5() {
    setnum(num + 5)
  }
  return (
    <div className="container">
      <h1>Count: {num}</h1>
      <div className="buttons">
        <button onClick={increseNum}>Increase</button>
        <button onClick={decreseNum}>Decrement</button>
        <button onClick={increseby5}>Increase by 5</button>
      </div>
    </div>
  )
}

export default App
