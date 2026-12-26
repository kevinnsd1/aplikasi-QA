import { useEffect, useState } from 'react'
import { Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select'
import type { AppItem, CategoryItem } from '@/context/QaDataContext'

interface EditAppModalProps {
  app: AppItem | null
  categories: CategoryItem[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdateApp: (
    id: string,
    payload: { categoryId: string; name: string; description: string; pic?: string },
  ) => void
}

export function EditAppModal({
  app,
  categories,
  open,
  onOpenChange,
  onUpdateApp,
}: EditAppModalProps) {
  const [categoryId, setCategoryId] = useState('')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [pic, setPic] = useState('')

  useEffect(() => {
    if (open && app) {
      setCategoryId(app.categoryId)
      setName(app.name)
      setDescription(app.description ?? '')
      setPic(app.pic ?? '')
    }
  }, [open, app])

  const selectedCatName =
    categories.find((c) => c.id === categoryId)?.name ?? 'Pilih kategori'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!app || !categoryId || !name.trim()) return
    onUpdateApp(app.id, { categoryId, name, description, pic })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px] bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#17433F]">
            <Layers className="size-5 text-[#558467]" />
            Edit Aplikasi
          </DialogTitle>
          <DialogDescription>
            Perbarui kategori, nama, PIC, atau deskripsi aplikasi.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label htmlFor="edit-app-cat" className="text-xs font-semibold">
              Kategori
            </Label>
            <Select
              value={categoryId}
              onValueChange={(val) => {
                if (val) setCategoryId(val)
              }}
            >
              <SelectTrigger
                id="edit-app-cat"
                className="h-10 w-full bg-white border-slate-200 text-[#17433F]"
              >
                <span className="truncate">{selectedCatName}</span>
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-app-name" className="text-xs font-semibold">
              Nama Aplikasi
            </Label>
            <Input
              id="edit-app-name"
              placeholder="Contoh: Portal Akademik FIT"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 bg-white"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-app-pic" className="text-xs font-semibold">
              PIC (Opsional)
            </Label>
            <Input
              id="edit-app-pic"
              placeholder="Contoh: Raka Pratama"
              value={pic}
              onChange={(e) => setPic(e.target.value)}
              className="h-10 bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-app-desc" className="text-xs font-semibold">
              Deskripsi
            </Label>
            <Input
              id="edit-app-desc"
              placeholder="Deskripsi singkat aplikasi..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="h-10 bg-white"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="cursor-pointer"
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={!name.trim() || !categoryId}
              className="bg-[#17433F] hover:bg-[#102E2B] text-white font-semibold cursor-pointer"
            >
              Simpan Perubahan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

