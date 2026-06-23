import React from 'react';
import "./App.css"
import { useState } from "react";
function App() {
  const [res, setRes] = useState([]);
  const [inp, setInp] = useState('');
  const [taskid, setTaskid] = useState(1);


  function submit() {
    if (!inp) return
    setRes([...res, { id: taskid, task: inp }])
    setTaskid(taskid + 1)
    setInp('')

  }
  function handleChange(e) {
    setInp(e.target.value);
  }
  function del(index) {
    var x = [...res]
    x.splice(index, 1)
    setRes(x)
  }
  const clear = () => { setInp('') }

  return (
    <div className="full">
      <h1 className="heading">ToDo</h1>
      <div className='input-box'> <input className='display' type='text' value={inp} onChange={handleChange} />
        <button className='clear' onClick={clear}>Clear</button>
        <button className='submit' onClick={submit}>Submit</button>
      </div>
      <ul >
        {res.map((item, index) =>
          <li className='content' key={item.id}>{item.task}  <button className='delete' onClick={() => del(index)}> Delete</button></li>
        )}
      </ul>
    </div>
  )
}

export default App;
