import "../App.css";
import Stack from "@mui/material/Stack";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import DoneIcon from '@mui/icons-material/Done';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { green , red , blue  } from "@mui/material/colors";
import { useState } from "react";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

export default function Todo({ todo , children , handlers }) {
    const [open , setOpen] = useState(false) ;
    const [updateDialog , setUpdateDialog] = useState(false);
    const [updateText , setUpdateText] = useState(todo.content) ; 
    function handleClose(){
        setOpen(false)
    }
    function handleDeleteConfirm(){
        setOpen(false);
        handlers.handleDelete(todo.id) ;
    }
    function handleUpadateClose(){
        setUpdateDialog(false);
    }

    function handleUpdateAgree(){
        handlers.handleUpdate(todo.id,updateText) ;
        handleUpadateClose() ;
    }

  return (

    <div className="todo-box" >
      <div style={{textDecoration:todo.isCompleted ? 'line-through' : 'none'}} >{children}</div>
      <div>
        <Stack direction="row" spacing={2}>
          <Avatar className="icon"  sx={{ bgcolor: todo.isCompleted ? green[500] : "white",width:'35px' , height:'35px',  border:'2px solid' , borderColor:green[500] }}>
            <Button onClick={()=>{handlers.handleDone(todo.id)} } ><DoneIcon sx={{color : todo.isCompleted ? 'white' :green[500]  }}></DoneIcon></Button>
          </Avatar>
          <Avatar className="icon" sx={{ bgcolor: 'white' ,width:'35px' , height:'35px', border:'2px solid' , borderColor:blue[500]  }}>
            <Button onClick={()=>setUpdateDialog(true)} ><EditOutlinedIcon sx={{color:blue[500]}}></EditOutlinedIcon></Button>
          </Avatar>
          <Avatar className="icon" onClick={()=>{setOpen(true) ; }} sx={{ bgcolor: 'white' ,width:'35px' , height:'35px', border:'2px solid' , borderColor:red[500]  }}>
            <Button><DeleteOutlineOutlinedIcon sx={{color:red[500]}}></DeleteOutlineOutlinedIcon></Button>
          </Avatar>
        </Stack>
      </div>
      {/* === Delete Dialog === */}
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Delete this Task ?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Are you sure you want to delete this Task ?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} autoFocus>
            Disagree
          </Button>
          <Button onClick={handleDeleteConfirm}>Agree</Button>
        </DialogActions>
      </Dialog>
      {/* Update Dialog */}
         <Dialog open={updateDialog} onClose={handleUpadateClose}>
        <DialogTitle>Update</DialogTitle>
        <DialogContent>
          <DialogContentText>
            To update the task , write it the new above
          </DialogContentText>
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              label="New Task"
              type="text"
              fullWidth
              variant="standard"
              value={updateText}
              onChange={(e)=>setUpdateText(e.target.value)}
            />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpadateClose}>Cancel</Button>
          <Button onClick={handleUpdateAgree} >
            Modify
          </Button>
        </DialogActions>
      </Dialog>
      {/* Update Dialog */}
    </div>
  );
}
