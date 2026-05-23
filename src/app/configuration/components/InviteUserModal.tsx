import { useState, type FormEvent } from 'react'
import { roleLabels, type UserRole } from '../../../data/mocks/configuration'
import '../ConfigurationPage.css'
import { Modal } from './Modal'
import './InviteUserModal.css'

type InviteUserModalProps = {
  open: boolean
  onClose: () => void
  onInvited?: (email: string) => void
}

const departments = [
  'Commercial',
  'Technique',
  'RH',
  'Finance',
  'Marketing',
  'Projets',
]

export function InviteUserModal({ open, onClose, onInvited }: InviteUserModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [role, setRole] = useState<UserRole>('collaborateur')
  const [department, setDepartment] = useState('Commercial')
  const [jobTitle, setJobTitle] = useState('')

  const reset = () => {
    setSubmitted(false)
    setEmail('')
    setFirstName('')
    setLastName('')
    setRole('collaborateur')
    setDepartment('Commercial')
    setJobTitle('')
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    onInvited?.(email)
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Inviter un utilisateur"
      subtitle="Un email d'activation sera envoyé (lien valide 72 h)"
      footer={
        submitted ? (
          <button
            type="button"
            className="config-page__btn config-page__btn--primary"
            onClick={handleClose}
          >
            Fermer
          </button>
        ) : (
          <>
            <button
              type="button"
              className="config-page__btn config-page__btn--ghost"
              onClick={handleClose}
            >
              Annuler
            </button>
            <button
              type="submit"
              form="invite-user-form"
              className="config-page__btn config-page__btn--primary"
            >
              Envoyer l&apos;invitation
            </button>
          </>
        )
      }
    >
      {submitted ? (
        <div className="invite-modal__success" role="status">
          <p className="invite-modal__success-title">Invitation envoyée</p>
          <p className="invite-modal__success-text">
            Un lien d&apos;activation a été envoyé à <strong>{email}</strong>.
            L&apos;utilisateur pourra compléter son profil à la première connexion.
          </p>
        </div>
      ) : (
        <form id="invite-user-form" className="invite-modal__form" onSubmit={handleSubmit}>
          <div className="invite-modal__row">
            <label className="invite-modal__field">
              <span>Prénom</span>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </label>
            <label className="invite-modal__field">
              <span>Nom</span>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </label>
          </div>
          <label className="invite-modal__field">
            <span>Email professionnel</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="prenom.nom@entreprise.ci"
              required
            />
          </label>
          <label className="invite-modal__field">
            <span>Rôle</span>
            <select value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
              {(Object.keys(roleLabels) as UserRole[]).map((r) => (
                <option key={r} value={r}>
                  {roleLabels[r]}
                </option>
              ))}
            </select>
          </label>
          <div className="invite-modal__row">
            <label className="invite-modal__field">
              <span>Service</span>
              <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <label className="invite-modal__field">
              <span>Fonction</span>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Ex. Chargé de clientèle"
              />
            </label>
          </div>
          <p className="invite-modal__hint">
            Le 2FA est obligatoire pour les rôles Admin et Manager (CDC).
          </p>
        </form>
      )}
    </Modal>
  )
}
