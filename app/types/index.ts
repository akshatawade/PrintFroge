import type { ReactNode , HTMLAttributes} from "react" 

// Data Types
export type Model = {
  id: number
  name: string
  description: string
  likes: number
  image: string
  category: string
  dateAdded: string
}

// Page Types
export type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>

// types.ts
export type ModelsPageProps = {
  searchParams: {
    query?: string | string[] // safer
  }
}


export type ModelDetailPageProps = {
    params: Promise<{
        id: string
    }>
}

// Components Types
export type ModelCardProps = {
    model: Model
}
// types/index.ts


export type PillProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  className?: string;
};

export type ModelsGridProps = {
    title: string
    models: Model[]
}
export type Category = {
    displayName: string
    slug: string
}

export type CategoriesData = {
    categories: Category[]
}
export type CategoryPageProps = {
    params: Promise<{
        categoryName: string
    }>
}
export type NavLinkProps = {
    href: string
    children: ReactNode
    isActive?: boolean;
}
export type GetModelsParams = {
    category?: string
}
