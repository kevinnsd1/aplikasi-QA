import { useState } from 'react'
import { AppWindow, Plus } from 'lucide-react'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '@/components/ui/select'
import type { CategoryItem } from '@/context/QaDataContext'

interface AddAppModalProps {
  categories: CategoryItem[]
  onAddApp: (categoryId: string, name: string, description: string) => void
}

export function AddAppModal({ categories, onAddApp }: AddAppModalProps) {
  const [open, setOpen] = useState(false)
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? '')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const selectedCatId = categoryId || categories[0]?.id || ''
  const selectedCatLabel =
    categories.find((c) => c.id === selectedCatId)?.name ?? 'Pilih kategori'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCatId || !name.trim()) return
    onAddApp(selectedCatId, name, description)
    setName('')
    setDescription('')
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="h-9 bg-[#558467] hover:bg-[#466E55] text-white font-semibold cursor-pointer gap-1.5" />
        }
      >
        <Plus className="size-4" />
        Tambah Aplikasi
      </DialogTrigger>

      <DialogContent className="sm:max-w-[460px] bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#17433F]">
            <AppWindow className="size-5 text-[#558467]" />
            Tambah Aplikasi Baru
          </DialogTitle>
          <DialogDescription>
            Pilih kategori lalu masukkan nama dan deskripsi aplikasi yang akan
            dipantau.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label htmlFor="modal-app-cat" className="text-xs font-semibold">
              Kategori Aplikasi
            </Label>
            <Select
              value={selectedCatId}
              onValueChange={(val) => {
                if (val) setCategoryId(val)
              }}
            >
              <SelectTrigger
                id="modal-app-cat"
                className="h-10 w-full bg-white border-slate-200 text-[#17433F]"
              >
                <span className="truncate">{selectedCatLabel}</span>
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
            <Label htmlFor="modal-app-name" className="text-xs font-semibold">
              Nama Aplikasi
            </Label>
            <Input
              id="modal-app-name"
              placeholder="Contoh: Aplikasi Helpdesk"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 bg-white"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="modal-app-desc" className="text-xs font-semibold">
              Deskripsi Singkat
            </Label>
            <Input
              id="modal-app-desc"
              placeholder="Deskripsi singkat aplikasi"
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
              disabled={!name.trim() || categories.length === 0}
              className="bg-[#558467] hover:bg-[#466E55] text-white font-semibold cursor-pointer"
            >
              Simpan Aplikasi
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

