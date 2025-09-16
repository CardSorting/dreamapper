import Link from 'next/link'
import { Category } from '@/lib/mockData'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link 
      href={`/categories/${category.id}`}
      className="card hover:shadow-md transition-all duration-200 group"
    >
      <div className="p-6 text-center">
        <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">
          {category.icon}
        </div>
        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
          {category.name}
        </h3>
        <p className="text-sm text-gray-500">
          {category.appCount.toLocaleString()} apps
        </p>
      </div>
    </Link>
  )
}
