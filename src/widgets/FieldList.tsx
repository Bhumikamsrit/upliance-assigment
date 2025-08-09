import React from 'react'
import { List, ListItem, ListItemText, IconButton } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import { Field } from '../types'
import { useAppDispatch } from '../hooks'
import { setFields } from '../slices/builderSlice'

export default function FieldList({ fields, onDelete, onSelect }: { fields: Field[], onDelete: (id:string)=>void, onSelect: (f:Field)=>void }){
  const dispatch = useAppDispatch()
  return (
    <List dense>
      {fields.map(f => (
        <ListItem key={f.id}
          secondaryAction={
            <>
              <IconButton edge="end" aria-label="delete" onClick={()=>onDelete(f.id)}><DeleteIcon/></IconButton>
            </>
          }>
          <ListItemText primary={f.label} secondary={f.type} onClick={()=>onSelect(f)} />
        </ListItem>
      ))}
    </List>
  )
}
