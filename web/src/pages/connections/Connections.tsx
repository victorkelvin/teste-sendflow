import { useState } from 'react'
import { Button, Typography, List, ListItem, ListItemText, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useConnections } from '../../hooks/useConnections'
import { addConnection, updateConnection, deleteConnection } from '../../services/connections'
import { Connection } from '../../types'

export const ConnectionsPage = () => {
  const { user } = useAuth()
  const { connections } = useConnections(user?.uid ?? null)
  const navigate = useNavigate()

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Connection | null>(null)
  const [name, setName] = useState('')

  const openCreate = () => { setEditing(null); setName(''); setOpen(true) }
  const openEdit = (c: Connection) => { setEditing(c); setName(c.name); setOpen(true) }
  const handleClose = () => setOpen(false)

  const handleSave = async () => {
    if (!user || !name.trim()) return
    if (editing) {
      await updateConnection(editing.id, name.trim())
    } else {
      await addConnection(user.uid, name.trim())
    }
    setOpen(false)
  }

  const handleDelete = (id: string) => deleteConnection(id)

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <Typography variant="h5" className="font-bold">Conexões</Typography>
        <Button variant="contained" onClick={openCreate}>Nova Conexão</Button>
      </div>

      <List>
        {connections.map((c) => (
          <ListItem
            key={c.id}
            className="border rounded mb-2 cursor-pointer hover:bg-gray-50"
            onClick={() => navigate(`/connections/${c.id}/contacts`)}
            secondaryAction={
              <>
                <IconButton onClick={(e) => { e.stopPropagation(); openEdit(c) }}><EditIcon /></IconButton>
                <IconButton onClick={(e) => { e.stopPropagation(); handleDelete(c.id) }}><DeleteIcon /></IconButton>
              </>
            }
          >
            <ListItemText primary={c.name} />
          </ListItem>
        ))}
      </List>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
        <DialogTitle>{editing ? 'Editar Conexão' : 'Nova Conexão'}</DialogTitle>
        <DialogContent>
          <TextField
            label="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            autoFocus
            className="mt-2"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">Salvar</Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}