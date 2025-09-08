import React, { useState } from 'react';
import ChildComponent from './ChildComponent';


export default function ParentComponent() {
    const [counter, setCounter] = useState(0)
    let callback = (data) => setCounter(data)
  return (
    <div>
      <p> value of the Counter - {counter} </p>
      <ChildComponent callFun = {callback} counterValue = {counter}/>
    </div>
  );
}
