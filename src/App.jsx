import { useState, useEffect } from "react";
import "./index.css";
import { IoBagAddSharp } from "react-icons/io5";
import { MdDelete } from "react-icons/md";





export default function App() {
  const [list, setList] = useState(
    JSON.parse(localStorage.getItem("data")) || []
  );
  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(list));
  }, [list]);

  const add = () => {
    if (text.trim()) {
      setList([...list, { id: Date.now(), text }]);
      setText("");
    }
  };

  const remove = (id) => setList(list.filter((el) => el.id !== id));

  return (
    <div className="app">
      <h3>Todo-list</h3>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}><IoBagAddSharp />
</button>

      {list.map((el) => (
        <div key={el.id} className="item">
          {el.text} <button onClick={() => remove(el.id)}><MdDelete />
</button>
        </div>
      ))}
    </div>
  );
}
