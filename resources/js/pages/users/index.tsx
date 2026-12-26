import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { PaginationControls } from '@/components/PaginationControls'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { useAuth } from '@/context/AuthContext'
import { useQaData, type UserItem } from '@/context/QaDataContext'
import { ApiError } from '@/lib/api'
import { UserFormModal } from './components/UserFormModal'

export function UsersPage() {
  const { user: currentUser } = useAuth()
  const { users, loading, addUser, updateUser, deleteUser } = useQaData()
  const [search, setSearch] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [editTarget, setEditTarget] = useState<UserItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<UserItem | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)
  const pageSize = 6

  const filteredUsers = users.filter((u) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    )
  })

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedUsers = filteredUsers.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  )

  return (
    <DashboardLayout title="Manajemen User">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#17433F]">
            Manajemen User
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Kelola akun tim QA dan PIC aplikasi yang memiliki akses ke Vero.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <Input
            placeholder="Cari nama atau email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setCurrentPage(1)
            }}
            className="h-9 flex-1 sm:w-[220px] bg-white border-slate-200 text-xs"
          />
          <UserFormModal mode="create" onSubmit={addUser} />
        </div>
      </div>

      {actionError && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
          {actionError}
        </div>
      )}

      <Card className="border-slate-200/80 bg-white shadow-xs">
        <CardHeader>
          <CardTitle className="text-base font-bold text-[#17433F]">
            Daftar User ({loading ? '...' : filteredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 pr-4">Nama</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Terdaftar</th>
                  <th className="py-3 pl-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {loading ? (
                  Array.from({ length: 5 }).map((_, idx) => (
                    <tr key={idx}>
                      <td className="py-3.5 pr-4">
                        <Skeleton className="h-4 w-36" />
                      </td>
                      <td className="py-3.5 px-4">
                        <Skeleton className="h-4 w-48" />
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <Skeleton className="h-5 w-16 mx-auto rounded-full" />
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <Skeleton className="h-4 w-24 mx-auto" />
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex gap-1.5">
                          <Skeleton className="size-8 rounded-md" />
                          <Skeleton className="size-8 rounded-md" />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : paginatedUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-8 text-center text-xs text-slate-400"
                    >
                      Belum ada user yang cocok dengan pencarian.
                    </td>
                  </tr>
                ) : (
                  paginatedUsers.map((u) => {
                    const isSelf = currentUser?.id === u.id
                    return (
                      <tr
                        key={u.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-3.5 pr-4 font-semibold text-[#17433F]">
                          {u.name}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{u.email}</td>
                        <td className="py-3.5 px-4 text-center">
                          {isSelf ? (
                            <Badge variant="success">Akun Aktif</Badge>
                          ) : (
                            <Badge variant="info">Anggota</Badge>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-center text-xs text-slate-500">
                          {u.createdAt || '-'}
                        </td>
                        <td className="py-3.5 pl-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setActionError(null)
                                setEditTarget(u)
                              }}
                              className="size-8 text-slate-400 hover:text-[#17433F] cursor-pointer"
                              aria-label={`Edit user ${u.name}`}
                            >
                              <Pencil className="size-4" />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              disabled={isSelf}
                              onClick={() => {
                                setActionError(null)
                                setDeleteTarget(u)
                              }}
                              className="size-8 text-slate-400 hover:text-rose-600 cursor-pointer disabled:opacity-40"
                              aria-label={`Hapus user ${u.name}`}
                            >
                              <Trash2 className="size-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>

          {!loading && (
            <PaginationControls
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={filteredUsers.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
            />
          )}
        </CardContent>
      </Card>

      <UserFormModal
        mode="edit"
        user={editTarget}
        open={Boolean(editTarget)}
        onOpenChange={(open) => {
          if (!open) setEditTarget(null)
        }}
        onSubmit={async (payload) => {
          if (!editTarget) return
          await updateUser(editTarget.id, {
            name: payload.name,
            email: payload.email,
            ...(payload.password ? { password: payload.password } : {}),
          })
        }}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        title="Hapus User"
        description={`Anda yakin ingin menghapus akun "${deleteTarget?.name ?? ''}" (${deleteTarget?.email ?? ''})?`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        onConfirm={() => {
          if (!deleteTarget) return
          void deleteUser(deleteTarget.id).catch((err) => {
            setActionError(
              err instanceof ApiError ? err.message : 'Gagal menghapus user.',
            )
          })
        }}
      />
    </DashboardLayout>
  )
}

