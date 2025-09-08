import React from 'react';
import { useSelector, useDispatch} from 'react-redux';

export const IceCream = () =>{
    const dispatch = useDispatch();
    const numberOfIceCreams = useSelector((state) => state.iceCreams.numberOfIceCreams)
    return (
        <div>
            <p> number of Ice Creams - { numberOfIceCreams }</p>
            <button onClick ={()=>{ dispatch ({ type: 'ADD_ICECREAME', payload : numberOfIceCreams + 1})}}></button>
        </div>
    )
}

