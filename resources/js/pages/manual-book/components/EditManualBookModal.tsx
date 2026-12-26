import { useEffect, useState } from 'react'
import { BookOpen, FileText, ImagePlus, X } from 'lucide-react'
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
import type { AppItem, ManualBookItem } from '@/context/QaDataContext'

interface EditManualBookModalProps {
  book: ManualBookItem | null
  apps: AppItem[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdateManualBook: (id: string, book: Omit<ManualBookItem, 'id'>) => void
}

function todayISO(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function EditManualBookModal({
  book,
  apps,
  open,
  onOpenChange,
  onUpdateManualBook,
}: EditManualBookModalProps) {
  const [appId, setAppId] = useState('')
  const [title, setTitle] = useState('')
  const [version, setVersion] = useState('v1.0')
  const [description, setDescription] = useState('')
  const [coverUrl, setCoverUrl] = useState<string | undefined>(undefined)
  const [pdfName, setPdfName] = useState('')
  const [pdfUrl, setPdfUrl] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (open && book) {
      setAppId(book.appId)
      setTitle(book.title)
      setVersion(book.version)
      setDescription(book.description ?? '')
      setCoverUrl(book.coverUrl)
      setPdfName(book.pdfName)
      setPdfUrl(book.pdfUrl)
    }
  }, [open, book])

  const selectedAppName =
    apps.find((a) => a.id === appId)?.name ?? 'Pilih aplikasi'

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') setCoverUrl(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handlePdfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPdfName(file.name)
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') setPdfUrl(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!book || !appId || !title.trim() || !pdfName) return

    onUpdateManualBook(book.id, {
      appId,
      title: title.trim(),
      description: description.trim() || '-',
      version: version.trim() || 'v1.0',
      updatedAt: todayISO(),
      coverUrl,
      pdfName,
      pdfUrl,
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[680px] max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#17433F]">
            <BookOpen className="size-5 text-[#558467]" />
            Edit Manual Book — {book?.id}
          </DialogTitle>
          <DialogDescription>
            Perbarui judul, versi, deskripsi, foto cover, atau file PDF manual
            book.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 space-y-1.5">
              <Label htmlFor="edit-mb-app" className="text-xs font-semibold">
                Aplikasi
              </Label>
              <Select
                value={appId}
                onValueChange={(val) => {
                  if (val) setAppId(val)
                }}
              >
                <SelectTrigger
                  id="edit-mb-app"
                  className="h-10 w-full bg-white border-slate-200 text-[#17433F]"
                >
                  <span className="truncate">{selectedAppName}</span>
                </SelectTrigger>
                <SelectContent>
                  {apps.map((app) => (
                    <SelectItem key={app.id} value={app.id}>
                      {app.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-mb-version" className="text-xs font-semibold">
                Versi
              </Label>
              <Input
                id="edit-mb-version"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className="h-10 bg-white"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-mb-title" className="text-xs font-semibold">
              Judul Manual Book
            </Label>
            <Input
              id="edit-mb-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-10 bg-white"
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-mb-desc" className="text-xs font-semibold">
              Deskripsi
            </Label>
            <textarea
              id="edit-mb-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm text-[#17433F] focus:outline-none focus:ring-2 focus:ring-[#17433F]/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">
                Foto Cover (Opsional)
              </Label>
              {coverUrl ? (
                <div className="relative rounded-xl border border-slate-200 overflow-hidden bg-slate-50 h-28">
                  <img
                    src={coverUrl}
                    alt="Preview cover manual book"
                    className="h-full w-full object-cover"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setCoverUrl(undefined)}
                    className="absolute top-2 right-2 size-7 rounded-full bg-white/90 text-slate-600 hover:text-rose-600 shadow-xs cursor-pointer"
                    aria-label="Hapus cover"
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 bg-[#F7F8F6] px-4 h-28 text-center cursor-pointer hover:border-[#558467] transition-colors">
                  <ImagePlus className="size-5 text-[#558467]" />
                  <span className="text-xs font-medium text-[#17433F]">
                    Pilih foto cover
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleCoverChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">
                File Manual Book (PDF) *
              </Label>
              {pdfName ? (
                <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[#558467]/40 bg-[#558467]/10 px-4 h-28 text-center relative">
                  <FileText className="size-6 text-[#17433F]" />
                  <span className="w-full truncate text-xs font-semibold text-[#17433F]">
                    {pdfName}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setPdfName('')
                      setPdfUrl(undefined)
                    }}
                    className="absolute top-2 right-2 size-7 rounded-full bg-white/80 text-slate-500 hover:text-rose-600 cursor-pointer"
                    aria-label="Ganti file PDF"
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-[#4B1426]/40 bg-[#4B1426]/5 px-4 h-28 text-center cursor-pointer hover:border-[#4B1426] transition-colors">
                  <FileText className="size-5 text-[#4B1426]" />
                  <span className="text-xs font-medium text-[#4B1426]">
                    Upload file PDF
                  </span>
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handlePdfChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>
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
              disabled={!title.trim() || !pdfName || !appId}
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

