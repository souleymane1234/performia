import { useState, type FormEvent } from 'react'
import { addTenantEmployee } from '../../../data/tenantEmployees'
import '../ConfigurationPage.css'
import { Modal } from './Modal'
import './AddEmployeeModal.css'

const departments = [
  'Commercial',
  'Technique',
  'RH',
  'Finance',
  'Marketing',
  'Projets',
  'Direction Commerciale',
]

const categories = [
  'Agent de maîtrise',
  'Technicien supérieur',
  'Cadre',
  'Cadre dirigeant',
  'Employé',
]

type AddEmployeeModalProps = {
  open: boolean
  tenantId: string
  onClose: () => void
  onAdded?: () => void
}

export function AddEmployeeModal({
  open,
  tenantId,
  onClose,
  onAdded,
}: AddEmployeeModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [fullName, setFullName] = useState('')
  const [matricule, setMatricule] = useState('')
  const [department, setDepartment] = useState('Commercial')
  const [jobTitle, setJobTitle] = useState('')
  const [experienceYears, setExperienceYears] = useState(3)
  const [category, setCategory] = useState('Agent de maîtrise')
  const [manager, setManager] = useState('')
  const [email, setEmail] = useState('')

  const reset = () => {
    setSubmitted(false)
    setFullName('')
    setMatricule('')
    setDepartment('Commercial')
    setJobTitle('')
    setExperienceYears(3)
    setCategory('Agent de maîtrise')
    setManager('')
    setEmail('')
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    addTenantEmployee(tenantId, {
      fullName,
      matricule,
      department,
      jobTitle,
      experienceYears,
      category,
      manager: manager || '—',
      email: email || undefined,
    })
    setSubmitted(true)
    onAdded?.()
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Ajouter un collaborateur"
      subtitle="Enregistrement manuel dans le répertoire de l'entreprise"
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
              form="add-employee-form"
              className="config-page__btn config-page__btn--primary"
            >
              Enregistrer
            </button>
          </>
        )
      }
    >
      {submitted ? (
        <p className="add-employee-modal__success">
          <strong>{fullName}</strong> a été ajouté à la liste des collaborateurs.
        </p>
      ) : (
        <form id="add-employee-form" className="add-employee-modal__form" onSubmit={handleSubmit}>
          <label className="config-form__field">
            <span>Nom & prénoms *</span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ex. Kouassi Jean-Marc"
            />
          </label>
          <label className="config-form__field">
            <span>Matricule *</span>
            <input
              type="text"
              required
              value={matricule}
              onChange={(e) => setMatricule(e.target.value)}
              placeholder="MAT-0000"
            />
          </label>
          <div className="add-employee-modal__row">
            <label className="config-form__field">
              <span>Direction / Service *</span>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              >
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <label className="config-form__field">
              <span>Fonction *</span>
              <input
                type="text"
                required
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </label>
          </div>
          <div className="add-employee-modal__row">
            <label className="config-form__field">
              <span>Catégorie</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="config-form__field">
              <span>Années d&apos;expérience</span>
              <input
                type="number"
                min={0}
                max={40}
                value={experienceYears}
                onChange={(e) => setExperienceYears(Number(e.target.value))}
              />
            </label>
          </div>
          <label className="config-form__field">
            <span>Manager (N+1)</span>
            <input
              type="text"
              value={manager}
              onChange={(e) => setManager(e.target.value)}
              placeholder="Nom du responsable"
            />
          </label>
          <label className="config-form__field">
            <span>Email professionnel</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="prenom.nom@entreprise.ci"
            />
          </label>
        </form>
      )}
    </Modal>
  )
}
