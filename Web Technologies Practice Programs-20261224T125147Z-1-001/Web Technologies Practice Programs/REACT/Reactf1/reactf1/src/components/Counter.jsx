import {useState} from 'react';

function Counter()
{   const [count,setCount]=useState(0);
    const handleClick=()=>alert('Button Clicked');
    return(
        <>
        <div>
         <p>Count:{count}</p>
         <button onClick={()=>setCount(count+1)}>+</button>
         <button onClick={()=>setCount(count-1)}>-</button>
         <button onClick={()=>setCount(0)}>Reset</button>
         <button onClick={handleClick}>Click me</button>
         <label>Name</label>
         <input onChange={(e)=>console.log(e.target.value)}></input>
        </div>
        </>
    )
}
export default Counter