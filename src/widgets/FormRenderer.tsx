import React, { useState, useEffect } from 'react'
import { Field } from '../types'
import { Box, TextField, Checkbox, FormControlLabel, Button, RadioGroup, Radio, Select, MenuItem, FormHelperText } from '@mui/material'
import { evalFormula } from '../utils/derived'

export default function FormRenderer({ fields }: { fields: Field[] }){
  const initVals: Record<string, any> = {}
  fields.forEach(f => { initVals[f.id] = f.defaultValue ?? '' })
  const [values, setValues] = useState<Record<string, any>>(initVals)
  const [errors, setErrors] = useState<Record<string,string>>({})

  useEffect(()=>{
    // recompute derived fields when parents change
    fields.forEach(f => {
      if (f.derived){
        const val = evalFormula(f.derived.formula, values)
        setValues(prev => ({ ...prev, [f.id]: val }))
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(values)])

  function validate(): boolean {
    const err: Record<string,string> = {}
    fields.forEach(f => {
      const v = values[f.id]
      if (f.required && (v === '' || v === null || v === undefined || (Array.isArray(v) && v.length===0))) {
        err[f.id] = 'Required'
        return
      }
      (f.validations || []).forEach(val => {
        if (val.type === 'notEmpty' && (v === '' || v === null)) err[f.id] = val.message || 'Can not be empty'
        if (val.type === 'minLength' && typeof v === 'string' && v.length < (val.value||0)) err[f.id] = val.message || 'Too short'
        if (val.type === 'maxLength' && typeof v === 'string' && v.length > (val.value||Infinity)) err[f.id] = val.message || 'Too long'
        if (val.type === 'email' && typeof v === 'string' && !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(v)) err[f.id] = val.message || 'Invalid email'
        if (val.type === 'password' && typeof v === 'string' && !/(?=.*\d).{8,}/.test(v)) err[f.id] = val.message || 'Password must be 8+ and include a number'
      })
    })
    setErrors(err)
    return Object.keys(err).length === 0
  }

  function handleSubmit(){
    if (validate()){
      alert('Form is valid! Values: ' + JSON.stringify(values))
    } else {
      alert('Validation errors — check the form.')
    }
  }

  function renderField(f: Field){
    const err = errors[f.id]
    const common = { fullWidth: true, margin: 'normal' as any, value: values[f.id] ?? '', onChange: (e:any)=>setValues(prev=>({ ...prev, [f.id]: e.target.value })) }
    switch(f.type){
      case 'text': return <TextField label={f.label} {...common} helperText={err} error={!!err} />
      case 'number': return <TextField label={f.label} type="number" {...common} helperText={err} error={!!err} />
      case 'textarea': return <TextField label={f.label} multiline rows={4} {...common} helperText={err} error={!!err} />
      case 'select': return (
        <>
          <Select {...common} value={values[f.id] ?? ''}>
            <MenuItem value="">Select</MenuItem>
            {(f.options||[]).map(o=> <MenuItem key={o} value={o}>{o}</MenuItem>)}
          </Select>
          {err && <FormHelperText error>{err}</FormHelperText>}
        </>
      )
      case 'radio': return (
        <>
          <RadioGroup value={values[f.id] ?? ''} onChange={(e)=>setValues(prev=>({ ...prev, [f.id]: e.target.value }))}>
            {(f.options||[]).map(o=> <FormControlLabel key={o} value={o} control={<Radio/>} label={o} />)}
          </RadioGroup>
          {err && <FormHelperText error>{err}</FormHelperText>}
        </>
      )
      case 'checkbox': return (
        <FormControlLabel control={<Checkbox checked={!!values[f.id]} onChange={e=>setValues(prev=>({ ...prev, [f.id]: e.target.checked }))} />} label={f.label} />
      )
      case 'date': return <TextField type="date" label={f.label} InputLabelProps={{ shrink: true }} {...common} />
      default: return null
    }
  }

  return (
    <Box component="form" noValidate>
      {fields.map(f => <div key={f.id}>{renderField(f)}</div>)}
      <Button variant="contained" sx={{ mt:2 }} onClick={handleSubmit}>Submit</Button>
    </Box>
  )
}
