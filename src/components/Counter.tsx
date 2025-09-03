import React, { useReducer } from 'react'

function counterReducer(state, action) {
    switch(action.type) {
        case "increment":
            return state + 1;
        case "decrement" :
            return state - 1;
        default: 
            return state;
    }
}

export default function Counter() {
    const[count, dispatch] = useReducer(counterReducer, 0);
  return (
    <div>
        <h2>Số đếm: {count}</h2>
        <button onClick={() => dispatch({type: "increment"})}>Tăng</button>
        <button onClick={() => dispatch({type: "decrement"})}>Giảm</button>
    </div>
  )
}
