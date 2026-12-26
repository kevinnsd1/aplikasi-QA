import { useState } from 'react'
import { Calendar, Eye, Image as ImageIcon, Pencil, Trash2 } from 'lucide-react'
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
  SelectValue,
} from '@/components/ui/select'
import type { TestDocItem, TestStatus } from '@/context/QaDataContext'

interface TestDocCardProps {
  doc: TestDocItem
  appName: string
  onEdit: (doc: TestDocItem) => void
  onUpdateStatus: (id: string, status: TestStatus) => void
  onDelete: (id: string) => void
}

export function TestDocCard({
  doc,
  appName,
  onEdit,
  onUpdateStatus,
  onDelete,
}: TestDocCardProps) {
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)

  return (
    <>
      <Card className="border-slate-200/80 bg-white shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
        <CardHeader className="pb-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-xs font-semibold text-slate-400 shrink-0">
                {doc.id}
              </span>
              <span className="truncate rounded-md bg-[#558467]/10 px-2 py-0.5 text-[11px] font-semibold text-[#17433F]">
                {appName}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setDetailOpen(true)}
                className="size-7 text-slate-400 hover:text-[#17433F] cursor-pointer"
                aria-label={`Detail dokumentasi ${doc.id}`}
              >
                <Eye className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => onEdit(doc)}
                className="size-7 text-slate-400 hover:text-[#558467] cursor-pointer"
                aria-label={`Edit dokumentasi ${doc.id}`}
              >
                <Pencil className="size-4" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setConfirmDeleteOpen(true)}
                className="size-7 text-slate-400 hover:text-rose-600 cursor-pointer"
                aria-label={`Hapus dokumentasi ${doc.id}`}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>

          <CardTitle className="text-base font-bold leading-snug text-[#17433F]">
            {doc.feature}
          </CardTitle>

          <div className="flex items-center justify-between gap-2">
            <Badge variant={doc.status === 'Pass' ? 'success' : 'danger'}>
              {doc.status}
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <Calendar className="size-3.5 text-slate-400" />
              {doc.testedAt}
            </span>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 pt-0">
          {doc.screenshotUrl && (
            <div className="rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
              <img
                src={doc.screenshotUrl}
                alt={`Bukti ${doc.feature}`}
                className="h-36 w-full object-cover"
              />
            </div>
          )}

          <div className="space-y-2 text-xs">
            <div className="rounded-lg bg-[#F7F8F6] p-2.5">
              <span className="block font-semibold text-[#17433F] mb-0.5">
                Langkah Pengujian:
              </span>
              <p className="whitespace-pre-line text-slate-600">{doc.steps}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-100 p-2.5">
                <span className="block font-semibold text-[#558467] mb-0.5">
                  Diharapkan:
                </span>
                <p className="text-slate-600">{doc.expectedResult}</p>
              </div>
              <div className="rounded-lg border border-slate-100 p-2.5">
                <span className="block font-semibold text-[#4B1426] mb-0.5">
                  Sebenarnya:
                </span>
                <p className="text-slate-600">{doc.actualResult}</p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
              <ImageIcon className="size-3.5" />
              {doc.screenshotUrl ? 'Ada bukti foto' : 'Tanpa lampiran'}
            </span>

            <Select
              value={doc.status}
              onValueChange={(val) => {
                if (val) onUpdateStatus(doc.id, val as TestStatus)
              }}
            >
              <SelectTrigger
                size="sm"
                aria-label={`Ubah status ${doc.id}`}
                className="h-8 w-[120px] bg-[#F7F8F6] border-slate-200 text-xs font-medium text-[#17433F]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Pass">Pass</SelectItem>
                <SelectItem value="Fail">Fail</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="sm:max-w-[580px] max-h-[90vh] overflow-y-auto bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#17433F]">
              Detail Testing — {doc.id}
            </DialogTitle>
            <DialogDescription>
              {appName} • Diuji pada {doc.testedAt}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm pt-1">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-bold text-[#17433F]">{doc.feature}</h4>
              <Badge variant={doc.status === 'Pass' ? 'success' : 'danger'}>
                {doc.status}
              </Badge>
            </div>

            {doc.screenshotUrl && (
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                <img
                  src={doc.screenshotUrl}
                  alt={`Bukti ${doc.feature}`}
                  className="max-h-72 w-full object-contain"
                />
              </div>
            )}

            <div className="rounded-xl bg-[#F7F8F6] p-3.5">
              <span className="block text-xs font-semibold text-[#17433F] mb-1">
                Langkah Pengujian
              </span>
              <p className="whitespace-pre-line text-slate-600">{doc.steps}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200/80 p-3.5">
                <span className="block text-xs font-semibold text-[#558467] mb-1">
                  Hasil yang Diharapkan
                </span>
                <p className="text-slate-600">{doc.expectedResult}</p>
              </div>
              <div className="rounded-xl border border-slate-200/80 p-3.5">
                <span className="block text-xs font-semibold text-[#4B1426] mb-1">
                  Hasil Sebenarnya
                </span>
                <p className="text-slate-600">{doc.actualResult}</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={confirmDeleteOpen}
        onOpenChange={setConfirmDeleteOpen}
        title="Hapus Dokumentasi Testing"
        description={`Anda yakin ingin menghapus dokumentasi "${doc.feature}" (${doc.id})?`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        onConfirm={() => onDelete(doc.id)}
      />
    </>
  )
}

