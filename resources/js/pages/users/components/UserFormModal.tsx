import { useEffect, useState } from 'react'
import { Plus, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { UserItem } from '@/context/QaDataContext'
import { ApiError } from '@/lib/api'

interface UserFormModalProps {
  mode: 'create' | 'edit'
  user?: UserItem | null
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onSubmit: (payload: {
    name: string
    email: string
    password: string
  }) => Promise<void>
}

export function UserFormModal({
  mode,
  user,
  open: controlledOpen,
  onOpenChange,
  onSubmit,
}: UserFormModalProps) {
  const [internalOpen, setInternalOpen] = useState(false)
  const open = controlledOpen ?? internalOpen
  const setOpen = onOpenChange ?? setInternalOpen

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      setName(user?.name ?? '')
      setEmail(user?.email ?? '')
      setPassword('')
      setError(null)
    }
  }, [open, user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    if (mode === 'create' && password.length < 6) {
      setError('Password minimal 6 karakter.')
      return
    }
    if (mode === 'edit' && password.length > 0 && password.length < 6) {
      setError('Password baru minimal 6 karakter.')
      return
    }

    try {
      setSubmitting(true)
      setError(null)
      await onSubmit({
        name: name.trim(),
        email: email.trim(),
        password,
      })
      setOpen(false)
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
      } else {
        setError('Gagal menyimpan data user.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {mode === 'create' && (
        <DialogTrigger
          render={
            <Button className="h-9 bg-[#17433F] hover:bg-[#102E2B] text-white font-semibold cursor-pointer gap-1.5" />
          }
        >
          <Plus className="size-4" />
          Tambah User
        </DialogTrigger>
      )}

      <DialogContent className="sm:max-w-[460px] bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#17433F]">
            <UserPlus className="size-5 text-[#558467]" />
            {mode === 'create' ? 'Tambah User Baru' : 'Edit Data User'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'create'
              ? 'Tambahkan akun anggota tim QA atau PIC aplikasi.'
              : 'Perbarui nama, email, atau password user.'}
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label htmlFor="user-name" className="text-xs font-semibold">
              Nama Lengkap
            </Label>
            <Input
              id="user-name"
              placeholder="Contoh: Raka Pratama"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 bg-white"
              required
              disabled={submitting}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="user-email" className="text-xs font-semibold">
              Email
            </Label>
            <Input
              id="user-email"
              type="email"
              placeholder="nama@vero.test"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 bg-white"
              required
              disabled={submitting}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="user-password" className="text-xs font-semibold">
              {mode === 'create'
                ? 'Password'
                : 'Password Baru (kosongkan jika tidak diubah)'}
            </Label>
            <Input
              id="user-password"
              type="password"
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10 bg-white"
              required={mode === 'create'}
              disabled={submitting}
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="cursor-pointer"
              disabled={submitting}
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={submitting || !name.trim() || !email.trim()}
              className="bg-[#17433F] hover:bg-[#102E2B] text-white font-semibold cursor-pointer"
            >
              {submitting
                ? 'Menyimpan...'
                : mode === 'create'
                  ? 'Simpan User'
                  : 'Update User'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

