import { useState } from 'react'
import { Calendar, Eye, Pencil, Trash2 } from 'lucide-react'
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
import type {
  BugItem,
  BugPriority,
  BugStatus,
} from '@/context/QaDataContext'

const priorityVariant: Record<
  BugPriority,
  'danger' | 'warning' | 'info' | 'default'
> = {
  Critical: 'danger',
  High: 'warning',
  Medium: 'info',
  Low: 'default',
}

const statusVariant: Record<BugStatus, 'danger' | 'warning' | 'success'> = {
  Open: 'danger',
  'In Progress': 'warning',
  Solved: 'success',
}

interface BugCardProps {
  bug: BugItem
  appName: string
  onEdit: (bug: BugItem) => void
  onUpdatePriority: (id: string, priority: BugPriority) => void
  onUpdateStatus: (id: string, status: BugStatus) => void
  onDelete: (id: string) => void
}

export function BugCard({
  bug,
  appName,
  onEdit,
  onUpdatePriority,
  onUpdateStatus,
  onDelete,
}: BugCardProps) {
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)

  return (
    <>
      <Card className="border-slate-200/80 bg-white shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
      <CardHeader className="pb-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs font-semibold text-slate-400 shrink-0">
              {bug.id}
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
              aria-label={`Detail bug ${bug.id}`}
            >
              <Eye className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onEdit(bug)}
              className="size-7 text-slate-400 hover:text-[#558467] cursor-pointer"
              aria-label={`Edit bug ${bug.id}`}
            >
              <Pencil className="size-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setConfirmDeleteOpen(true)}
              className="size-7 text-slate-400 hover:text-rose-600 cursor-pointer"
              aria-label={`Hapus bug ${bug.id}`}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        </div>

        <CardTitle className="text-sm font-semibold leading-snug text-[#17433F]">
          {bug.title}
        </CardTitle>

        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <Badge variant={priorityVariant[bug.priority]}>{bug.priority}</Badge>
          <Badge variant={statusVariant[bug.status]}>{bug.status}</Badge>
          <span className="ml-auto inline-flex items-center gap-1 text-xs text-slate-500">
            <Calendar className="size-3.5 text-slate-400" />
            {bug.deadline}
          </span>
        </div>
      </CardHeader>

      <CardContent className="pt-3 border-t border-slate-100">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <span className="block text-[11px] font-medium text-slate-400">
              Ubah Prioritas
            </span>
            <Select
              value={bug.priority}
              onValueChange={(val) => {
                if (val) onUpdatePriority(bug.id, val as BugPriority)
              }}
            >
              <SelectTrigger
                size="sm"
                aria-label={`Ubah prioritas ${bug.id}`}
                className="h-8 w-full bg-[#F7F8F6] border-slate-200 text-xs font-medium text-[#17433F]"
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

          <div className="space-y-1">
            <span className="block text-[11px] font-medium text-slate-400">
              Ubah Status
            </span>
            <Select
              value={bug.status}
              onValueChange={(val) => {
                if (val) onUpdateStatus(bug.id, val as BugStatus)
              }}
            >
              <SelectTrigger
                size="sm"
                aria-label={`Ubah status ${bug.id}`}
                className="h-8 w-full bg-[#F7F8F6] border-slate-200 text-xs font-medium text-[#17433F]"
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
      </CardContent>
    </Card>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="sm:max-w-[480px] bg-white">
          <DialogHeader>
            <DialogTitle className="text-[#17433F]">
              Detail Bug — {bug.id}
            </DialogTitle>
            <DialogDescription>{appName}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm pt-1">
            <div>
              <span className="block text-xs font-semibold text-slate-400 mb-1">
                Deskripsi Bug
              </span>
              <p className="font-medium text-[#17433F] leading-relaxed">
                {bug.title}
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-xl bg-[#F7F8F6] p-3">
              <div>
                <span className="block text-[11px] font-medium text-slate-400 mb-1">
                  Prioritas
                </span>
                <Badge variant={priorityVariant[bug.priority]}>
                  {bug.priority}
                </Badge>
              </div>
              <div>
                <span className="block text-[11px] font-medium text-slate-400 mb-1">
                  Status
                </span>
                <Badge variant={statusVariant[bug.status]}>{bug.status}</Badge>
              </div>
              <div>
                <span className="block text-[11px] font-medium text-slate-400 mb-1">
                  Deadline
                </span>
                <span className="text-xs font-semibold text-[#17433F]">
                  {bug.deadline}
                </span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={confirmDeleteOpen}
        onOpenChange={setConfirmDeleteOpen}
        title="Hapus Bug"
        description={`Anda yakin ingin menghapus bug "${bug.title}" (${bug.id})?`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        onConfirm={() => onDelete(bug.id)}
      />
    </>
  )
}
