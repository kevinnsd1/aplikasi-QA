import { useState } from 'react'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { PaginationControls } from '@/components/PaginationControls'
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
import { Skeleton } from '@/components/ui/skeleton'
import { useQaData, type CategoryItem } from '@/context/QaDataContext'
import { AddCategoryModal } from './components/AddCategoryModal'
import { EditCategoryModal } from './components/EditCategoryModal'

export function CategoriesPage() {
  const {
    categories,
    apps,
    loading,
    addCategory,
    updateCategory,
    deleteCategory,
  } = useQaData()
  const [currentPage, setCurrentPage] = useState(1)
  const [editTarget, setEditTarget] = useState<CategoryItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<{
    id: string
    name: string
  } | null>(null)
  const [detailTarget, setDetailTarget] = useState<CategoryItem | null>(null)
  const pageSize = 5

  const totalPages = Math.max(1, Math.ceil(categories.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedCategories = categories.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  )

  return (
    <DashboardLayout title="Manajemen Bug — Kategori Aplikasi">
      {/* Header Row with Add Category Modal */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#17433F]">
            Kategori Aplikasi
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola pengelompokan kategori aplikasi yang akan diuji oleh tim QA.
          </p>
        </div>

        <AddCategoryModal onAddCategory={addCategory} />
      </div>

      {/* Tabel Kategori */}
      <Card className="border-slate-200/80 bg-white shadow-xs">
        <CardHeader>
          <CardTitle className="text-base font-bold text-[#17433F]">
            Daftar Kategori ({categories.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Nama Kategori</th>
                  <th className="py-3 px-4">Deskripsi</th>
                  <th className="py-3 px-4 text-center">Jumlah Aplikasi</th>
                  <th className="py-3 pl-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {loading ? (
                  Array.from({ length: 4 }).map((_, idx) => (
                    <tr key={idx}>
                      <td className="py-3.5 pr-4">
                        <Skeleton className="h-4 w-32" />
                      </td>
                      <td className="py-3.5 px-4">
                        <Skeleton className="h-4 w-56" />
                      </td>
                      <td className="py-3.5 px-4">
                        <Skeleton className="h-4 w-20 mx-auto" />
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex gap-1">
                          <Skeleton className="size-8 rounded-md" />
                          <Skeleton className="size-8 rounded-md" />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <>
                {paginatedCategories.map((cat) => {
                  const appCount = apps.filter(
                    (a) => a.categoryId === cat.id,
                  ).length
                  return (
                    <tr
                      key={cat.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3.5 pr-4 font-semibold text-[#17433F]">
                        {cat.name}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {cat.description || '-'}
                      </td>
                      <td className="py-3.5 px-4 text-center font-semibold text-[#558467]">
                        {appCount} aplikasi
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setDetailTarget(cat)}
                            className="size-8 text-slate-400 hover:text-[#17433F] cursor-pointer"
                            aria-label={`Detail kategori ${cat.name}`}
                          >
                            <Eye className="size-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditTarget(cat)}
                            className="size-8 text-slate-400 hover:text-[#558467] cursor-pointer"
                            aria-label={`Edit kategori ${cat.name}`}
                          >
                            <Pencil className="size-4" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              setDeleteTarget({ id: cat.id, name: cat.name })
                            }
                            className="size-8 text-slate-400 hover:text-rose-600 cursor-pointer"
                            aria-label={`Hapus kategori ${cat.name}`}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
                {categories.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-8 text-center text-xs text-slate-400"
                    >
                      Belum ada kategori aplikasi.
                    </td>
                  </tr>
                )}
                  </>
                )}
              </tbody>
            </table>
          </div>
          <PaginationControls
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={categories.length}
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
        <DialogContent className="sm:max-w-[460px] bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#17433F]">
              Detail Kategori — {detailTarget?.name}
            </DialogTitle>
            <DialogDescription>
              {detailTarget?.description || 'Tidak ada deskripsi'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 pt-1">
            <span className="block text-xs font-semibold text-slate-400">
              Aplikasi dalam Kategori Ini
            </span>
            <ul className="space-y-1.5 text-sm">
              {apps
                .filter((a) => a.categoryId === detailTarget?.id)
                .map((app) => (
                  <li
                    key={app.id}
                    className="rounded-lg bg-[#F7F8F6] px-3 py-2 font-medium text-[#17433F]"
                  >
                    {app.name}
                  </li>
                ))}
              {apps.filter((a) => a.categoryId === detailTarget?.id).length ===
                0 && (
                <li className="text-xs text-slate-400">
                  Belum ada aplikasi di kategori ini.
                </li>
              )}
            </ul>
          </div>
        </DialogContent>
      </Dialog>

      <EditCategoryModal
        category={editTarget}
        open={Boolean(editTarget)}
        onOpenChange={(open) => {
          if (!open) setEditTarget(null)
        }}
        onUpdateCategory={updateCategory}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        title="Hapus Kategori"
        description={`Anda yakin ingin menghapus kategori "${deleteTarget?.name ?? ''}" beserta seluruh aplikasi di dalamnya?`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        onConfirm={() => {
          if (deleteTarget) deleteCategory(deleteTarget.id)
        }}
      />
    </DashboardLayout>
  )
}

