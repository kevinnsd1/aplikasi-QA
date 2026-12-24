import { useState } from 'react'
import {
  BookOpen,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  Trash2,
} from 'lucide-react'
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
import type { ManualBookItem } from '@/context/QaDataContext'

interface ManualBookCardProps {
  book: ManualBookItem
  appName: string
  onDelete: (id: string) => void
}

export function ManualBookCard({
  book,
  appName,
  onDelete,
}: ManualBookCardProps) {
  const [detailOpen, setDetailOpen] = useState(false)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)

  return (
    <>
      <Card className="border-slate-200/80 bg-white shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between pt-0">
        <div>
          {/* Cover Image or Placeholder */}
          {book.coverUrl ? (
            <div className="h-40 w-full overflow-hidden bg-slate-100 border-b border-slate-100">
              <img
                src={book.coverUrl}
                alt={book.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="h-40 w-full bg-gradient-to-br from-[#17433F] via-[#275C54] to-[#558467] flex flex-col items-center justify-center text-[#EFEABB] p-4 text-center">
              <BookOpen className="size-9 mb-2 opacity-90" />
              <span className="text-xs font-semibold tracking-wide uppercase opacity-80">
                Manual Book PDF
              </span>
            </div>
          )}

          <CardHeader className="pb-2.5 pt-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="truncate rounded-md bg-[#558467]/10 px-2 py-0.5 text-[11px] font-semibold text-[#17433F]">
                  {appName}
                </span>
                <Badge variant="info">{book.version}</Badge>
              </div>
              <div className="flex items-center gap-0.5 shrink-0">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setDetailOpen(true)}
                  className="size-7 text-slate-400 hover:text-[#17433F] cursor-pointer"
                  aria-label={`Detail ${book.title}`}
                >
                  <Eye className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setConfirmDeleteOpen(true)}
                  className="size-7 text-slate-400 hover:text-rose-600 cursor-pointer"
                  aria-label={`Hapus ${book.title}`}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>

            <CardTitle className="text-base font-bold leading-snug text-[#17433F]">
              {book.title}
            </CardTitle>
          </CardHeader>

          <CardContent className="pb-4 space-y-3">
            <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
              {book.description}
            </p>

            <div className="flex items-center gap-2 rounded-lg bg-[#F7F8F6] px-2.5 py-2 text-xs text-[#17433F]">
              <FileText className="size-4 text-[#4B1426] shrink-0" />
              <span className="truncate font-medium">{book.pdfName}</span>
            </div>
          </CardContent>
        </div>

        <CardContent className="pt-3 pb-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
            <Calendar className="size-3.5" />
            {book.updatedAt}
          </span>

          {book.pdfUrl ? (
            <a
              href={book.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#4B1426] hover:bg-[#3A0F1D] px-3 py-1.5 text-xs font-semibold text-[#EFEABB] transition-colors"
            >
              Buka PDF
              <ExternalLink className="size-3.5" />
            </a>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setDetailOpen(true)}
              className="h-8 text-xs border-slate-200 text-[#17433F] cursor-pointer"
            >
              Lihat Detail
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Detail Modal */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="sm:max-w-[540px] max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#17433F]">{book.title}</DialogTitle>
            <DialogDescription>
              {appName} • {book.version} • Diperbarui {book.updatedAt}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-1 text-sm">
            {book.coverUrl && (
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  className="max-h-64 w-full object-contain"
                />
              </div>
            )}

            <div>
              <span className="block text-xs font-semibold text-slate-400 mb-1">
                Deskripsi
              </span>
              <p className="text-slate-600 leading-relaxed">
                {book.description}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F7F8F6] p-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="size-5 text-[#4B1426] shrink-0" />
                <div className="min-w-0">
                  <span className="block text-xs font-semibold text-[#17433F] truncate">
                    {book.pdfName}
                  </span>
                  <span className="block text-[11px] text-slate-400">
                    Dokumen PDF Manual Book
                  </span>
                </div>
              </div>
              {book.pdfUrl && (
                <a
                  href={book.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#4B1426] hover:bg-[#3A0F1D] px-3 py-1.5 text-xs font-semibold text-[#EFEABB] shrink-0"
                >
                  Buka PDF
                  <ExternalLink className="size-3.5" />
                </a>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={confirmDeleteOpen}
        onOpenChange={setConfirmDeleteOpen}
        title="Hapus Manual Book"
        description={`Anda yakin ingin menghapus manual book "${book.title}"?`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        onConfirm={() => onDelete(book.id)}
      />
    </>
  )
}

