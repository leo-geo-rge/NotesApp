import { useState } from 'react'
import './App.css'

function App() {
  const [notes,setNotes]=useState([]);
  const [input,setInput]=useState("");

  const addnote=()=>{
    if(input.trim()==="")return;
    setNotes([...notes,{id: Date.now() ,text:input}])
    setInput("");
  };

  const deletenote=(id)=>{
    setNotes(notes.filter((note)=>note.id!==id));
  };

  return (
    <>
    <div id='main'>
      <h1>Notes App</h1>
      <div id='Bu'>
        <input
          type="text"
          value={input}
          placeholder="Write a note..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button id='But' onClick={addnote}>Add Note</button>
      </div>
      <div id='Bu'>
          {notes.map((note) => (
          <div className="note-card" key={note.id}>
            <p>{note.text}</p>
          <button onClick={() => deletenote(note.id)}>Delete Note</button>
          </div>
      ))}
      </div>
    </div>
    </>
  )
}

export default App;
