import {useState} from 'react';


export default function Button()
{
    const [count, setCount] = useState(0);
    let increasecount = () => {
        setCount(count + 1);
    }
    return (<div>
        <h1>Count: {count}</h1>
        <button onClick={increasecount}>Click me</button>
    </div>)
}

