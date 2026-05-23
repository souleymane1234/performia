import type { LucideIcon } from 'lucide-react'
import {
  LayoutDashboard,
  Settings,
  ClipboardList,
  BarChart3,
  Sparkles,
  GraduationCap,
  Users,
  TrendingUp,
  PieChart,
  Bell,
  SlidersHorizontal,
} from 'lucide-react'

export type NavItem = {
  id: string
  label: string
  path: string
  icon: LucideIcon
  disabled?: boolean
}

export const appNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Tableau de bord', path: '/app', icon: LayoutDashboard },
  { id: 'config', label: 'Configuration', path: '/app/configuration', icon: Settings },
  { id: 'eval', label: 'Évaluations', path: '/app/evaluations', icon: ClipboardList },
  { id: 'scoring', label: 'Scoring IA', path: '/app/scoring', icon: BarChart3, disabled: true },
  { id: 'reco', label: 'Recommandations', path: '/app/recommandations', icon: Sparkles, disabled: true },
  { id: 'training', label: 'Formations', path: '/app/formations', icon: GraduationCap, disabled: true },
  { id: 'partners', label: 'Partenaires', path: '/app/partenaires', icon: Users, disabled: true },
  { id: 'prediction', label: 'Prédiction IA', path: '/app/prediction', icon: TrendingUp, disabled: true },
  { id: 'benchmark', label: 'Benchmark', path: '/app/benchmark', icon: PieChart, disabled: true },
  { id: 'alerts', label: 'Alertes', path: '/app/alertes', icon: Bell, disabled: true },
]

export const appNavFooter: NavItem[] = [
  { id: 'settings', label: 'Paramètres', path: '/app/parametres', icon: SlidersHorizontal, disabled: true },
]
