import {useState} from "react"
function Count(){
    const [count,setCount]=useState(0)
    function add(){
        setCount(count+1)
    }
    function reset(){
        setCount(0)
    }
    function minus(){
        if(count>0)
        setCount(count-1)
    }
return(
   
    <><h1>Number of items selected:{count}</h1>
    <button onClick={add}>+</button>
    <button onClick={reset}>reset</button>
    <button onClick={minus}>-</button>

    </>
)
}
export default Count