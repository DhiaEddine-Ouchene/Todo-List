import Container from "@mui/material/Container";
import FilterTodos from "./FilterTodos";
import Todo from "./Todo";
import Stack from "@mui/material/Stack";
import Add from "./Add";
import { useState, useEffect } from "react";
import { TasksContext } from "../contexts/TasksContext";

export default function TodoPage() {
  // let todosData = [{id:1 , content : "this is todo 1"} , {id:2 , content : "this is todo 2"} , {id:3 , content : "this is todo 3"} , {id:4 , content : "this is todo 4"} ] ;
  const [todos, setTodos] = useState([]);
  const [option, setOption] = useState("All");

  function handleAdd(todo) {
    if (todo) {
      setTodos([...todos, todo]);
    }
  }
  function handleDone(todoId) {
    let updatedTodos = todos.map((t) => {
      return t.id === todoId ? { ...t, isCompleted: !t.isCompleted } : t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  function handleDelete(todoId) {
    let updatedTodos = todos.filter((t) => t.id !== todoId);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  function handleUpdate(todoId, content) {
    let updatedTodos = todos.map((t) =>
      t.id === todoId ? { ...t, content: content } : t,
    );
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  let filtredTodos = [];

  function hanldeChangeOption(newOpt) {
    setOption(newOpt);
  }

  switch (option) {
    case "All":
      filtredTodos = todos;
      break;
    case "Done":
      filtredTodos = todos.filter((t) => t.isCompleted);
      break;
    case "Not-Done":
      filtredTodos = todos.filter((t) => !t.isCompleted);
      break;
    default:
      filtredTodos = todos;
  }
  const todosList = filtredTodos.map((todo) => (
    <Todo
      key={todo.id}
      todo={todo}
      handlers={{ handleDone, handleDelete, handleUpdate }}
    >
      {todo.content}
    </Todo>
  ));

  useEffect(() => {
    let storgeTodos = JSON.parse(localStorage.getItem("todos")) ?? [] ;
    setTodos(storgeTodos);
  }, []);

  return (
    <TasksContext.Provider value={{ tasks: todos, handleChange: handleAdd }}>
      <Container
        maxWidth="lg"
        style={{ maxHeight: "80vh", overflowY: "auto" }}
        sx={{
          bgcolor: "white",
          minWidth: "40vw",
          borderRadius: "10px",
          display: "flex",
          gap: ".75em",
          flexDirection: "column",
          padding: ".75em",
          alignItems: "center",
          "&::-webkit-scrollbar": { width: "6px" },
          "&::-webkit-scrollbar-track": { background: "transparent" },
          "&::-webkit-scrollbar-thumb": {
            background: "#888",
            borderRadius: "10px",
          },
        }}
      >
        <h1 style={{ fontSize: "40px", textAlign: "center", margin: "0px" }}>
          My Tasks
        </h1>
        <FilterTodos
          handleFilter={hanldeChangeOption}
          option={option}
        ></FilterTodos>
        <Stack
          spacing={1}
          sx={{ width: "100%", justifyContent: "center", alignItems: "center" }}
        >
          {todosList}
          {/* <Todo>This test todo 1</Todo>
        <Todo>This test todo 2</Todo>
        <Todo>This test todo 3</Todo> */}
        </Stack>
        <Add handleChange={handleAdd}></Add>
      </Container>
    </TasksContext.Provider>
  );
}
