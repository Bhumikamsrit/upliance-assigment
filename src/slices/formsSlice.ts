import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { FormSchema } from '../types'

interface FormsState {
  forms: FormSchema[]
}

const load = (): FormSchema[] => {
  try {
    const s = localStorage.getItem('forms_v1')
    if (!s) return []
    return JSON.parse(s)
  } catch {
    return []
  }
}

const initialState: FormsState = { forms: load() }

const slice = createSlice({
  name: 'forms',
  initialState,
  reducers: {
    addForm(state, action: PayloadAction<FormSchema>) {
      state.forms.unshift(action.payload)
      localStorage.setItem('forms_v1', JSON.stringify(state.forms))
    },
    deleteForm(state, action: PayloadAction<string>) {
      state.forms = state.forms.filter(f => f.id !== action.payload)
      localStorage.setItem('forms_v1', JSON.stringify(state.forms))
    },
    setForms(state, action: PayloadAction<FormSchema[]>) {
      state.forms = action.payload
      localStorage.setItem('forms_v1', JSON.stringify(state.forms))
    }
  }
})

export const { addForm, deleteForm, setForms } = slice.actions
export default slice.reducer
