import { ChevronDown, ChevronRight, Building2, Users, Layers } from 'lucide-react'
import { useState } from 'react'
import type { OrgNode } from '../../../data/mocks/configuration'
import './OrgTree.css'

type OrgTreeProps = {
  nodes: OrgNode[]
  depth?: number
}

export function OrgTree({ nodes, depth = 0 }: OrgTreeProps) {
  return (
    <ul className="org-tree" role="tree">
      {nodes.map((node) => (
        <OrgTreeNode key={node.id} node={node} depth={depth} />
      ))}
    </ul>
  )
}

function OrgTreeNode({ node, depth }: { node: OrgNode; depth: number }) {
  const [open, setOpen] = useState(depth < 2)
  const hasChildren = node.children && node.children.length > 0
  const Icon = node.type === 'direction' ? Building2 : node.type === 'service' ? Layers : Users

  return (
    <li className="org-tree__item" role="treeitem" aria-expanded={hasChildren ? open : undefined}>
      <div className="org-tree__row" style={{ paddingLeft: `${depth * 20 + 12}px` }}>
        {hasChildren ? (
          <button
            type="button"
            className="org-tree__toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Replier' : 'Déplier'}
          >
            {open ? (
              <ChevronDown size={16} strokeWidth={2} />
            ) : (
              <ChevronRight size={16} strokeWidth={2} />
            )}
          </button>
        ) : (
          <span className="org-tree__toggle-spacer" aria-hidden="true" />
        )}
        <span className={`org-tree__icon org-tree__icon--${node.type}`}>
          <Icon size={16} strokeWidth={2} aria-hidden="true" />
        </span>
        <div className="org-tree__info">
          <span className="org-tree__name">{node.name}</span>
          {node.manager ? (
            <span className="org-tree__manager">Responsable : {node.manager}</span>
          ) : null}
        </div>
        <span className="org-tree__count">{node.headcount} pers.</span>
      </div>
      {hasChildren && open ? (
        <OrgTree nodes={node.children!} depth={depth + 1} />
      ) : null}
    </li>
  )
}
