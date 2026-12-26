import { useEffect, useState } from 'react'
import { Bug, CalendarIcon } from 'lucide-react'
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
  BugItem,
  BugPriority,
  BugStatus,
} from '@/context/QaDataContext'

interface EditBugModalProps {
  bug: BugItem | null
  apps: AppItem[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onUpdateBug: (id: string, bug: Omit<BugItem, 'id'>) => void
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

export function EditBugModal({
  bug,
  apps,
  open,
  onOpenChange,
  onUpdateBug,
}: EditBugModalProps) {
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [appId, setAppId] = useState('')
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<BugPriority>('Medium')
  const [status, setStatus] = useState<BugStatus>('Open')
  const [deadlineDate, setDeadlineDate] = useState<Date | undefined>(undefined)

  useEffect(() => {
    if (open && bug) {
      setAppId(bug.appId)
      setTitle(bug.title)
      setPriority(bug.priority)
      setStatus(bug.status)
      setDeadlineDate(bug.deadline ? new Date(`${bug.deadline}T00:00:00`) : new Date())
    }
  }, [open, bug])

  const selectedAppName =
    apps.find((a) => a.id === appId)?.name ?? 'Pilih aplikasi'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!bug || !appId || !title.trim() || !deadlineDate) return
    onUpdateBug(bug.id, {
      appId,
      title: title.trim(),
      priority,
      status,
      deadline: formatDateISO(deadlineDate),
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#17433F]">
            <Bug className="size-5 text-[#4B1426]" />
            Edit Bug — {bug?.id}
          </DialogTitle>
          <DialogDescription>
            Perbarui detail temuan bug, prioritas, status, atau deadline.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label htmlFor="edit-bug-app" className="text-xs font-semibold">
              Aplikasi
            </Label>
            <Select
              value={appId}
              onValueChange={(val) => {
                if (val) setAppId(val)
              }}
            >
              <SelectTrigger
                id="edit-bug-app"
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
            <Label htmlFor="edit-bug-title" className="text-xs font-semibold">
              Judul / Deskripsi Bug
            </Label>
            <Input
              id="edit-bug-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-10 bg-white"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="edit-bug-priority" className="text-xs font-semibold">
                Prioritas
              </Label>
              <Select
                value={priority}
                onValueChange={(val) => {
                  if (val) setPriority(val as BugPriority)
                }}
              >
                <SelectTrigger
                  id="edit-bug-priority"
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
              <Label htmlFor="edit-bug-status" className="text-xs font-semibold">
                Status
              </Label>
              <Select
                value={status}
                onValueChange={(val) => {
                  if (val) setStatus(val as BugStatus)
                }}
              >
                <SelectTrigger
                  id="edit-bug-status"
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

          <div className="space-y-1.5">
            <Label className="text-xs font-semibold">Deadline</Label>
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
              onClick={() => onOpenChange(false)}
              className="cursor-pointer"
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={!title.trim() || !appId || !deadlineDate}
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

