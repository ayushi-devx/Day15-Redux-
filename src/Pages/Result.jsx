import { useDispatch, useSelector } from "react-redux";

function Result(){
    const list=useSelector(state=>state);
    console.log(list);
    const dispatch=useDispatch();
    return(
        <>
        <h1>result</h1>
        <ul>
            {
                list.map(item=>(
                    <li>{item} <button onClick={()=>dispatch({type:'remove',payload:item})}>x</button></li>
                ))
            }
        </ul>
        </>
    )
}
export default Result;