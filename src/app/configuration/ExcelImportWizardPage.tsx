import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileSpreadsheet,
  Upload,
} from 'lucide-react'
import { AppHeader } from '../layout/AppHeader'
import {
  MOCK_FILE_NAME,
  MOCK_ROW_COUNT,
  defaultMapping,
  importPreviewRows,
  mockExcelColumns,
  performiaFields,
  type ColumnMapping,
  type PerformiaField,
} from '../../data/mocks/excelImport'
import './ConfigurationPage.css'
import './ExcelImportWizardPage.css'

const steps = ['Fichier', 'Mapping', 'Aperçu'] as const

export function ExcelImportWizardPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [fileName, setFileName] = useState<string | null>(null)
  const [mapping, setMapping] = useState<ColumnMapping>({ ...defaultMapping })
  const [imported, setImported] = useState(false)

  const updateMapping = (field: PerformiaField, columnId: string) => {
    setMapping((prev) => ({ ...prev, [field]: columnId }))
  }

  const canGoNext =
    step === 0
      ? fileName !== null
      : step === 1
        ? mapping.nom && mapping.matricule && mapping.service
        : true

  const handleNext = () => {
    if (step < 2) setStep((s) => s + 1)
    else setImported(true)
  }

  return (
    <>
      <AppHeader
        title="Import organigramme"
        subtitle="Assistant d'import Excel avec mapping des colonnes"
      />

      <div className="import-wizard">
        <Link to="/app/configuration" className="import-wizard__back">
          <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
          Retour à la configuration
        </Link>

        <ol className="import-wizard__steps" aria-label="Étapes">
          {steps.map((label, i) => (
            <li
              key={label}
              className={`import-wizard__step${i === step ? ' import-wizard__step--active' : ''}${i < step ? ' import-wizard__step--done' : ''}`}
            >
              <span className="import-wizard__step-num">
                {i < step ? <Check size={14} strokeWidth={3} /> : i + 1}
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ol>

        <div className="import-wizard__panel">
          {imported ? (
            <div className="import-wizard__success">
              <Check size={40} strokeWidth={2} className="import-wizard__success-icon" />
              <h2>Import terminé</h2>
              <p>
                <strong>{MOCK_ROW_COUNT}</strong> collaborateurs importés depuis{' '}
                <strong>{fileName}</strong>. L&apos;organigramme a été mis à jour.
              </p>
              <button
                type="button"
                className="config-page__btn config-page__btn--primary"
                onClick={() => navigate('/app/configuration')}
              >
                Retour à la configuration
              </button>
            </div>
          ) : (
            <>
              {step === 0 && (
                <StepUpload
                  fileName={fileName}
                  onSelect={() => setFileName(MOCK_FILE_NAME)}
                />
              )}
              {step === 1 && (
                <StepMapping mapping={mapping} onChange={updateMapping} />
              )}
              {step === 2 && <StepPreview fileName={fileName!} />}
            </>
          )}
        </div>

        {!imported && (
          <div className="import-wizard__actions">
            <button
              type="button"
              className="config-page__btn config-page__btn--ghost"
              disabled={step === 0}
              onClick={() => setStep((s) => s - 1)}
            >
              Précédent
            </button>
            <button
              type="button"
              className="config-page__btn config-page__btn--primary"
              disabled={!canGoNext}
              onClick={handleNext}
            >
              {step === 2 ? 'Confirmer l\'import' : 'Suivant'}
              {step < 2 ? (
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              ) : null}
            </button>
          </div>
        )}
      </div>
    </>
  )
}

function StepUpload({
  fileName,
  onSelect,
}: {
  fileName: string | null
  onSelect: () => void
}) {
  return (
    <div className="import-wizard__step-content">
      <h2 className="import-wizard__step-title">Étape 1 — Sélectionner le fichier</h2>
      <p className="import-wizard__step-desc">
        Formats acceptés : .xlsx, .xls (max. 10 Mo)
      </p>

      <label className="import-wizard__dropzone">
        <input
          type="file"
          accept=".xlsx,.xls"
          className="import-wizard__file-input"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) onSelect()
          }}
        />
        <Upload size={32} strokeWidth={1.5} aria-hidden="true" />
        <span className="import-wizard__dropzone-title">
          Glissez votre fichier ou cliquez pour parcourir
        </span>
        <span className="import-wizard__dropzone-hint">
          Colonnes attendues : Nom, Matricule, Service, Manager, Fonction
        </span>
      </label>

      {fileName ? (
        <div className="import-wizard__file-selected">
          <FileSpreadsheet size={20} strokeWidth={2} aria-hidden="true" />
          <span>{fileName}</span>
          <span className="import-wizard__file-meta">{MOCK_ROW_COUNT} lignes détectées</span>
        </div>
      ) : null}
    </div>
  )
}

function StepMapping({
  mapping,
  onChange,
}: {
  mapping: ColumnMapping
  onChange: (field: PerformiaField, col: string) => void
}) {
  const fieldsToMap = performiaFields.filter((f) => f.key !== 'ignore')

  return (
    <div className="import-wizard__step-content">
      <h2 className="import-wizard__step-title">Étape 2 — Mapper les colonnes</h2>
      <p className="import-wizard__step-desc">
        Associez chaque champ PerformIA à une colonne de votre fichier Excel.
      </p>

      <table className="import-wizard__mapping-table">
        <thead>
          <tr>
            <th>Champ PerformIA</th>
            <th>Colonne Excel</th>
            <th>Aperçu</th>
          </tr>
        </thead>
        <tbody>
          {fieldsToMap.map((field) => {
            const colId = mapping[field.key]
            const col = mockExcelColumns.find((c) => c.id === colId)
            return (
              <tr key={field.key}>
                <td>
                  <span className="import-wizard__field-label">
                    {field.label}
                    {field.required ? (
                      <span className="import-wizard__required">*</span>
                    ) : null}
                  </span>
                </td>
                <td>
                  <select
                    value={colId}
                    onChange={(e) => onChange(field.key, e.target.value)}
                    required={field.required}
                  >
                    <option value="">— Sélectionner —</option>
                    {mockExcelColumns.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.header}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="import-wizard__sample">
                  {col?.sampleValues[0] ?? '—'}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function StepPreview({ fileName }: { fileName: string }) {
  return (
    <div className="import-wizard__step-content">
      <h2 className="import-wizard__step-title">Étape 3 — Aperçu avant import</h2>
      <p className="import-wizard__step-desc">
        {MOCK_ROW_COUNT} lignes seront importées depuis <strong>{fileName}</strong>.
        Aperçu des 5 premières :
      </p>

      <div className="import-wizard__preview-wrap">
        <table className="import-wizard__preview-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Matricule</th>
              <th>Service</th>
              <th>Manager</th>
              <th>Fonction</th>
            </tr>
          </thead>
          <tbody>
            {importPreviewRows.map((row) => (
              <tr key={row.matricule}>
                <td>{row.nom}</td>
                <td>{row.matricule}</td>
                <td>{row.service}</td>
                <td>{row.manager}</td>
                <td>{row.fonction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="import-wizard__preview-more">
        + {MOCK_ROW_COUNT - 5} autres lignes…
      </p>
    </div>
  )
}
