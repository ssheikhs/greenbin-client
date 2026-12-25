"use client"

import { RowActions } from "@/components/shared/row-actions"
import { deleteAreaAction, toggleAreaAction } from "@/lib/actions/admin"
import type { Area } from "@/lib/types"

export function AreaRowActions({ area }: { area: Area }) {
  return (
    <RowActions
      name={area.name}
      active={area.isActive}
      onToggle={() => toggleAreaAction(area._id, !area.isActive)}
      onDelete={() => deleteAreaAction(area._id)}
    />
  )
}
