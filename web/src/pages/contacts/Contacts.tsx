import { useState } from 'react'
import { Button, Typography, List, ListItem, ListItemText, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useContacts } from '../../hooks/useContacts'
import { addContact, updateContact, deleteContact } from '../../services/contacts'
import { Contact } from '../../types'

export const ContactsPage = () => {
  const { connectionId } = useParams<{ connectionId: string }>()
  const { user } = useAuth()
  const { contacts } = useContacts(user?.uid ?? null, connectionId ?? null)
  const navigate = useNavigate()

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Contact | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')

  const openCreate = () => { setEditing(null); setName(''); setPhone(''); setOpen(true) }
  const openEdit = (c: Contact) => { setEditing(c); setName(c.name); setPhone(c.phone); setOpen(true) }
  const handleClose = () => setOpen(false)

  const handleSave = async () => {
    if (!user || !connectionId || !name.trim() || !phone.trim()) return
    if (editing) {
      await updateContact(editing.id, { name: name.trim(), phone: phone.trim() })
    } else {
      await addContact(user.uid, connectionId, name.trim(), phone.trim())
    }
    setOpen(false)
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <IconButton onClick={() => navigate('/')}><ArrowBackIcon /></IconButton>
        <Typography variant="h5" className="font-bold flex-1">Contatos</Typography>
        <Button variant="contained" onClick={openCreate}>Novo Contato</Button>
        <Button variant="outlined" onClick={() => navigate(`/connections/${connectionId}/messages`)}>
          Mensagens
        </Button>
      </div>

      <List>
        {contacts.map((c) => (
          <ListItem
            key={c.id}
            className="border rounded mb-2"
            secondaryAction={
              <>
                <IconButton onClick={() => openEdit(c)}><EditIcon /></IconButton>
                <IconButton onClick={() => deleteContact(c.id)}><DeleteIcon /></IconButton>
              </>
            }
          >
            <ListItemText primary={c.name} secondary={c.phone} />
          </ListItem>
        ))}
      </List>

      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
        <DialogTitle>{editing ? 'Editar Contato' : 'Novo Contato'}</DialogTitle>
        <DialogContent className="flex flex-col gap-4 pt-4">
          <TextField label="Nome" value={name} onChange={(e) => setName(e.target.value)} fullWidth autoFocus />
          <TextField label="Telefone" value={phone} onChange={(e) => setPhone(e.target.value)} fullWidth />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancelar</Button>
          <Button onClick={handleSave} variant="contained">Salvar</Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}