import React, { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="counter">
            <p>Count: <strong>{count}</strong></p>
            <button onClick={() => setCount(count + 5)}>Increment</button>
            <button onClick={() => setCount(count - 5)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </div>
    );
}

export default Counter;