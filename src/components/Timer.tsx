import React, { useEffect, useState } from 'react'

export default function Timer() {
    const[count, setCount] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCount((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(timer);
    }, []);
  return (
    <div>
        <h2>Bộ đếm thời gian</h2>
        <p>{count}</p>
    </div>
  )
}
