import React, {useState} from 'react'


export default function TextForm(props) {
  const handleUpClick = ()=>{
    console.log("Uppercase was clicked" + text);
    let newText = text.toUpperCase();
    setText(newText);
  }
  const handleOnChange = ()=>{
     setText(event.target.value);
    console.log("On change");
  }
  const handleUpCopy = ()=>{
    console.log("I am Copy");
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
  }
const handleSPaces = ()=>{
  let newtext = text.split(/[ ]+/);
  setText(newtext.join(" "));
}

  const [text, setText] = useState('Enter text here');
  // text = "new text";
 
  return (
    <>
    <div className="conatiner">
      <h1>{props.heading}</h1>
        <div class="mb-3">
            <label for="myBox" className="form-label">Email address</label>
            <textarea type="email" onChange={handleOnChange} className="form-control" id="myBox" value={text} placeholder="name@example.com" rows="5" />
        </div>
        <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to uppercase</button>
        <button className="btn btn-primary mx-1" onClick={handleUpCopy}>Copy Text</button>
        <button className="btn btn-primary mx-1" onClick={handleSPaces}>Remove Extra Spaces</button>
    </div>
    <div className="conatiner my-2">
      <h1>Your text summary</h1>
      <p>{text.split(" ").length} words and {text.length} character</p>
      <p>{0.008 * text.split(" ").length} minit to read</p>
      <h3>Preview <br/> {text} </h3>
    </div>
    </>
  )
}
