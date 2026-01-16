import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ThemeToggleApp } from './components/themeToggleApp';

function App() {


const [task,setTask]=useState("");
const [note,setNote]=useState([]);

function deleteTask(indexToDelete) {
  const newTasks = note.filter((_, index) => index !== indexToDelete);
  setNote(newTasks);
}

  return (
    <>
    <h1 style={{fontFamily: 'Arial, sans-serif', color: '#333', textAlign: 'center', marginTop: '20px'}}>
      Hello there! Welcome to the Note App!
    </h1>
      <input type="text" className='inputField' onChange={(e)=>{setTask(e.target.value)}}  value={task}  />
      <button onClick={(e)=>{setNote([...note, task])}}>Add Note</button>
      <br />
      <h2 style={{fontFamily: 'Arial, sans-serif', color: '#555', marginLeft: '20px'}}>Your Notes:</h2>
      {note.map((n,index) => (<>
        <div key={index} style={{fontFamily: 'Arial, sans-serif', color: '#666', marginLeft: '40px'}}>
          {n}
        <button onClick={() => deleteTask(index)}>Delete</button>
        </div> 
        </>
      ))}




<br />
<ThemeToggleApp/>

    </>
  )
}

export default App
