import { useState } from "react";
import { useDispatch } from "react-redux";

function UserInterface(){
    const[value,setvalue]=useState("");
    const dispatch=useDispatch();
    return(
        <>
        <h1>It is simple user interface</h1>
        <input type="text" onChange={(e)=>setvalue(e.target.value)} />
        <button onClick={()=>dispatch({type:'add',payload:value})}>submit</button>

        </>
    )
}
export default UserInterface;