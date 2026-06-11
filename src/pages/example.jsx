import { useState } from "react";


const Example = () => {
    //переменные
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);
    //функции
    const A = () => {
        setA(a + 1);
    };
    return  (
    <div>
        <p>{b}</p>
        <h1>{a}</h1>
        <br />
        <input type="text" onChange={(e)=>setB(e.target.value)} />
        <button onClick={() => A()}>Next</button>
    </div>
    )
}

export default Example;