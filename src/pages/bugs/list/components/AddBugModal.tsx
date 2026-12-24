import { useState } from 'react'
import { Bug, CalendarIcon, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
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
  BugItem,
  BugPriority,
  BugStatus,
} from '@/context/QaDataContext'

interface AddBugModalProps {
  apps: AppItem[]
  onAddBug: (bug: Omit<BugItem, 'id'>) => void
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

export function AddBugModal({ apps, onAddBug }: AddBugModalProps) {
  const [open, setOpen] = useState(false)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [appId, setAppId] = useState(apps[0]?.id ?? '')
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<BugPriority>('Critical')
  const [status, setStatus] = useState<BugStatus>('Open')
  const [deadlineDate, setDeadlineDate] = useState<Date | undefined>(undefined)

  const selectedAppName =
    apps.find((a) => a.id === (appId || apps[0]?.id))?.name ?? 'Pilih aplikasi'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const targetApp = appId || apps[0]?.id
    if (!targetApp || !title.trim()) return

    onAddBug({
      appId: targetApp,
      title: title.trim(),
      priority,
      status,
      deadline: deadlineDate ? formatDateISO(deadlineDate) : '-',
    })

    setTitle('')
    setPriority('Critical')
    setStatus('Open')
    setDeadlineDate(undefined)
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="h-9 bg-[#4B1426] hover:bg-[#3A0F1D] text-[#EFEABB] font-semibold cursor-pointer gap-1.5" />
        }
      >
        <Plus className="size-4" />
        Tambah Bug
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px] bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#17433F]">
            <Bug className="size-5 text-[#4B1426]" />
            Tambah Temuan Bug
          </DialogTitle>
          <DialogDescription>
            Pilih aplikasi dan lengkapi detail bug beserta skala prioritas serta
            deadline perbaikan.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          {/* Aplikasi */}
          <div className="space-y-1.5">
            <Label htmlFor="modal-bug-app" className="text-xs font-semibold">
              Aplikasi
            </Label>
            <Select
              value={appId || apps[0]?.id || ''}
              onValueChange={(val) => {
                if (val) setAppId(val)
              }}
            >
              <SelectTrigger
                id="modal-bug-app"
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

          {/* Deskripsi Bug */}
          <div className="space-y-1.5">
            <Label htmlFor="modal-bug-title" className="text-xs font-semibold">
              Deskripsi Bug
            </Label>
            <Input
              id="modal-bug-title"
              placeholder="Contoh: Error 500 saat simpan data"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-10 bg-white"
              required
            />
          </div>

          {/* Prioritas & Status */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label
                htmlFor="modal-bug-priority"
                className="text-xs font-semibold"
              >
                Prioritas
              </Label>
              <Select
                value={priority}
                onValueChange={(val) => {
                  if (val) setPriority(val as BugPriority)
                }}
              >
                <SelectTrigger
                  id="modal-bug-priority"
                  className="h-10 w-full bg-white border-slate-200 text-[#17433F]"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Critical">Critical</SelectItem>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="modal-bug-status"
                className="text-xs font-semibold"
              >
                Status
              </Label>
              <Select
                value={status}
                onValueChange={(val) => {
                  if (val) setStatus(val as BugStatus)
                }}
              >
                <SelectTrigger
                  id="modal-bug-status"
                  className="h-10 w-full bg-white border-slate-200 text-[#17433F]"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Solved">Solved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Deadline with shadcn Popover + Calendar */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Deadline Perbaikan</Label>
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
                {deadlineDate ? (
                  <span>{formatDateDisplay(deadlineDate)}</span>
                ) : (
                  <span className="text-slate-400">Pilih tanggal deadline</span>
                )}
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-white" align="start">
                <Calendar
                  mode="single"
                  selected={deadlineDate}
                  onSelect={(date) => {
                    setDeadlineDate(date)
                    setCalendarOpen(false)
                  }}
                />
              </PopoverContent>
            </Popover>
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
              disabled={!title.trim() || apps.length === 0}
              className="bg-[#4B1426] hover:bg-[#3A0F1D] text-[#EFEABB] font-semibold cursor-pointer"
            >
              Simpan Bug
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

