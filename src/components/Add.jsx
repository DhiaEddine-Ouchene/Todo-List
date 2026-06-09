import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useContext } from "react";
import { TasksContext } from "../contexts/TasksContext";



export default function Add({ handleChange }) {
  const [task, setTask] = useState("");
  let { tasks } = useContext(TasksContext);

  
  function handleAdd() {
    let newTask = { id: uuidv4(), content: task, isCompleted: false };
    
      handleChange(newTask);
      setTask("");
      localStorage.setItem('todos',JSON.stringify([...tasks,newTask]));
    
  }
  return (
    <Stack spacing={1} direction={"row"} sx={{ width: "95%" }}>
      <TextField
        label="Task Title"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        sx={{ flex: 1 }}
      ></TextField>
      <Button variant="contained" disabled={task.length === 0} color="primary" onClick={handleAdd}>
        Add New Task
      </Button>
    </Stack>
  );
}
