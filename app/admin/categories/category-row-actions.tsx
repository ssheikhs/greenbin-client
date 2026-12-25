"use client"

import { RowActions } from "@/components/shared/row-actions"
import { deleteCategoryAction, toggleCategoryAction } from "@/lib/actions/admin"
import type { Category } from "@/lib/types"

export function CategoryRowActions({ category }: { category: Category }) {
  return (
    <RowActions
      name={category.name}
      active={category.isActive}
      inUse={(category.usageCount ?? 0) > 0}
      onToggle={() => toggleCategoryAction(category._id, !category.isActive)}
      onDelete={() => deleteCategoryAction(category._id)}
    />
  )
}
