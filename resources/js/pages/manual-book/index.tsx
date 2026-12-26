import { useState } from 'react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { PaginationControls } from '@/components/PaginationControls'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { useQaData, type ManualBookItem } from '@/context/QaDataContext'
import { AddManualBookModal } from './components/AddManualBookModal'
import { EditManualBookModal } from './components/EditManualBookModal'
import { ManualBookCard } from './components/ManualBookCard'

export function ManualBookPage() {
  const {
    apps,
    manualBooks,
    loading,
    addManualBook,
    updateManualBook,
    deleteManualBook,
  } = useQaData()
  const [filterApp, setFilterApp] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [editTarget, setEditTarget] = useState<ManualBookItem | null>(null)
  const pageSize = 6

  const filteredBooks =
    filterApp === 'all'
      ? manualBooks
      : manualBooks.filter((b) => b.appId === filterApp)

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedBooks = filteredBooks.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  )

  const selectedAppLabel =
    filterApp === 'all'
      ? 'Semua Aplikasi'
      : (apps.find((a) => a.id === filterApp)?.name ?? 'Semua Aplikasi')

  return (
    <DashboardLayout title="Manual Book">
      {/* Header Row with Filter & Upload Modal */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#17433F]">
            Manual Book Aplikasi
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Unggah dan kelola buku panduan (PDF) lengkap dengan foto cover dan
            deskripsi untuk setiap aplikasi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <Select
            value={filterApp}
            onValueChange={(val) => {
              if (val) {
                setFilterApp(val)
                setCurrentPage(1)
              }
            }}
          >
            <SelectTrigger
              aria-label="Filter aplikasi"
              className="h-9 flex-1 sm:flex-none sm:w-[200px] bg-white border-slate-200 text-xs font-medium text-[#17433F]"
            >
              <span className="truncate">{selectedAppLabel}</span>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Aplikasi</SelectItem>
              {apps.map((app) => (
                <SelectItem key={app.id} value={app.id}>
                  {app.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <AddManualBookModal apps={apps} onAddManualBook={addManualBook} />
        </div>
      </div>

      {/* Cards Grid */}
      <section className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Menampilkan {filteredBooks.length} manual book
        </p>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <Card key={idx} className="border-slate-200/80 bg-white shadow-xs overflow-hidden">
                <Skeleton className="h-36 w-full rounded-none" />
                <CardContent className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-20 rounded-full" />
                    <Skeleton className="h-4 w-12 rounded-full" />
                  </div>
                  <Skeleton className="h-5 w-4/5" />
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredBooks.length === 0 ? (
          <Card className="border-slate-200/80 bg-white shadow-xs">
            <CardContent className="py-12 text-center text-sm text-slate-400">
              Belum ada manual book pada filter ini.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {paginatedBooks.map((book) => {
                const appName =
                  apps.find((a) => a.id === book.appId)?.name ?? '-'
                return (
                  <ManualBookCard
                    key={book.id}
                    book={book}
                    appName={appName}
                    onEdit={setEditTarget}
                    onDelete={deleteManualBook}
                  />
                )
              })}
            </div>

            <PaginationControls
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={filteredBooks.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </section>

      <EditManualBookModal
        book={editTarget}
        apps={apps}
        open={Boolean(editTarget)}
        onOpenChange={(open) => {
          if (!open) setEditTarget(null)
        }}
        onUpdateManualBook={updateManualBook}
      />
    </DashboardLayout>
  )
}

