import './App.css';
import TodoPage from './components/TodoPage';
import { createTheme , ThemeProvider } from '@mui/material/styles';
import {pink , indigo , grey} from '@mui/material/colors'
let theme = createTheme({
  palette:{
    primary:{
      main:pink[900]
    },
    secondary:{
      main:indigo[900]
    } 
     },
     typography:{
      fontFamily:['SpaceGrotesk']
     }
})

function App() {
  return (
    <ThemeProvider theme={theme}>
    <div className="App">
     <TodoPage></TodoPage>
    </div>
    </ThemeProvider>
  );
}

export default App;
