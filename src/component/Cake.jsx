import React, {useState} from 'react';
import { useSelector, useDispatch} from 'react-redux'
export const Cake = () =>{
    const [cakes, setCakes] = useState(0)
    const numberOfCakes = useSelector((state)=> state.cakes.numberOfCakes)
    console.log(numberOfCakes,"testing")
    const dispatch = useDispatch();
   
    return(
        <div>
            <p>hiiii</p>
            <p>no of Cakes - {numberOfCakes}</p>
            <button onClick={()=> {dispatch({type: "ADD_CAKE", payload: numberOfCakes +1})}}>click me</button>
            <button onClick={()=> {dispatch({type: "REMOVE_CAKE", payload: numberOfCakes -1 })}}>Remove me</button>
        </div>
    )


}