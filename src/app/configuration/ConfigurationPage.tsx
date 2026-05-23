import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  FileSpreadsheet,
  FileText,
  Plus,
  Trash2,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react'
import { AppHeader } from '../layout/AppHeader'
import {
  countOrgNodes,
  orgTree,
  roleLabels,
  sectors,
  tenantConfig,
  tenantUsers,
  type ConfigTab,
  type UserRole,
} from '../../data/mocks/configuration'
import { sectorLibraryCatalog } from '../../data/sectorLibrary'
import {
  cloneFromLibrary,
  DEFAULT_TENANT_ID,
  listTenantFormSummaries,
  saveTenantForm,
  type TenantFormSummary,
} from '../../data/tenantForms'
import { useAuth } from '../auth/AuthContext'
import {
  loadTenantEmployees,
  removeTenantEmployee,
  type TenantEmployee,
} from '../../data/tenantEmployees'
import { AddEmployeeModal } from './components/AddEmployeeModal'
import { CreateFormModal } from './components/CreateFormModal'
import { InviteUserModal } from './components/InviteUserModal'
import { OrgTree } from './components/OrgTree'
import './ConfigurationPage.css'

const tabs: { id: ConfigTab; label: string }[] = [
  { id: 'entreprise', label: 'Entreprise' },
  { id: 'collaborateurs', label: 'Collaborateurs' },
  { id: 'organisation', label: 'Organisation' },
  { id: 'formulaires', label: 'Formulaires' },
  { id: 'utilisateurs', label: 'Utilisateurs & rôles' },
]

export function ConfigurationPage() {
  const [activeTab, setActiveTab] = useState<ConfigTab>('entreprise')
  const [inviteOpen, setInviteOpen] = useState(false)
  const orgUnitCount = countOrgNodes(orgTree)

  return (
    <>
      <AppHeader
        title="Configuration"
        subtitle="Paramétrage de l'entreprise, de l'organigramme et des accès"
      />

      <div className="config-page">
        <nav className="config-page__tabs" role="tablist" aria-label="Sections configuration">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`config-page__tab${activeTab === tab.id ? ' config-page__tab--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'entreprise' && <EntrepriseTab />}
        {activeTab === 'collaborateurs' && <CollaborateursTab />}
        {activeTab === 'organisation' && (
          <OrganisationTab orgUnitCount={orgUnitCount} />
        )}
        {activeTab === 'formulaires' && <FormulairesTab />}
        {activeTab === 'utilisateurs' && (
          <UtilisateursTab onInvite={() => setInviteOpen(true)} />
        )}
      </div>

      <InviteUserModal open={inviteOpen} onClose={() => setInviteOpen(false)} />
    </>
  )
}

function EntrepriseTab() {
  return (
    <div className="config-page__panel" role="tabpanel">
      <h2 className="config-page__panel-title">Paramètres entreprise</h2>
      <p className="config-page__panel-desc">
        Identité du tenant, cycle d&apos;évaluation et pondérations par défaut.
      </p>

      <div className="config-form">
        <div className="config-form__row">
          <label className="config-form__field">
            <span>Nom de l&apos;entreprise</span>
            <input type="text" defaultValue={tenantConfig.name} readOnly />
          </label>
          <label className="config-form__field">
            <span>Secteur d&apos;activité</span>
            <select defaultValue={tenantConfig.sector}>
              {sectors.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="config-form__row">
          <label className="config-form__field">
            <span>Taille</span>
            <input type="text" defaultValue={tenantConfig.size} readOnly />
          </label>
          <label className="config-form__field">
            <span>Pays</span>
            <input type="text" defaultValue={tenantConfig.country} readOnly />
          </label>
        </div>
        <div className="config-form__row">
          <label className="config-form__field">
            <span>Plan d&apos;abonnement</span>
            <input type="text" defaultValue={tenantConfig.plan} readOnly />
          </label>
          <label className="config-form__field">
            <span>Période d&apos;évaluation</span>
            <select defaultValue={tenantConfig.evaluationPeriod}>
              <option>Trimestrielle</option>
              <option>Semestrielle</option>
              <option>Annuelle</option>
              <option>À la demande</option>
            </select>
          </label>
        </div>

        <fieldset className="config-form__weights">
          <legend>Pondération par défaut des fiches</legend>
          <div className="config-form__weight-bars">
            <div className="config-form__weight">
              <span>Objectifs</span>
              <div className="config-form__weight-track">
                <div
                  className="config-form__weight-fill config-form__weight-fill--obj"
                  style={{ width: `${tenantConfig.weightObjectives}%` }}
                />
              </div>
              <strong>{tenantConfig.weightObjectives}%</strong>
            </div>
            <div className="config-form__weight">
              <span>Performance quotidienne</span>
              <div className="config-form__weight-track">
                <div
                  className="config-form__weight-fill config-form__weight-fill--daily"
                  style={{ width: `${tenantConfig.weightDaily}%` }}
                />
              </div>
              <strong>{tenantConfig.weightDaily}%</strong>
            </div>
          </div>
        </fieldset>

        <label className="config-form__toggle">
          <input type="checkbox" defaultChecked={tenantConfig.benchmarkOptIn} />
          <span>Participation au benchmark sectoriel (opt-in)</span>
        </label>
      </div>

      <div className="config-page__footer-actions">
        <button type="button" className="config-page__btn config-page__btn--primary">
          Enregistrer les modifications
        </button>
      </div>
    </div>
  )
}

function CollaborateursTab() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const tenantId = user?.tenantId ?? DEFAULT_TENANT_ID
  const [addOpen, setAddOpen] = useState(false)
  const [employees, setEmployees] = useState<TenantEmployee[]>([])
  const [search, setSearch] = useState('')

  const refresh = () => setEmployees(loadTenantEmployees(tenantId))

  useEffect(() => {
    refresh()
  }, [tenantId])

  const filtered = employees.filter((e) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      e.fullName.toLowerCase().includes(q) ||
      e.matricule.toLowerCase().includes(q) ||
      e.department.toLowerCase().includes(q)
    )
  })

  const handleRemove = (id: string, name: string) => {
    if (window.confirm(`Retirer ${name} du répertoire ?`)) {
      removeTenantEmployee(tenantId, id)
      refresh()
    }
  }

  return (
    <div className="config-page__panel" role="tabpanel">
      <div className="config-page__panel-head">
        <div>
          <h2 className="config-page__panel-title">Répertoire des collaborateurs</h2>
          <p className="config-page__panel-desc">
            {employees.length} employé{employees.length > 1 ? 's' : ''} enregistré
            {employees.length > 1 ? 's' : ''} · utilisés pour les fiches d&apos;évaluation
          </p>
        </div>
        <div className="config-page__panel-actions">
          <button
            type="button"
            className="config-page__btn config-page__btn--ghost"
            onClick={() => navigate('/app/configuration/import-employes')}
          >
            <Upload size={16} strokeWidth={2} aria-hidden="true" />
            Importer Excel
          </button>
          <button
            type="button"
            className="config-page__btn config-page__btn--primary"
            onClick={() => setAddOpen(true)}
          >
            <Plus size={16} strokeWidth={2} aria-hidden="true" />
            Ajouter manuellement
          </button>
        </div>
      </div>

      <div className="config-page__callout">
        <Users size={20} strokeWidth={2} aria-hidden="true" />
        <div>
          <strong>Évaluations</strong>
          <p>
            Lors d&apos;une nouvelle évaluation, le manager choisit le nom du collaborateur
            dans cette liste. Chaque ligne doit correspondre à un salarié de votre
            entreprise (matricule unique).
          </p>
        </div>
      </div>

      <div className="config-page__import-hint">
        <FileSpreadsheet size={20} strokeWidth={2} aria-hidden="true" />
        <p>
          Import Excel : colonnes Nom, Matricule, Service, Fonction, Manager. Formats
          .xlsx / .xls avec mapping des colonnes.
        </p>
      </div>

      <label className="config-form__field config-page__search">
        <span className="visually-hidden">Rechercher</span>
        <input
          type="search"
          placeholder="Rechercher par nom, matricule ou service…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>

      <div className="config-page__table-wrap">
        <table className="config-page__table">
          <thead>
            <tr>
              <th>Collaborateur</th>
              <th>Matricule</th>
              <th>Service</th>
              <th>Fonction</th>
              <th>Manager</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {filtered.map((emp) => (
              <tr key={emp.id}>
                <td>
                  <span className="config-page__user-name">{emp.fullName}</span>
                  {emp.email ? (
                    <span className="config-page__user-job">{emp.email}</span>
                  ) : null}
                </td>
                <td>{emp.matricule}</td>
                <td>{emp.department}</td>
                <td>{emp.jobTitle}</td>
                <td>{emp.manager}</td>
                <td>
                  <button
                    type="button"
                    className="config-page__link-btn config-page__link-btn--danger"
                    aria-label={`Supprimer ${emp.fullName}`}
                    onClick={() => handleRemove(emp.id, emp.fullName)}
                  >
                    <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 ? (
          <p className="config-page__empty-table">Aucun collaborateur trouvé.</p>
        ) : null}
      </div>

      <AddEmployeeModal
        open={addOpen}
        tenantId={tenantId}
        onClose={() => setAddOpen(false)}
        onAdded={refresh}
      />
    </div>
  )
}

function OrganisationTab({ orgUnitCount }: { orgUnitCount: number }) {
  const navigate = useNavigate()

  return (
    <div className="config-page__panel" role="tabpanel">
      <div className="config-page__panel-head">
        <div>
          <h2 className="config-page__panel-title">Structure organisationnelle</h2>
          <p className="config-page__panel-desc">
            {orgUnitCount} unités · arborescence hiérarchique (distinct du répertoire
            employés)
          </p>
        </div>
        <button
          type="button"
          className="config-page__btn config-page__btn--primary"
          onClick={() => navigate('/app/configuration/import-excel')}
        >
          <Upload size={16} strokeWidth={2} aria-hidden="true" />
          Importer organigramme (Excel)
        </button>
      </div>

      <div className="config-page__import-hint">
        <FileSpreadsheet size={20} strokeWidth={2} aria-hidden="true" />
        <p>
          Formats acceptés : .xlsx, .xls — colonnes Nom, Service, Manager, Matricule.
          Mapping des colonnes à l&apos;import.
        </p>
      </div>

      <div className="config-page__tree-card">
        <OrgTree nodes={orgTree} />
      </div>

      <button type="button" className="config-page__btn config-page__btn--ghost">
        <Plus size={16} strokeWidth={2} aria-hidden="true" />
        Ajouter une direction ou un service
      </button>
    </div>
  )
}

function FormulairesTab() {
  const { user } = useAuth()
  const location = useLocation()
  const tenantId = user?.tenantId ?? DEFAULT_TENANT_ID
  const [createOpen, setCreateOpen] = useState(false)
  const [tenantForms, setTenantForms] = useState<TenantFormSummary[]>([])

  useEffect(() => {
    setTenantForms(listTenantFormSummaries(tenantId))
  }, [tenantId, location.key])

  const handleQuickClone = (libraryId: string) => {
    const lib = sectorLibraryCatalog.find((l) => l.id === libraryId)
    const form = cloneFromLibrary(
      tenantId,
      libraryId,
      'Direction Commerciale',
      lib ? `Évaluation — ${lib.name}` : undefined,
    )
    if (!form) return
    saveTenantForm(tenantId, form)
    setTenantForms(listTenantFormSummaries(tenantId))
  }

  return (
    <div className="config-page__panel" role="tabpanel">
      <div className="config-page__panel-head">
        <div>
          <h2 className="config-page__panel-title">Vos formulaires d&apos;évaluation</h2>
          <p className="config-page__panel-desc">
            Chaque entreprise définit ses propres critères — isolés des autres clients
            PerformIA
          </p>
        </div>
        <button
          type="button"
          className="config-page__btn config-page__btn--primary"
          onClick={() => setCreateOpen(true)}
        >
          <Plus size={16} strokeWidth={2} aria-hidden="true" />
          Créer un formulaire
        </button>
      </div>

      <div className="config-page__callout">
        <strong>Multi-tenant</strong>
        <p>
          Les grilles ci-dessous appartiennent uniquement à{' '}
          <strong>{user?.company ?? 'votre entreprise'}</strong>. Vous pouvez en créer
          plusieurs (par direction, métier ou site) avec des critères et pondérations
          différents.
        </p>
      </div>

      <ul className="config-forms">
        {tenantForms.map((form) => (
          <li key={form.id} className="config-forms__card">
            <div className="config-forms__icon" aria-hidden="true">
              <FileText size={22} strokeWidth={2} />
            </div>
            <div className="config-forms__body">
              <div className="config-forms__head">
                <h3 className="config-forms__name">{form.name}</h3>
                <div className="config-forms__badges">
                  {form.isActive ? (
                    <span className="config-forms__badge config-forms__badge--active">
                      Actif
                    </span>
                  ) : (
                    <span className="config-forms__badge">Inactif</span>
                  )}
                  <span className="config-forms__badge config-forms__badge--tenant">
                    {form.assignedTo}
                  </span>
                  {form.source === 'cloned_from_library' ? (
                    <span className="config-forms__badge config-forms__badge--custom">
                      Personnalisé
                    </span>
                  ) : null}
                </div>
              </div>
              <p className="config-forms__meta">
                {form.sector} · {form.version} · {form.criteriaCount} critères · Mis à jour{' '}
                {form.lastUpdated}
              </p>
              <p className="config-forms__weights">
                Objectifs {form.weightObjectives}% · Quotidien {form.weightDaily}%
              </p>
            </div>
            <Link
              to={`/app/configuration/formulaires/${form.id}/editeur`}
              className="config-page__btn config-page__btn--ghost config-forms__action"
            >
              Éditer
            </Link>
          </li>
        ))}
      </ul>

      <section className="config-page__library">
        <h3 className="config-page__library-title">Bibliothèque sectorielle PerformIA</h3>
        <p className="config-page__library-desc">
          Modèles génériques pour démarrer — à dupliquer puis adapter à vos critères
          (jamais partagés entre entreprises).
        </p>
        <ul className="config-page__library-list">
          {sectorLibraryCatalog.map((item) => (
            <li key={item.id} className="config-page__library-item">
              <div>
                <strong>{item.name}</strong>
                <span>
                  {item.description} · {item.criteriaCount} critères
                </span>
              </div>
              <button
                type="button"
                className="config-page__btn config-page__btn--ghost"
                onClick={() => handleQuickClone(item.id)}
              >
                Dupliquer pour mon entreprise
              </button>
            </li>
          ))}
        </ul>
      </section>

      <CreateFormModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        tenantId={tenantId}
      />
    </div>
  )
}

function UtilisateursTab({ onInvite }: { onInvite: () => void }) {
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all')
  const filtered =
    roleFilter === 'all'
      ? tenantUsers
      : tenantUsers.filter((u) => u.role === roleFilter)

  return (
    <div className="config-page__panel" role="tabpanel">
      <div className="config-page__panel-head">
        <div>
          <h2 className="config-page__panel-title">Utilisateurs & rôles</h2>
          <p className="config-page__panel-desc">
            {tenantUsers.length} comptes · RBAC Admin, Manager, Collaborateur, Viewer
          </p>
        </div>
        <button
          type="button"
          className="config-page__btn config-page__btn--primary"
          onClick={onInvite}
        >
          <UserPlus size={16} strokeWidth={2} aria-hidden="true" />
          Inviter un utilisateur
        </button>
      </div>

      <div className="config-page__filters">
        {(['all', 'admin', 'manager', 'collaborateur', 'viewer'] as const).map((r) => (
          <button
            key={r}
            type="button"
            className={`config-page__filter${roleFilter === r ? ' config-page__filter--active' : ''}`}
            onClick={() => setRoleFilter(r)}
          >
            {r === 'all' ? 'Tous' : roleLabels[r]}
          </button>
        ))}
      </div>

      <div className="config-page__table-wrap">
        <table className="config-page__table">
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Service</th>
              <th>Statut</th>
              <th>Dernière connexion</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td>
                  <span className="config-page__user-name">{user.name}</span>
                  <span className="config-page__user-job">{user.jobTitle}</span>
                </td>
                <td>{user.email}</td>
                <td>
                  <span className={`config-page__role config-page__role--${user.role}`}>
                    {roleLabels[user.role]}
                  </span>
                </td>
                <td>{user.department}</td>
                <td>
                  <span
                    className={`config-page__status${user.isActive ? '' : ' config-page__status--inactive'}`}
                  >
                    {user.isActive ? 'Actif' : 'Inactif'}
                  </span>
                </td>
                <td>{user.lastLogin ?? '—'}</td>
                <td>
                  <button type="button" className="config-page__link-btn">
                    Modifier
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
