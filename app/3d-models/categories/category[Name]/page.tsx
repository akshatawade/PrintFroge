import ModelsGrid from "@/app/Components/ModelsGrid"

import type { CategoryPageProps } from "@/app/types"
import { getModels } from "@/app/lib/models"
import { getCategoryBySlug } from "@/app/lib/categories"

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categoryName } = await params
  const category = getCategoryBySlug(categoryName)
  const models = await getModels({ category: categoryName })

  return <ModelsGrid title={category.displayName} models={models} />
}