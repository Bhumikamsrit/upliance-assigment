import React, { useState, useEffect } from 'react'
import { TextField, Box, Switch, FormControlLabel, Button, Chip, Stack, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../hooks'
import { Field } from '../types'
import { updateField, addField } from '../slices/builderSlice'

export default function FieldEditor(){
  const fields = useAppSelector(s => s.builder.fields)
  const dispatch = useAppDispatch()
  const [selectedId, setSelectedId] = useState<string | null>(fields[0]?.id || null)
  const [local, setLocal] = useState<Field | null>(null)

  useEffect(()=>{
    setSelectedId(fields[0]?.id || null)
  }, [fields.length])

  useEffect(()=>{
    const f = fields.find(x=>x.id===selectedId) || null
    setLocal(f ? JSON.parse(JSON.stringify(f)) : null)
  }, [selectedId, fields])

  // if no field selected, show message
  if (!local) return <Typography color="text.secondary">Select a field from the left list to edit its properties.</Typography>

  function commit(){
    dispatch(updateField(local))
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap:2 }}>
      <TextField label="Label" value={local.label} onChange={e=>setLocal({...local, label: e.target.value})} />
      <FormControlLabel control={<Switch checked={!!local.required} onChange={e=>setLocal({...local, required: e.target.checked})} />} label="Required" />
      <TextField label="Default value" value={local.defaultValue ?? ''} onChange={e=>setLocal({...local, defaultValue: e.target.value})} />
      {(local.type === 'select' || local.type === 'radio' || local.type === 'checkbox') && (
        <TextField label="Options (comma separated)" value={(local.options || []).join(',')} onChange={e=>setLocal({...local, options: e.target.value.split(',').map(s=>s.trim())})} />
      )}
      <TextField label="Validations (comma: notEmpty|minLength:3|maxLength:10|email|password)" value={(local.validations||[]).map(v=>v.type + (v.value? ':'+v.value : '')).join(',')} onChange={e=>{
        const arr = e.target.value.split(',').map(s=>s.trim()).filter(Boolean)
        const val = arr.map(r=>{
          const [t, v] = r.split(':')
          return { type: t as any, value: v? Number(v) : undefined }
        })
        setLocal({...local, validations: val})
      }} />
      <Box>
        <Typography variant="subtitle2">Derived field (optional)</Typography>
        <TextField label="Parents (comma-separated ids)" value={local.derived?.parentIds?.join(',')||''} onChange={e=>setLocal({...local, derived: {...local.derived, parentIds: e.target.value.split(',').map(s=>s.trim()).filter(Boolean)}} as any)} />
        <TextField label="Formula (use {{fieldId}} placeholders)" value={local.derived?.formula||''} onChange={e=>setLocal({...local, derived: {...local.derived, formula: e.target.value}} as any)} />
      </Box>
      <Button variant="contained" onClick={commit}>Save Field</Button>
    </Box>
  )
}
