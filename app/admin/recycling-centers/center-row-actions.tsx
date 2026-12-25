"use client"

import { RowActions } from "@/components/shared/row-actions"
import { deleteCenterAction, toggleCenterAction } from "@/lib/actions/admin"
import type { RecyclingCenter } from "@/lib/types"

export function CenterRowActions({ center }: { center: RecyclingCenter }) {
  return (
    <RowActions
      name={center.name}
      active={center.isActive}
      onToggle={() => toggleCenterAction(center._id, !center.isActive)}
      onDelete={() => deleteCenterAction(center._id)}
    />
  )
}
