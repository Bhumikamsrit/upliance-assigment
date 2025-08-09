import React, { useState } from 'react'
import { Box, Grid, Paper, Button, TextField, MenuItem, Switch, FormControlLabel, List, ListItem, IconButton, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../hooks'
import { addField, updateField, deleteField, reorderFields, setFields } from '../slices/builderSlice'
import { Field, FieldType } from '../types'
import FieldEditor from '../widgets/FieldEditor'
import FieldList from '../widgets/FieldList'
import { v4 as uuid } from 'uuid'
import SaveIcon from '@mui/icons-material/Save'
import { addForm } from '../slices/formsSlice'
import { useNavigate } from 'react-router-dom'

export default function CreateForm(){
  const fields = useAppSelector(s => s.builder.fields)
  const dispatch = useAppDispatch()
  const [formName, setFormName] = useState('')
  const navigate = useNavigate()

  function handleAdd(type: FieldType){
    dispatch(addField({ type }))
  }

  function handleSave(){
    if (!formName.trim()){
      alert('Please enter a form name before saving.')
      return
    }
    const id = uuid()
    const schema = {
      id,
      name: formName,
      createdAt: new Date().toISOString(),
      fields
    }
    dispatch(addForm(schema))
    dispatch(setFields([]))
    setFormName('')
    alert('Form saved!')
    navigate('/myforms')
  }

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={4}>
        <Paper sx={{ p:2 }}>
          <Typography variant="h6">Add field</Typography>
          <Box sx={{ display: 'flex', gap:1, flexWrap: 'wrap', mt:1 }}>
            {['text','number','textarea','select','radio','checkbox','date'].map(t => (
              <Button key={t} variant="outlined" onClick={() => handleAdd(t as FieldType)}>{t}</Button>
            ))}
          </Box>

          <Box sx={{ mt:3 }}>
            <Typography variant="subtitle1">Fields</Typography>
            <FieldList fields={fields} onDelete={(id)=>dispatch(deleteField(id))} onSelect={(f)=>{/*noop*/}} />
          </Box>

          <Box sx={{ mt:2 }}>
            <TextField label="Form name" value={formName} onChange={e=>setFormName(e.target.value)} fullWidth />
            <Button startIcon={<SaveIcon />} variant="contained" sx={{ mt:1 }} onClick={handleSave}>Save Form</Button>
          </Box>
        </Paper>
      </Grid>
      <Grid item xs={12} md={8}>
        <Paper sx={{ p:2 }}>
          <Typography variant="h6">Field editor</Typography>
          <FieldEditor />
        </Paper>
      </Grid>
    </Grid>
  )
}
