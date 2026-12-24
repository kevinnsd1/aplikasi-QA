import { useState } from 'react'
import { Eye, Trash2 } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { PaginationControls } from '@/components/PaginationControls'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select'
import { useQaData, type AppItem } from '@/context/QaDataContext'
import { AddAppModal } from './components/AddAppModal'

export function AppsPage() {
  const { categories, apps, bugs, addApp, deleteApp } = useQaData()
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [deleteTarget, setDeleteTarget] = useState<{
    id: string
    name: string
  } | null>(null)
  const [detailTarget, setDetailTarget] = useState<AppItem | null>(null)
  const pageSize = 5

  const filteredApps =
    filterCategory === 'all'
      ? apps
      : apps.filter((a) => a.categoryId === filterCategory)

  const totalPages = Math.max(1, Math.ceil(filteredApps.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedApps = filteredApps.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  )

  const selectedFilterCatLabel =
    filterCategory === 'all'
      ? 'Semua Kategori'
      : (categories.find((c) => c.id === filterCategory)?.name ??
        'Semua Kategori')

  return (
    <DashboardLayout title="Manajemen Bug — Daftar Aplikasi">
      {/* Header Row with Filter & Add App Modal */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#17433F]">
            Daftar Aplikasi
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Tambahkan dan kelola aplikasi di bawah masing-masing kategori.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <Select
            value={filterCategory}
            onValueChange={(val) => {
              if (val) {
                setFilterCategory(val)
                setCurrentPage(1)
              }
            }}
          >
            <SelectTrigger
              aria-label="Filter kategori"
              className="h-9 flex-1 sm:flex-none sm:w-[190px] bg-white border-slate-200 text-xs font-medium text-[#17433F]"
            >
              <span className="truncate">{selectedFilterCatLabel}</span>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Kategori</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <AddAppModal categories={categories} onAddApp={addApp} />
        </div>
      </div>

      {/* Tabel Daftar Aplikasi */}
      <Card className="border-slate-200/80 bg-white shadow-xs">
        <CardHeader>
          <CardTitle className="text-base font-bold text-[#17433F]">
            Daftar Aplikasi ({filteredApps.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Nama Aplikasi</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Deskripsi</th>
                  <th className="py-3 px-4 text-center">Total Bug</th>
                  <th className="py-3 px-4 text-center">Critical</th>
                  <th className="py-3 pl-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {paginatedApps.map((app) => {
                  const catName =
                    categories.find((c) => c.id === app.categoryId)?.name ?? '-'
                  const appBugs = bugs.filter((b) => b.appId === app.id)
                  const criticalCount = appBugs.filter(
                    (b) => b.priority === 'Critical' && b.status !== 'Solved',
                  ).length
                  return (
                    <tr
                      key={app.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3.5 pr-4 font-semibold text-[#17433F]">
                        {app.name}
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge variant="info">{catName}</Badge>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {app.description || '-'}
                      </td>
                      <td className="py-3.5 px-4 text-center font-semibold text-slate-700">
                        {appBugs.length}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {criticalCount > 0 ? (
                          <Badge variant="danger">
                            {criticalCount} Critical
                          </Badge>
                        ) : (
                          <span className="text-xs text-slate-400">0</span>
                        )}
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setDetailTarget(app)}
                            className="size-8 text-slate-400 hover:text-[#17433F] cursor-pointer"
                            aria-label={`Detail aplikasi ${app.name}`}
                          >
                            <Eye className="size-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              setDeleteTarget({ id: app.id, name: app.name })
                            }
                            className="size-8 text-slate-400 hover:text-rose-600 cursor-pointer"
                            aria-label={`Hapus aplikasi ${app.name}`}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
                {filteredApps.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-8 text-center text-xs text-slate-400"
                    >
                      Belum ada aplikasi pada kategori ini.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <PaginationControls
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={filteredApps.length}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
          />
        </CardContent>
      </Card>

      <Dialog
        open={Boolean(detailTarget)}
        onOpenChange={(open) => {
          if (!open) setDetailTarget(null)
        }}
      >
        <DialogContent className="sm:max-w-[500px] bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#17433F]">
              Detail Aplikasi — {detailTarget?.name}
            </DialogTitle>
            <DialogDescription>
              {categories.find((c) => c.id === detailTarget?.categoryId)?.name ??
                '-'}{' '}
              • {detailTarget?.description || 'Tidak ada deskripsi'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 pt-1">
            <span className="block text-xs font-semibold text-slate-400">
              Daftar Bug Terkait
            </span>
            <ul className="space-y-1.5 text-sm">
              {bugs
                .filter((b) => b.appId === detailTarget?.id)
                .map((b) => (
                  <li
                    key={b.id}
                    className="flex items-center justify-between gap-2 rounded-lg bg-[#F7F8F6] px-3 py-2"
                  >
                    <span className="truncate font-medium text-[#17433F]">
                      {b.title}
                    </span>
                    <Badge
                      variant={
                        b.priority === 'Critical'
                          ? 'danger'
                          : b.priority === 'High'
                            ? 'warning'
                            : 'info'
                      }
                    >
                      {b.priority}
                    </Badge>
                  </li>
                ))}
              {bugs.filter((b) => b.appId === detailTarget?.id).length ===
                0 && (
                <li className="text-xs text-slate-400">
                  Belum ada bug tercatat pada aplikasi ini.
                </li>
              )}
            </ul>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        title="Hapus Aplikasi"
        description={`Anda yakin ingin menghapus aplikasi "${deleteTarget?.name ?? ''}" beserta seluruh bug di dalamnya?`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        onConfirm={() => {
          if (deleteTarget) deleteApp(deleteTarget.id)
        }}
      />
    </DashboardLayout>
  )
}

