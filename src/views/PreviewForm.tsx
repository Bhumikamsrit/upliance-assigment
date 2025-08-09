import React, { useMemo, useState } from 'react'
import { Paper, Box, Button, TextField, Typography, MenuItem } from '@mui/material'
import { useAppSelector } from '../hooks'
import FormRenderer from '../widgets/FormRenderer'

export default function PreviewForm(){
  const fields = useAppSelector(s => s.builder.fields)
  const [showJson, setShowJson] = useState(false)

  return (
    <Paper sx={{ p:2 }}>
      <Typography variant="h6">Preview</Typography>
      {fields.length === 0 ? <Typography color="text.secondary">No fields in the current builder. Add fields on /create or open a saved form from My Forms.</Typography> : (
        <FormRenderer fields={fields} />
      )}
      <Button sx={{ mt:2 }} variant="outlined" onClick={()=>setShowJson(s=>!s)}>{showJson? 'Hide' : 'Show'} schema</Button>
      {showJson && <pre>{JSON.stringify(fields, null, 2)}</pre>}
    </Paper>
  )
}
