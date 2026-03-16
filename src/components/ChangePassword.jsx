import { Box, Button, TextField } from '@mui/material'
import React, { useCallback, useReducer } from 'react'

const initialState = {
  oldPassword: '',
  newPassword: '',
  retypePassword: '',
}

const reducer = (state, action) => {
  return { ...state, [action.field]: action.payload }
}

const ChangePassword = () => {
  const [state, dispatch] = useReducer(reducer, initialState)

  const handleChange = useCallback((field) => (e) => {
    dispatch({ field, payload: e.target.value })
  }, [])

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    if (state.newPassword !== state.retypePassword) {
      console.log('Passwords do not match')
      return
    }
    console.log('Change password', state)
  }, [state])

  return (
    <Box sx={{
      display: 'flex', flexDirection: 'column', gap: 2, width: '300px',
      border: '1px solid black', padding: 4, borderRadius: 2,
      boxShadow: '0px 0px 10px rgba(0,0,0,0.1), 0px 0px 5px rgba(0,0,0,0.1)'
    }}>
      <TextField variant='filled' label='Old Password' type='password'
        value={state.oldPassword} onChange={handleChange('oldPassword')} />
      <TextField variant='standard' label='New Password' type='password'
        value={state.newPassword} onChange={handleChange('newPassword')} />
      <TextField variant='outlined' label='Retype Password' type='password'
        value={state.retypePassword} onChange={handleChange('retypePassword')} />
      <Button variant='contained' color='primary'
        sx={{ marginTop: 2, backgroundColor: '#1976d2', '&:hover': { backgroundColor: '#1565c0', width: 'fit-content', alignSelf: 'center' } }}
        onClick={handleSubmit}>
        Change Password
      </Button>
    </Box>
  )
}

export default ChangePassword