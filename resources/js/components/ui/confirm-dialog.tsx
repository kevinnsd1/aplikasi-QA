import type { ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

export interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  variant?: 'danger' | 'default'
  icon?: ReactNode
  onConfirm: () => void
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Ya, Lanjutkan',
  cancelLabel = 'Batal',
  variant = 'danger',
  icon,
  onConfirm,
}: ConfirmDialogProps) {
  const handleConfirm = () => {
    onConfirm()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px] bg-white">
        <DialogHeader>
          <div className="flex items-start gap-3">
            <div
              className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full ${
                variant === 'danger'
                  ? 'bg-[#4B1426]/10 text-[#4B1426]'
                  : 'bg-[#558467]/15 text-[#17433F]'
              }`}
            >
              {icon ?? <AlertTriangle className="size-5" />}
            </div>
            <div className="space-y-1">
              <DialogTitle className="text-base font-bold text-[#17433F]">
                {title}
              </DialogTitle>
              <DialogDescription className="text-sm text-slate-500">
                {description}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <DialogFooter className="pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="cursor-pointer"
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            onClick={handleConfirm}
            className={
              variant === 'danger'
                ? 'bg-[#4B1426] hover:bg-[#3A0F1D] text-[#EFEABB] font-semibold cursor-pointer'
                : 'bg-[#17433F] hover:bg-[#102E2B] text-white font-semibold cursor-pointer'
            }
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

