import React from 'react';

export default function ChildComponent(props) {
    let value = props.counterValue;
  return (
    <div>
      <button onClick={()=> props.callFun(++value)}>increment counter</button>
    </div>
  );
}
