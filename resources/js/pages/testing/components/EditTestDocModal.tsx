import { useEffect, useState } from 'react'
import { CalendarIcon, ClipboardCheck, ImagePlus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type {
  AppItem,
  TestDocItem,
  TestStatus,
} from '@/context/QaDataContext'

interface EditTestDocModalProps {
  doc: TestDocItem | null
  apps: AppItem[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdateTestDoc: (id: string, doc: Omit<TestDocItem, 'id'>) => void
}

function formatDateISO(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function formatDateDisplay(date: Date): string {
  return date.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export function EditTestDocModal({
  doc,
  apps,
  open,
  onOpenChange,
  onUpdateTestDoc,
}: EditTestDocModalProps) {
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [appId, setAppId] = useState('')
  const [feature, setFeature] = useState('')
  const [steps, setSteps] = useState('')
  const [expectedResult, setExpectedResult] = useState('')
  const [actualResult, setActualResult] = useState('')
  const [status, setStatus] = useState<TestStatus>('Pass')
  const [testedDate, setTestedDate] = useState<Date | undefined>(undefined)
  const [screenshotUrl, setScreenshotUrl] = useState<string | undefined>(
    undefined,
  )

  useEffect(() => {
    if (open && doc) {
      setAppId(doc.appId)
      setFeature(doc.feature)
      setSteps(doc.steps)
      setExpectedResult(doc.expectedResult)
      setActualResult(doc.actualResult)
      setStatus(doc.status)
      setTestedDate(doc.testedAt ? new Date(`${doc.testedAt}T00:00:00`) : new Date())
      setScreenshotUrl(doc.screenshotUrl)
    }
  }, [open, doc])

  const selectedAppName =
    apps.find((a) => a.id === appId)?.name ?? 'Pilih aplikasi'

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScreenshotUrl(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!doc || !appId || !feature.trim()) return

    onUpdateTestDoc(doc.id, {
      appId,
      feature: feature.trim(),
      steps: steps.trim() || '-',
      expectedResult: expectedResult.trim() || '-',
      actualResult: actualResult.trim() || '-',
      status,
      testedAt: testedDate ? formatDateISO(testedDate) : formatDateISO(new Date()),
      screenshotUrl,
    })

    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[680px] max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#17433F]">
            <ClipboardCheck className="size-5 text-[#558467]" />
            Edit Dokumentasi Testing — {doc?.id}
          </DialogTitle>
          <DialogDescription>
            Perbarui detail pengujian fitur, langkah tes, hasil aktual, atau
            bukti screenshot.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="edit-doc-app" className="text-xs font-semibold">
                Aplikasi
              </Label>
              <Select
                value={appId}
                onValueChange={(val) => {
                  if (val) setAppId(val)
                }}
              >
                <SelectTrigger
                  id="edit-doc-app"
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
              <Label htmlFor="edit-doc-status" className="text-xs font-semibold">
                Status Pengujian
              </Label>
              <Select
                value={status}
                onValueChange={(val) => {
                  if (val) setStatus(val as TestStatus)
                }}
              >
                <SelectTrigger
                  id="edit-doc-status"
                  className="h-10 w-full bg-white border-slate-200 text-[#17433F]"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pass">Pass (Berhasil)</SelectItem>
                  <SelectItem value="Fail">Fail (Gagal / Bug)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="edit-doc-feature" className="text-xs font-semibold">
                Fitur yang Diuji
              </Label>
              <Input
                id="edit-doc-feature"
                value={feature}
                onChange={(e) => setFeature(e.target.value)}
                className="h-10 bg-white"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Tanggal Pengujian</Label>
              <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger
                  render={
                    <Button
                      type="button"
                      variant="outline"
                      className="h-10 w-full justify-start text-left font-normal bg-white border-slate-200 text-[#17433F] cursor-pointer"
                    />
                  }
                >
                  <CalendarIcon className="mr-2 size-4 text-[#558467]" />
                  {testedDate ? (
                    <span className="truncate">
                      {formatDateDisplay(testedDate)}
                    </span>
                  ) : (
                    <span className="text-slate-400">Pilih tanggal</span>
                  )}
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 bg-white" align="start">
                  <Calendar
                    mode="single"
                    selected={testedDate}
                    onSelect={(date) => {
                      setTestedDate(date)
                      setCalendarOpen(false)
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="edit-doc-steps" className="text-xs font-semibold">
              Langkah Pengujian (Test Steps)
            </Label>
            <textarea
              id="edit-doc-steps"
              rows={3}
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm text-[#17433F] focus:outline-none focus:ring-2 focus:ring-[#17433F]/20"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="edit-doc-expected" className="text-xs font-semibold">
                Hasil yang Diharapkan
              </Label>
              <textarea
                id="edit-doc-expected"
                rows={2}
                value={expectedResult}
                onChange={(e) => setExpectedResult(e.target.value)}
                className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm text-[#17433F] focus:outline-none focus:ring-2 focus:ring-[#17433F]/20"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="edit-doc-actual" className="text-xs font-semibold">
                Hasil Sebenarnya
              </Label>
              <textarea
                id="edit-doc-actual"
                rows={2}
                value={actualResult}
                onChange={(e) => setActualResult(e.target.value)}
                className="w-full rounded-lg border border-input bg-white px-3 py-2 text-sm text-[#17433F] focus:outline-none focus:ring-2 focus:ring-[#17433F]/20"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">
              Bukti Screenshot (Opsional)
            </Label>
            {screenshotUrl ? (
              <div className="relative rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                <img
                  src={screenshotUrl}
                  alt="Preview bukti testing"
                  className="max-h-44 w-full object-contain"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setScreenshotUrl(undefined)}
                  className="absolute top-2 right-2 size-7 rounded-full bg-white/90 text-slate-600 hover:text-rose-600 shadow-xs cursor-pointer"
                  aria-label="Hapus screenshot"
                >
                  <X className="size-4" />
                </Button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-[#F7F8F6] px-4 py-5 text-center cursor-pointer hover:border-[#558467] transition-colors">
                <ImagePlus className="size-5 text-[#558467]" />
                <span className="text-xs font-medium text-[#17433F]">
                  Klik untuk pilih foto / screenshot bukti
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            )}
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
              disabled={!feature.trim() || !appId}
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

