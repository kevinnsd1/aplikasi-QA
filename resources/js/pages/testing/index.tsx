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
import { useQaData, type TestDocItem } from '@/context/QaDataContext'
import { AddTestDocModal } from './components/AddTestDocModal'
import { EditTestDocModal } from './components/EditTestDocModal'
import { TestDocCard } from './components/TestDocCard'

export function TestingDocsPage() {
  const {
    apps,
    testDocs,
    loading,
    addTestDoc,
    updateTestDoc,
    updateTestDocStatus,
    deleteTestDoc,
  } = useQaData()

  const [filterApp, setFilterApp] = useState<string>('all')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [editTarget, setEditTarget] = useState<TestDocItem | null>(null)
  const pageSize = 4

  const filteredDocs = testDocs.filter((doc) => {
    const matchApp = filterApp === 'all' || doc.appId === filterApp
    const matchStatus = filterStatus === 'all' || doc.status === filterStatus
    return matchApp && matchStatus
  })

  const totalPages = Math.max(1, Math.ceil(filteredDocs.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedDocs = filteredDocs.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  )

  const selectedAppLabel =
    filterApp === 'all'
      ? 'Semua Aplikasi'
      : (apps.find((a) => a.id === filterApp)?.name ?? 'Semua Aplikasi')

  const selectedStatusLabel =
    filterStatus === 'all' ? 'Semua Status' : filterStatus

  return (
    <DashboardLayout title="Dokumentasi Testing">
      {/* Header Row with Filters & Add Modal */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#17433F]">
            Dokumentasi Testing
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Catat hasil pengujian fitur aplikasi, langkah tes, hasil aktual, dan
            bukti screenshot.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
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
              className="h-9 flex-1 sm:flex-none sm:w-[190px] bg-white border-slate-200 text-xs font-medium text-[#17433F]"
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

          <Select
            value={filterStatus}
            onValueChange={(val) => {
              if (val) {
                setFilterStatus(val)
                setCurrentPage(1)
              }
            }}
          >
            <SelectTrigger
              aria-label="Filter status"
              className="h-9 flex-1 sm:flex-none sm:w-[140px] bg-white border-slate-200 text-xs font-medium text-[#17433F]"
            >
              <span className="truncate">{selectedStatusLabel}</span>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="Pass">Pass</SelectItem>
              <SelectItem value="Fail">Fail</SelectItem>
            </SelectContent>
          </Select>

          <AddTestDocModal apps={apps} onAddTestDoc={addTestDoc} />
        </div>
      </div>

      {/* Cards Grid */}
      <section className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Menampilkan {filteredDocs.length} dokumentasi pengujian
        </p>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Card key={idx} className="border-slate-200/80 bg-white shadow-xs">
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-5 w-24 rounded-full" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-16 w-full rounded-lg" />
                  <div className="grid grid-cols-2 gap-3">
                    <Skeleton className="h-12 w-full rounded-lg" />
                    <Skeleton className="h-12 w-full rounded-lg" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredDocs.length === 0 ? (
          <Card className="border-slate-200/80 bg-white shadow-xs">
            <CardContent className="py-12 text-center text-sm text-slate-400">
              Belum ada dokumentasi testing pada filter ini.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {paginatedDocs.map((doc) => {
                const appName =
                  apps.find((a) => a.id === doc.appId)?.name ?? '-'
                return (
                  <TestDocCard
                    key={doc.id}
                    doc={doc}
                    appName={appName}
                    onEdit={setEditTarget}
                    onUpdateStatus={updateTestDocStatus}
                    onDelete={deleteTestDoc}
                  />
                )
              })}
            </div>

            <PaginationControls
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={filteredDocs.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </section>

      <EditTestDocModal
        doc={editTarget}
        apps={apps}
        open={Boolean(editTarget)}
        onOpenChange={(open) => {
          if (!open) setEditTarget(null)
        }}
        onUpdateTestDoc={updateTestDoc}
      />
    </DashboardLayout>
  )
}

