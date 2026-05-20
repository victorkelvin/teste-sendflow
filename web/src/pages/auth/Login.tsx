import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { TextField, Button, Box, Typography, Paper } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'

export const LoginPage = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate('/')
    } catch {
      setError('E-mail ou senha inválidos.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Paper className="p-8 w-full max-w-sm">
        <Typography variant="h5" className="mb-6 font-bold text-center">Entrar</Typography>
        <Box component="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required fullWidth />
          <TextField label="Senha" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth />
          {error && <Typography color="error" variant="body2">{error}</Typography>}
          <Button type="submit" variant="contained" fullWidth>Entrar</Button>
          <Typography variant="body2" className="text-center">
            Não tem conta? <Link to="/register">Cadastre-se</Link>
          </Typography>
        </Box>
      </Paper>
    </div>
  )
}