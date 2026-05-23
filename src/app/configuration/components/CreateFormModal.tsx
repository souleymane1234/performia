import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Copy, FilePlus } from 'lucide-react'
import { sectorLibraryCatalog } from '../../../data/sectorLibrary'
import {
  assignableDirections,
  cloneFromLibrary,
  createEmptyTenantForm,
  DEFAULT_TENANT_ID,
  saveTenantForm,
} from '../../../data/tenantForms'
import { Modal } from './Modal'
import '../ConfigurationPage.css'
import './CreateFormModal.css'

type CreateFormModalProps = {
  open: boolean
  onClose: () => void
  tenantId?: string
}

export function CreateFormModal({
  open,
  onClose,
  tenantId = DEFAULT_TENANT_ID,
}: CreateFormModalProps) {
  const navigate = useNavigate()
  const [mode, setMode] = useState<'blank' | 'library'>('blank')
  const [assignedTo, setAssignedTo] = useState(assignableDirections[1])
  const [libraryId, setLibraryId] = useState(sectorLibraryCatalog[0]?.id ?? '')
  const [formName, setFormName] = useState('')

  const handleCreate = () => {
    let form
    if (mode === 'library') {
      form = cloneFromLibrary(
        tenantId,
        libraryId,
        assignedTo,
        formName.trim() || undefined,
      )
    } else {
      form = createEmptyTenantForm(tenantId, assignedTo)
      if (formName.trim()) form.name = formName.trim()
    }
    if (!form) return
    saveTenantForm(tenantId, form)
    onClose()
    navigate(`/app/configuration/formulaires/${form.id}/editeur`)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Créer un formulaire d'évaluation"
      subtitle="Chaque entreprise définit ses propres critères — modifiables à tout moment"
      size="lg"
      footer={
        <>
          <button type="button" className="config-page__btn config-page__btn--ghost" onClick={onClose}>
            Annuler
          </button>
          <button type="button" className="config-page__btn config-page__btn--primary" onClick={handleCreate}>
            Créer et éditer
          </button>
        </>
      }
    >
      <div className="create-form-modal">
        <div className="create-form-modal__modes">
          <button
            type="button"
            className={`create-form-modal__mode${mode === 'blank' ? ' create-form-modal__mode--active' : ''}`}
            onClick={() => setMode('blank')}
          >
            <FilePlus size={22} strokeWidth={2} aria-hidden="true" />
            <span className="create-form-modal__mode-title">Partir de zéro</span>
            <span className="create-form-modal__mode-desc">
              Grille vide — vous ajoutez vos critères métier
            </span>
          </button>
          <button
            type="button"
            className={`create-form-modal__mode${mode === 'library' ? ' create-form-modal__mode--active' : ''}`}
            onClick={() => setMode('library')}
          >
            <Copy size={22} strokeWidth={2} aria-hidden="true" />
            <span className="create-form-modal__mode-title">Depuis un modèle sectoriel</span>
            <span className="create-form-modal__mode-desc">
              Point de départ PerformIA, puis personnalisation
            </span>
          </button>
        </div>

        <label className="create-form-modal__field">
          <span>Nom du formulaire (optionnel)</span>
          <input
            type="text"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder="Ex. Évaluation — Direction Commerciale"
          />
        </label>

        <label className="create-form-modal__field">
          <span>Direction / service concerné</span>
          <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
            {assignableDirections.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>

        {mode === 'library' ? (
          <fieldset className="create-form-modal__library">
            <legend>Modèle sectoriel à dupliquer</legend>
            {sectorLibraryCatalog.map((item) => (
              <label key={item.id} className="create-form-modal__library-item">
                <input
                  type="radio"
                  name="library"
                  value={item.id}
                  checked={libraryId === item.id}
                  onChange={() => setLibraryId(item.id)}
                />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.description} · {item.criteriaCount} critères suggérés</span>
                </div>
              </label>
            ))}
          </fieldset>
        ) : null}
      </div>
    </Modal>
  )
}
