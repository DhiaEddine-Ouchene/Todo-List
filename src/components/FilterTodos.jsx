
import ToggleButton, { toggleButtonClasses } from '@mui/material/ToggleButton';
import ToggleButtonGroup, {
  toggleButtonGroupClasses,
} from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { pink } from '@mui/material/colors';
export default function FilterTodos({handleFilter , option}) {
  const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  gap: '2rem',
  [`& .${toggleButtonGroupClasses.firstButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopRightRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomRightRadius: (theme.vars || theme).shape.borderRadius,
    },
  [`& .${toggleButtonGroupClasses.lastButton}, & .${toggleButtonGroupClasses.middleButton}`]:
    {
      borderTopLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderBottomLeftRadius: (theme.vars || theme).shape.borderRadius,
      borderLeft: `1px solid ${(theme.vars || theme).palette.divider}`,
    },
  [`& .${toggleButtonGroupClasses.lastButton}.${toggleButtonClasses.disabled}, & .${toggleButtonGroupClasses.middleButton}.${toggleButtonClasses.disabled}`]:
    {
      borderLeft: `1px solid ${(theme.vars || theme).palette.action.disabledBackground}`,
    },
  [`& .${toggleButtonClasses.root}.${toggleButtonClasses.selected}`]: {
    backgroundColor: pink[100],
    color: '#fff',
    '&:hover': {
      backgroundColor: pink[400],
    },
  },
}))


  // function handleAll(){
  //   handleFilter(tasks)
  // } ;
  // function handleDone(){
  //   let completedTasks = tasks.filter(t=>t.isCompleted===true) ;
  //   handleFilter(completedTasks) ;
  // }
  // function handleNotDone(){
  //   let notCompletedTasks = tasks.filter(t=>t.isCompleted===false) ;
  //   handleFilter(notCompletedTasks) ;
  // }
  return (
    // <Stack spacing={2} direction="row">
    //   <Button variant="outlined" onClick={handleAll}>All</Button>
    //   <Button variant="outlined" onClick={handleDone} >Done</Button>
    //   <Button variant="outlined" onClick={handleNotDone}>Not Done</Button>
    // </Stack>
      <StyledToggleButtonGroup
      value={option}
      exclusive
      onChange={(e,newValue)=>{handleFilter(newValue)}}
      aria-label="text alignment"
    >
      <ToggleButton value="All" aria-label="left aligned" >
        <Typography color='primary'>
            All
        </Typography>
      </ToggleButton>
      <ToggleButton value="Done" aria-label="centered" >
          <Typography color='primary'>
            Done
        </Typography>
      </ToggleButton>
      <ToggleButton value="Not-Done" aria-label="right aligned" >
        <Typography color='primary'>
            Not Done
        </Typography>
      </ToggleButton>
    </StyledToggleButtonGroup>
  );
}
