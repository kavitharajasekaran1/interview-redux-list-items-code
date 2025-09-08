import React, {useState} from 'react';

export const Button =(props) =>{
    console.log(props)
    const { type, onClick} = props;
    const [name, setName] = useState("")
    const id = ["kamal", "sri", "avanthi"]

    const onTextChange =(e) =>{
        setName(e.target.value)
    }

    const handleChange = () =>{
        console.log(name)
        // setName(e.target.value)
        props.onSubmit(name)
    }
   
  return (
    <div>
      {/* <button onClick={()=> onClick()}>submit</button> */}
      <input value={name} onChange={(e)=> onTextChange(e)}/>
      <button onClick = {()=> handleChange()}>namesubmit</button>
      {id?.map((item, index) =>{
        return (
        <ul>
            <li key={index}>{item}</li>
        </ul>
        )
      })}
      
    </div>
  );
}

export default Button;
