
import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount } from './redux/features/counterSlice';

const App = () => {
  const dispatch = useDispatch();
  const count = useSelector((state)=>state.counter.value);
  const [num,setNum] = useState(5);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{
         dispatch(increment())
      }}>
        increment
     </button>
      <button onClick={()=>{
        dispatch(decrement())`  `
      }}>decrement</button>
        <input type="number" value={num}
        onChange={(e)=>setNum(e.target.value)} />
      <button onClick={()=>{
        dispatch(incrementByAmount(Number(num)))
      }}>increment By Amount</button>
    </div>
  )
}

export default App