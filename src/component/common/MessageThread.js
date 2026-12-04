import React, { useState } from 'react'
import { formatDateTime } from 'utils/format'
import { errorToast } from 'utils/toastMessage'

// Conversation on an enquiry. `viewer` is 'admin' or 'customer'.
// Staff can tick "internal note": those are never shown to the customer.
const MessageThread = ({ messages = [], viewer, onSend, allowInternal = false, disabled = false }) => {
  const [text, setText] = useState('')
  const [internal, setInternal] = useState(false)
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setBusy(true)
    try {
      await onSend(text.trim(), internal)
      setText('')
      setInternal(false)
    } catch (err) {
      errorToast(err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <div className="thread">
        {!messages.length && <p className="text-muted small text-center my-4">No messages yet.</p>}
        {messages.map((m) => (
          <div key={m._id} className={`bubble-row ${m.senderType === viewer ? 'mine' : 'theirs'}`}>
            <div className={`bubble${m.internal ? ' internal' : ''}`}>
              <div className="bubble-meta">
                <strong>{m.senderName}</strong>
                {m.internal && <span className="badge text-bg-warning ms-2">Internal note</span>}
                <span className="ms-2">{formatDateTime(m.createdAt)}</span>
              </div>
              <div className="bubble-text">{m.message}</div>
            </div>
          </div>
        ))}
      </div>
      {!disabled && (
        <form onSubmit={submit} className="mt-3">
          <textarea className="form-control mb-2" rows="3" placeholder={internal ? 'Write a note for your team...' : 'Write a message...'} value={text} onChange={(e) => setText(e.target.value)} maxLength={3000} aria-label="Message" />
          <div className="d-flex align-items-center justify-content-between">
            {allowInternal ? (
              <label className="form-check small mb-0">
                <input type="checkbox" className="form-check-input" checked={internal} onChange={(e) => setInternal(e.target.checked)} />
                <span className="form-check-label">Internal note (customer will not see it)</span>
              </label>
            ) : <span />}
            <button className="btn btn-primary" disabled={busy || !text.trim()}>{busy ? 'Sending...' : internal ? 'Add note' : 'Send'}</button>
          </div>
        </form>
      )}
    </div>
  )
}

export default MessageThread
