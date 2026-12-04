import React, { useState } from 'react'
import Modal from './Modal'

// <ConfirmModal title="Delete?" message="..." confirmLabel="Delete" danger onConfirm={async () => ...} onClose={...} />
const ConfirmModal = ({ title, message, confirmLabel = 'Confirm', danger = false, onConfirm, onClose }) => {
  const [busy, setBusy] = useState(false)
  const confirm = async () => {
    setBusy(true)
    try {
      await onConfirm()
      onClose()
    } finally {
      setBusy(false)
    }
  }
  return (
    <Modal
      title={title}
      onClose={onClose}
      busy={busy}
      footer={
        <>
          <button className="btn btn-light" onClick={onClose} disabled={busy}>Cancel</button>
          <button className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`} onClick={confirm} disabled={busy}>
            {busy ? 'Please wait...' : confirmLabel}
          </button>
        </>
      }
    >
      <p className="mb-0">{message}</p>
    </Modal>
  )
}

export default ConfirmModal
