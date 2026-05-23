import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileSpreadsheet,
  Upload,
} from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { AppHeader } from '../layout/AppHeader'
import {
  MOCK_FILE_NAME,
  defaultMapping,
  importPreviewRows,
  mockExcelColumns,
  performiaFields,
  type ColumnMapping,
  type PerformiaField,
} from '../../data/mocks/excelImport'
import { bulkImportEmployees } from '../../data/tenantEmployees'
import { DEFAULT_TENANT_ID } from '../../data/tenantForms'
import './ConfigurationPage.css'
import './ExcelImportWizardPage.css'

const steps = ['Fichier', 'Mapping', 'Aperçu'] as const

function rowsToEmployees() {
  return importPreviewRows.map((row) => ({
    fullName: row.nom,
    matricule: row.matricule,
    department: row.service,
    jobTitle: row.fonction,
    experienceYears: 3,
    category: 'Agent de maîtrise',
    manager: row.manager,
  }))
}

export function EmployeeImportWizardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const tenantId = user?.tenantId ?? DEFAULT_TENANT_ID
  const [step, setStep] = useState(0)
  const [fileName, setFileName] = useState<string | null>(null)
  const [mapping, setMapping] = useState<ColumnMapping>({ ...defaultMapping })
  const [imported, setImported] = useState(false)
  const [importedCount, setImportedCount] = useState(0)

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
    else {
      const count = bulkImportEmployees(tenantId, rowsToEmployees())
      setImportedCount(count)
      setImported(true)
    }
  }

  return (
    <>
      <AppHeader
        title="Import collaborateurs"
        subtitle="Charger la liste des employés depuis un fichier Excel"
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
                <strong>{importedCount}</strong> nouveau
                {importedCount > 1 ? 'x' : ''} collaborateur
                {importedCount > 1 ? 's' : ''} ajouté
                {importedCount > 1 ? 's' : ''} depuis <strong>{fileName}</strong>.
                Les doublons (même matricule) ont été ignorés.
              </p>
              <button
                type="button"
                className="config-page__btn config-page__btn--primary"
                onClick={() => navigate('/app/configuration')}
              >
                Voir la liste des collaborateurs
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
              {step === 2 ? 'Importer les collaborateurs' : 'Suivant'}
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
    <div className="import-wizard__upload">
      <FileSpreadsheet size={48} strokeWidth={1.5} className="import-wizard__upload-icon" />
      <h2>Fichier Excel des collaborateurs</h2>
      <p>
        Colonnes recommandées : Nom, Matricule, Service, Fonction, Manager, Email.
        Formats .xlsx ou .xls.
      </p>
      {fileName ? (
        <p className="import-wizard__file-name">
          <Check size={18} strokeWidth={2} aria-hidden="true" />
          {fileName}
        </p>
      ) : (
        <button
          type="button"
          className="config-page__btn config-page__btn--primary"
          onClick={onSelect}
        >
          <Upload size={16} strokeWidth={2} aria-hidden="true" />
          Choisir un fichier (démo)
        </button>
      )}
    </div>
  )
}

function StepMapping({
  mapping,
  onChange,
}: {
  mapping: ColumnMapping
  onChange: (field: PerformiaField, columnId: string) => void
}) {
  return (
    <div className="import-wizard__mapping">
      <h2>Associer les colonnes</h2>
      <p>Indiquez quelle colonne du fichier correspond à chaque champ PerformIA.</p>
      <table className="import-wizard__mapping-table">
        <thead>
          <tr>
            <th>Champ PerformIA</th>
            <th>Colonne Excel</th>
            <th>Aperçu</th>
          </tr>
        </thead>
        <tbody>
          {performiaFields
            .filter((f) => f.key !== 'ignore')
            .map((field) => (
              <tr key={field.key}>
                <td>
                  {field.label}
                  {field.required ? ' *' : ''}
                </td>
                <td>
                  <select
                    value={mapping[field.key]}
                    onChange={(e) => onChange(field.key, e.target.value)}
                  >
                    <option value="">—</option>
                    {mockExcelColumns.map((col) => (
                      <option key={col.id} value={col.id}>
                        {col.header}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="import-wizard__sample">
                  {mapping[field.key]
                    ? mockExcelColumns.find((c) => c.id === mapping[field.key])
                        ?.sampleValues[0]
                    : '—'}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}

function StepPreview({ fileName }: { fileName: string }) {
  return (
    <div className="import-wizard__preview">
      <h2>Aperçu avant import</h2>
      <p>
        Fichier <strong>{fileName}</strong> — {importPreviewRows.length} lignes
        détectées (échantillon).
      </p>
      <div className="import-wizard__preview-table-wrap">
        <table className="import-wizard__preview-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Matricule</th>
              <th>Service</th>
              <th>Fonction</th>
              <th>Manager</th>
            </tr>
          </thead>
          <tbody>
            {importPreviewRows.map((row) => (
              <tr key={row.matricule}>
                <td>{row.nom}</td>
                <td>{row.matricule}</td>
                <td>{row.service}</td>
                <td>{row.fonction}</td>
                <td>{row.manager}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
