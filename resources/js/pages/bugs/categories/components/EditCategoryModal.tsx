import { useEffect, useState } from 'react'
import { FolderPen } from 'lucide-react'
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
import type { CategoryItem } from '@/context/QaDataContext'

interface EditCategoryModalProps {
  category: CategoryItem | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdateCategory: (id: string, name: string, description: string) => void
}

export function EditCategoryModal({
  category,
  open,
  onOpenChange,
  onUpdateCategory,
}: EditCategoryModalProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (open && category) {
      setName(category.name)
      setDescription(category.description ?? '')
    }
  }, [open, category])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!category || !name.trim()) return
    onUpdateCategory(category.id, name, description)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[460px] bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#17433F]">
            <FolderPen className="size-5 text-[#558467]" />
            Edit Kategori Aplikasi
          </DialogTitle>
          <DialogDescription>
            Perbarui nama atau deskripsi kategori aplikasi.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label htmlFor="edit-cat-name" className="text-xs font-semibold">
              Nama Kategori
            </Label>
            <Input
              id="edit-cat-name"
              placeholder="Contoh: Web Internal"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 bg-white"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-cat-desc" className="text-xs font-semibold">
              Deskripsi
            </Label>
            <Input
              id="edit-cat-desc"
              placeholder="Deskripsi singkat kategori..."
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
              disabled={!name.trim()}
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

