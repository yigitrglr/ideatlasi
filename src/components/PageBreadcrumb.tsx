import { Link } from 'react-router-dom'

interface PageBreadcrumbProps {
  current: string
}

function PageBreadcrumb({ current }: PageBreadcrumbProps) {
  return (
    <nav aria-label="Sayfa yolu" className="text-xs sm:text-sm text-muted-foreground mb-2">
      <ol className="flex items-center gap-1.5">
        <li>
          <Link to="/" className="hover:text-foreground underline-offset-2 hover:underline">
            Ana Menü
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-foreground font-medium">
          {current}
        </li>
      </ol>
    </nav>
  )
}

export default PageBreadcrumb
