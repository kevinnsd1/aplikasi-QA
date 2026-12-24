import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface PaginationControlsProps {
  currentPage: number
  totalPages: number
  totalItems: number
  pageSize: number
  onPageChange: (page: number) => void
}

export function PaginationControls({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationControlsProps) {
  if (totalItems === 0) return null

  const startItem = (currentPage - 1) * pageSize + 1
  const endItem = Math.min(currentPage * pageSize, totalItems)
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200/70">
      <p className="text-xs text-slate-500">
        Menampilkan{' '}
        <span className="font-semibold text-[#17433F]">
          {startItem}–{endItem}
        </span>{' '}
        dari <span className="font-semibold text-[#17433F]">{totalItems}</span>{' '}
        data
      </p>

      <div className="flex items-center gap-1.5">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="h-8 px-2 sm:px-2.5 text-xs bg-white border-slate-200 text-[#17433F] cursor-pointer"
        >
          <ChevronLeft className="size-4 sm:mr-1" />
          <span className="hidden sm:inline">Sebelumnya</span>
        </Button>

        {pages.map((page) => (
          <Button
            key={page}
            type="button"
            variant={page === currentPage ? 'default' : 'outline'}
            size="sm"
            onClick={() => onPageChange(page)}
            className={
              page === currentPage
                ? 'h-8 w-8 p-0 text-xs bg-[#17433F] hover:bg-[#102E2B] text-white cursor-pointer'
                : 'h-8 w-8 p-0 text-xs bg-white border-slate-200 text-[#17433F] cursor-pointer'
            }
          >
            {page}
          </Button>
        ))}

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="h-8 px-2 sm:px-2.5 text-xs bg-white border-slate-200 text-[#17433F] cursor-pointer"
        >
          <span className="hidden sm:inline">Selanjutnya</span>
          <ChevronRight className="size-4 sm:ml-1" />
        </Button>
      </div>
    </div>
  )
}

