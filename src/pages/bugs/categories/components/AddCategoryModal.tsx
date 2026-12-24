import { useState } from 'react'
import { FolderPlus, Plus } from 'lucide-react'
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

interface AddCategoryModalProps {
  onAddCategory: (name: string, description: string) => void
}

export function AddCategoryModal({ onAddCategory }: AddCategoryModalProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onAddCategory(name, description)
    setName('')
    setDescription('')
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="h-9 bg-[#17433F] hover:bg-[#102E2B] text-white font-semibold cursor-pointer gap-1.5" />
        }
      >
        <Plus className="size-4" />
        Tambah Kategori
      </DialogTrigger>

      <DialogContent className="sm:max-w-[460px] bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#17433F]">
            <FolderPlus className="size-5 text-[#558467]" />
            Tambah Kategori Aplikasi
          </DialogTitle>
          <DialogDescription>
            Buat kategori baru untuk mengelompokkan aplikasi yang akan diuji
            (mis. Web Internal, Mobile App, API Service).
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label htmlFor="modal-cat-name" className="text-xs font-semibold">
              Nama Kategori
            </Label>
            <Input
              id="modal-cat-name"
              placeholder="Contoh: API Service"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 bg-white"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="modal-cat-desc" className="text-xs font-semibold">
              Deskripsi Singkat
            </Label>
            <Input
              id="modal-cat-desc"
              placeholder="Contoh: Layanan backend dan integrasi sistem"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="h-10 bg-white"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="cursor-pointer"
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={!name.trim()}
              className="bg-[#17433F] hover:bg-[#102E2B] text-white font-semibold cursor-pointer"
            >
              Simpan Kategori
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

