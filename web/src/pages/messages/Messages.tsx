import { useState } from 'react'
import { Button, Typography, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, ToggleButtonGroup, ToggleButton, Chip, List, ListItem, ListItemText, Autocomplete } from '@mui/material'
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import dayjs, { Dayjs } from 'dayjs'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useContacts } from '../../hooks/useContacts'
import { useMessages } from '../../hooks/useMessages'
import { addMessage, updateMessage, deleteMessage } from '../../services/messages'
import { Contact, Message, MessageStatus } from '../../types'

export const MessagesPage = () => {
  const { connectionId } = useParams<{ connectionId: string }>()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [filter, setFilter] = useState<MessageStatus | 'all'>('all')
  const { contacts } = useContacts(user?.uid ?? null, connectionId ?? null)
  const { messages } = useMessages(user?.uid ?? null, connectionId ?? null, filter === 'all' ? undefined : filter)

  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Message | null>(null)
  const [body, setBody] = useState('')
  const [selectedContacts, setSelectedContacts] = useState<Contact[]>([])
  const [scheduledAt, setScheduledAt] = useState<Dayjs | null>(null)

  const openCreate = () => {
    setEditing(null); setBody(''); setSelectedContacts([]); setScheduledAt(null); setOpen(true)
  }
  const openEdit = (m: Message) => {
    setEditing(m)
    setBody(m.body)
    setSelectedContacts(contacts.filter((c) => m.contactIds.includes(c.id)))
    setScheduledAt(m.scheduledAt ? dayjs(m.scheduledAt) : null)
    setOpen(true)
  }
  const handleClose = () => setOpen(false)

  const handleSave = async () => {
    if (!user || !connectionId || !body.trim() || selectedContacts.length === 0) return
    const status: MessageStatus = scheduledAt && scheduledAt.isAfter(dayjs()) ? 'scheduled' : 'sent'
    if (editing) {
      await updateMessage(editing.id, {
        body: body.trim(),
        contactIds: selectedContacts.map((c) => c.id),
        scheduledAt: scheduledAt ? scheduledAt.valueOf() : null,
        status,
      })
    } else {
      await addMessage({
        userId: user.uid,
        connectionId,
        contactIds: selectedContacts.map((c) => c.id),
        body: body.trim(),
        status,
        scheduledAt: scheduledAt ? scheduledAt.valueOf() : null,
      })
    }
    setOpen(false)
  }

  const getContactNames = (ids: string[]) =>
    ids.map((id) => contacts.find((c) => c.id === id)?.name ?? id).join(', ')

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="p-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <IconButton onClick={() => navigate(-1)}><ArrowBackIcon /></IconButton>
          <Typography variant="h5" className="font-bold flex-1">Mensagens</Typography>
          <Button variant="contained" onClick={openCreate}>Nova Mensagem</Button>
        </div>

        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={(_, v) => v && setFilter(v)}
          className="mb-4"
          size="small"
        >
          <ToggleButton value="all">Todas</ToggleButton>
          <ToggleButton value="sent">Enviadas</ToggleButton>
          <ToggleButton value="scheduled">Agendadas</ToggleButton>
        </ToggleButtonGroup>

        <List>
          {messages.map((m) => (
            <ListItem
              key={m.id}
              className="border rounded mb-2"
              secondaryAction={
                <>
                  <IconButton onClick={() => openEdit(m)}><EditIcon /></IconButton>
                  <IconButton onClick={() => deleteMessage(m.id)}><DeleteIcon /></IconButton>
                </>
              }
            >
              <ListItemText
                primary={
                  <span className="flex items-center gap-2">
                    {m.body}
                    <Chip
                      label={m.status === 'sent' ? 'Enviada' : 'Agendada'}
                      color={m.status === 'sent' ? 'success' : 'warning'}
                      size="small"
                    />
                  </span>
                }
                secondary={
                  <>
                    <span>Para: {getContactNames(m.contactIds)}</span>
                    {m.scheduledAt && <span> · Agendada: {dayjs(m.scheduledAt).format('DD/MM/YYYY HH:mm')}</span>}
                  </>
                }
              />
            </ListItem>
          ))}
        </List>

        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
          <DialogTitle>{editing ? 'Editar Mensagem' : 'Nova Mensagem'}</DialogTitle>
          <DialogContent className="flex flex-col gap-4 pt-4">
            <Autocomplete
              multiple
              options={contacts}
              getOptionLabel={(c) => c.name}
              value={selectedContacts}
              onChange={(_, v) => setSelectedContacts(v)}
              renderInput={(params) => <TextField {...params} label="Contatos" />}
            />
            <TextField
              label="Mensagem"
              multiline
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              fullWidth
            />
            <DateTimePicker
              label="Agendar para (opcional)"
              value={scheduledAt}
              onChange={(v) => setScheduledAt(v)}
              slotProps={{ textField: { fullWidth: true } }}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancelar</Button>
            <Button onClick={handleSave} variant="contained">Salvar</Button>
          </DialogActions>
        </Dialog>
      </div>
    </LocalizationProvider>
  )
}