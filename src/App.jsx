import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Form from "./Components/Form";
import TodoContainer from "./Components/TodoContainer";

function App() {
  const [input, setInput] = useState("");
  const [edit, setIsEdit] = useState(null);
  const [todo, setTodo] = useState(
    JSON.parse(localStorage.getItem("todo")) || []
  );

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo));
  }, [todo]);

  return (
    <>
      <div className="w-full bg-behind flex flex-col items-center justify-center py-[10vmax]    ">
        <div className="bg-back rounded-[10px] w-[50%] flex pt-[5vmax] gap-[2vmax] p-[2vmax] font-inter items-center flex-col min-h-screen">
          <h1 className="text-[3vmax] text-white font-black">
            TODO LIST REACT
          </h1>
          <Form
            setInput={setInput}
            edit={edit}
            setIsEdit={setIsEdit}
            input={input}
            setTodo={setTodo}
          />
          <TodoContainer
            setTodo={setTodo}
            setInput={setInput}
            todo={todo}
            setIsEdit={setIsEdit}
            edit={edit}
          />
        </div>
      </div>
    </>
  );
}

export default App;
