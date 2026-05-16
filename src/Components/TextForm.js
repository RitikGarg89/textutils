import React, { useState } from 'react'
import './TextForm.css';

function TextForm(props) {
    const [text, setText] = useState('Enter text here');
    const handleOnChange = (event) => {
        setText(event.target.value);
    }
    const changeToUpper = () => {
        setText(text.toUpperCase());
        props.showAlert('Text converted to uppercase', 'success');
    }
    const changeToLower = () => {
        setText(text.toLowerCase());
        props.showAlert('Text converted to lowercase', 'success');
    }
    const clearText = () => {
        setText('');
        props.showAlert('Text cleared', 'success');
    }
    const copyText = () => {
        navigator.clipboard.writeText(text);
        props.showAlert('Text copied to clipboard', 'success');
    }
    return (
        <div className="container">
            <h4 className="heading">Enter your text below</h4>
            <textarea className="text-box" value={text} onChange={handleOnChange} cols="80" rows="8"></textarea>
            <br />
            <button className="btn" onClick={changeToUpper}>Convert to uppercase</button>
            <button className="btn" onClick={changeToLower}>Convert to lowercase</button>
            <button className="btn" onClick={clearText}>Clear Text</button>
            <button className="btn" onClick={copyText}>Copy Text</button>
            <h3 className="heading">Text Summary</h3>
            <p>{text.split(' ').filter((word) => word.length !== 0).length} words and {text.length} characters</p>
            {text.length > 0 && <><h3 className="heading">Preview</h3>
                <p>{text}</p></>}
        </div>
    )
}

export default TextForm