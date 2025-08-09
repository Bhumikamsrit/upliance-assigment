import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Field } from '../types'
import { v4 as uuid } from 'uuid'

interface BuilderState {
  fields: Field[]
}

const initialState: BuilderState = { fields: [] }

const slice = createSlice({
  name: 'builder',
  initialState,
  reducers: {
    setFields(state, action: PayloadAction<Field[]>) {
      state.fields = action.payload
    },
    addField(state, action: PayloadAction<Partial<Field>>) {
      const f: Field = {
        id: uuid(),
        type: action.payload.type || 'text',
        label: action.payload.label || 'Untitled',
        required: action.payload.required || false,
        defaultValue: action.payload.defaultValue || '',
        options: action.payload.options || [],
        validations: action.payload.validations || [],
        derived: action.payload.derived || null
      }
      state.fields.push(f)
    },
    updateField(state, action: PayloadAction<Field>) {
      state.fields = state.fields.map(f => f.id === action.payload.id ? action.payload : f)
    },
    deleteField(state, action: PayloadAction<string>) {
      state.fields = state.fields.filter(f => f.id !== action.payload)
    },
    reorderFields(state, action: PayloadAction<Field[]>) {
      state.fields = action.payload
    },
    resetBuilder(state) {
      state.fields = []
    }
  }
})

export const { addField, updateField, deleteField, reorderFields, setFields, resetBuilder } = slice.actions
export default slice.reducer
