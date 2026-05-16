import React from 'react';
import './NavBar.css';

function Navbar(props) {
    return (
        <nav className={`navbar ${props.mode}`}>
            <h2>{props.title}</h2>
            <div>
                <button onClick={props.toggleMode} className='btn-mode'>
                    Enable {props.mode === 'light' ? 'Dark' : 'Light'} Mode
                </button>
            </div>
        </nav>
    );
}

export default Navbar;