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
import { useQaData } from '@/context/QaDataContext'
import { AddBugModal } from './components/AddBugModal'
import { BugCard } from './components/BugCard'

export function BugsListPage() {
  const {
    apps,
    bugs,
    addBug,
    updateBugPriority,
    updateBugStatus,
    deleteBug,
  } = useQaData()

  const [filterApp, setFilterApp] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 6

  const filteredBugs =
    filterApp === 'all' ? bugs : bugs.filter((b) => b.appId === filterApp)

  const totalPages = Math.max(1, Math.ceil(filteredBugs.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedBugs = filteredBugs.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  )

  const selectedFilterLabel =
    filterApp === 'all'
      ? 'Semua Aplikasi'
      : (apps.find((a) => a.id === filterApp)?.name ?? 'Semua Aplikasi')

  return (
    <DashboardLayout title="Manajemen Bug — Daftar Bug">
      {/* Header Row with Filter & Add Bug Modal Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#17433F]">
            Daftar Bug & Prioritas
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Catat temuan bug per aplikasi, atur skala prioritas, dan pantau
            status perbaikannya.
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
              <span className="truncate">{selectedFilterLabel}</span>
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

          <AddBugModal apps={apps} onAddBug={addBug} />
        </div>
      </div>

      {/* Grid Card Daftar Bug */}
      <section className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Menampilkan {filteredBugs.length} bug
        </p>

        {filteredBugs.length === 0 ? (
          <Card className="border-slate-200/80 bg-white shadow-xs">
            <CardContent className="py-12 text-center text-sm text-slate-400">
              Belum ada bug tercatat pada filter ini.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {paginatedBugs.map((bug) => {
                const appName =
                  apps.find((a) => a.id === bug.appId)?.name ?? '-'
                return (
                  <BugCard
                    key={bug.id}
                    bug={bug}
                    appName={appName}
                    onUpdatePriority={updateBugPriority}
                    onUpdateStatus={updateBugStatus}
                    onDelete={deleteBug}
                  />
                )
              })}
            </div>

            <PaginationControls
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={filteredBugs.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </section>
    </DashboardLayout>
  )
}
