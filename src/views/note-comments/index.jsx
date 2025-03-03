import React, { useState } from 'react'
import { TextField, Button, Paper, CardHeader, Card, Divider, CardContent, Typography, Box } from '@mui/material'
import { format } from 'date-fns'

const NoteComponent = () => {
  const [note, setNote] = useState('')
  const [notes, setNotes] = useState([])

  // Handler for note input
  const handleNoteChange = e => {
    setNote(e.target.value)
  }

  // Create a new note with date and time
  const createNote = e => {
    if (e.key === 'Enter' && note.trim() !== '') {
      const newNote = {
        text: note,
        timestamp: format(new Date(), 'yyyy-MM-dd HH:mm:ss')
      }
      setNotes([newNote, ...notes])
      setNote('') // Clear the input field after submitting
    }
  }

  return (
    <Card>
      <CardHeader
        sx={{ padding: '8px', backgroundColor: '#F3F4F6' }}
        title={
          <Typography variant='h6' sx={{ color: 'black' }}>
            Notes/Comments
          </Typography>
        }
      />
      <Divider />
      <CardContent>
        <div className='space-y-4'>
          <div className='mb-4'>
            <TextField
              label='Write a note'
              multiline
              fullWidth
              value={note}
              onChange={handleNoteChange}
              onKeyDown={createNote}
              variant='outlined'
              rows={2}
              className='shadow-md'
            />
          </div>

          {/* Render the list of notes */}
          <div className='space-y-2'>
            {notes.map((note, index) => (
              <Paper
                key={index}
                className='p-3 shadow-md space-y-2'
                sx={{ display: 'flex', flexDirection: 'column', backgroundColor: '#f7f7f7' }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant='body1' sx={{ fontWeight: 'bold', flex: 1 }}>
                    {note.text}
                  </Typography>
                  <Typography variant='body2' sx={{ color: 'gray', marginLeft: '8px' }}>
                    {note.timestamp}
                  </Typography>
                </Box>
              </Paper>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default NoteComponent
