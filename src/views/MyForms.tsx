import React from 'react'
import { useAppSelector, useAppDispatch } from '../hooks'
import { List, ListItem, ListItemText, IconButton, Paper, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import { deleteForm, setForms } from '../slices/formsSlice'
import { useNavigate } from 'react-router-dom'
import { setFields } from '../slices/builderSlice'

export default function MyForms(){
  const forms = useAppSelector(s => s.forms.forms)
  const dispatch = useAppDispatch()
  const nav = useNavigate()

  function openForm(formId: string){
    const f = forms.find(x=>x.id===formId)
    if (!f) return
    dispatch(setFields(f.fields))
    nav('/preview')
  }

  function removeForm(id: string){
    if (!confirm('Delete this form?')) return
    dispatch(deleteForm(id))
  }

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6">My Forms</Typography>
      {forms.length===0 ? <Typography color="text.secondary">No saved forms</Typography> : (
        <List>
          {forms.map(f => (
            <ListItem key={f.id} secondaryAction={<IconButton onClick={()=>removeForm(f.id)}><DeleteIcon/></IconButton>} button onClick={()=>openForm(f.id)}>
              <ListItemText primary={f.name} secondary={new Date(f.createdAt).toLocaleString()} />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  )
}
