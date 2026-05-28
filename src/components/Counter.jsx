import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);
  return (
    <div className='Counter-card'>
      <p>You clicked {count} times</p>
      <div className="counter-actions">
        <button className='incrase-btn' onClick={() => setCount((prev) => prev + 1  )}>
          Click me
        </button>
        <button className='decrease-btn' onClick={() => setCount((prev) => prev - 1  )}>
          Decrease
        </button> 
        <button className='reset-btn'    onClick={() => setCount(0)}>    
          Reset
        </button>
      </div>
     
    </div>
  )
}

export default Counter