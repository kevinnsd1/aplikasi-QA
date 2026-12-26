import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'

export function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-[#558467]" />,
        info: <InfoIcon className="size-4 text-[#17433F]" />,
        warning: <TriangleAlertIcon className="size-4 text-amber-600" />,
        error: <OctagonXIcon className="size-4 text-rose-600" />,
        loading: <Loader2Icon className="size-4 animate-spin text-[#17433F]" />,
      }}
      toastOptions={{
        classNames: {
          toast:
            'group toast bg-white text-[#17433F] border border-slate-200 shadow-lg rounded-xl font-sans',
          title: 'text-sm font-semibold text-[#17433F]',
          description: 'text-xs text-slate-500',
          actionButton: 'bg-[#17433F] text-white',
          cancelButton: 'bg-slate-100 text-slate-600',
        },
      }}
      {...props}
    />
  )
}

