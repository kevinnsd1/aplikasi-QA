import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import awhLogo from '@/assets/logo/awh-primary-cropped.svg'
import ilmuTerapanLogo from '@/assets/logo/ilmuterapan.png'
import telkomLogo from '@/assets/logo/telkomuniversity.png'
import veroLogo from '@/assets/logo/verologo-cropped.png'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import { ApiError } from '@/lib/api'

interface FormState {
  email: string
  password: string
  acceptedTerms: boolean
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [form, setForm] = useState<FormState>({
    email: '',
    password: '',
    acceptedTerms: false,
  })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.email.trim() || !form.password) {
      toast.warning('Data belum lengkap', {
        description: 'Email dan password wajib diisi.',
      })
      return
    }
    if (!form.acceptedTerms) {
      toast.warning('Persetujuan diperlukan', {
        description: 'Silakan centang syarat dan ketentuan terlebih dahulu.',
      })
      return
    }

    try {
      setSubmitting(true)
      await login(form.email.trim(), form.password)
      toast.success('Login berhasil!', {
        description: 'Selamat datang kembali di Vero QA Monitoring.',
      })
      const redirectTo =
        (location.state as { from?: string } | null)?.from || '/dashboard'
      navigate(redirectTo, { replace: true })
    } catch (err) {
      toast.error('Login gagal', {
        description:
          err instanceof ApiError
            ? err.message
            : 'Gagal terhubung ke server. Coba lagi.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#558467] flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="relative w-full max-w-[840px] min-h-[540px] bg-white rounded-xl shadow-[0_24px_60px_rgba(23,67,63,0.35)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Left Form Column */}
        <div className="relative z-10 md:col-span-7 bg-white px-8 py-10 sm:px-14 sm:py-12 flex flex-col justify-center">
          <div className="max-w-[320px] w-full">
            {/* Brand Logo */}
            <div className="mb-8 space-y-2">
              <img
                src={veroLogo}
                alt="Vero Logo"
                className="h-28 w-auto object-contain"
              />
              <p className="text-xs font-medium text-slate-500">
                Silakan masuk ke akun{' '}
                <span className="font-semibold text-[#4B1426]">Vero</span> Anda
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="text-xs font-semibold text-[#17433F]"
                >
                  E-Mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@vero.test"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="h-10 bg-white border-slate-200 focus-visible:border-[#17433F] focus-visible:ring-[#17433F]/20"
                  disabled={submitting}
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="password"
                  className="text-xs font-semibold text-[#17433F]"
                >
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  className="h-10 bg-white border-slate-200 focus-visible:border-[#17433F] focus-visible:ring-[#17433F]/20"
                  disabled={submitting}
                />
              </div>

              {/* Checkbox */}
              <div className="pt-1">
                <div className="flex items-center gap-2.5">
                  <Checkbox
                    id="terms"
                    checked={form.acceptedTerms}
                    onCheckedChange={(checked) =>
                      handleChange('acceptedTerms', checked === true)
                    }
                    className="border-slate-300 data-[state=checked]:bg-[#17433F] data-[state=checked]:border-[#17433F]"
                    disabled={submitting}
                  />
                  <Label
                    htmlFor="terms"
                    className="text-xs font-normal text-slate-600 cursor-pointer"
                  >
                    I accept the{' '}
                    <span className="font-semibold text-[#17433F]">
                      terms and conditions
                    </span>
                    .
                  </Label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-10 bg-[#4B1426] hover:bg-[#3A0F1D] text-[#EFEABB] font-semibold cursor-pointer"
                >
                  {submitting ? 'Memproses...' : 'Log In'}
                </Button>
              </div>
            </form>

            {/* Partner Logos: AWH, Telkom University & Fakultas Ilmu Terapan */}
            <div className="mt-8 pt-5 border-t border-slate-100 flex items-center gap-4">
              <img
                src={awhLogo}
                alt="AWH"
                className="h-6 w-auto object-contain"
              />
              <div className="h-5 w-px bg-slate-200" aria-hidden="true" />
              <img
                src={telkomLogo}
                alt="Telkom University"
                className="h-7 w-auto object-contain"
              />
              <div className="h-5 w-px bg-slate-200" aria-hidden="true" />
              <img
                src={ilmuTerapanLogo}
                alt="Fakultas Ilmu Terapan"
                className="h-7 w-auto object-contain"
              />
            </div>
          </div>
        </div>

        {/* Right Deep Forest Teal Graphic Panel */}
        <div
          className="hidden md:block md:col-span-5 bg-[#17433F] relative"
          aria-hidden="true"
        />

        {/* Overlapping Abstract Arcs SVG */}
        <svg
          className="hidden md:block pointer-events-none absolute inset-0 h-full w-full z-20"
          viewBox="0 0 820 540"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="arcSage" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6FA082" />
              <stop offset="100%" stopColor="#558467" />
            </linearGradient>
            <linearGradient id="arcCream" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5F1CC" />
              <stop offset="100%" stopColor="#EFEABB" />
            </linearGradient>
            <linearGradient id="arcBurgundy" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6E2039" />
              <stop offset="100%" stopColor="#4B1426" />
            </linearGradient>
          </defs>

          <path
            d="M 382 -10 A 140 140 0 0 0 385 68"
            stroke="url(#arcSage)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 455 -10 A 150 150 0 0 0 495 150"
            stroke="url(#arcCream)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 550 56 A 70 70 0 1 0 676 14"
            stroke="url(#arcCream)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 738 -5 A 120 120 0 0 1 732 102"
            stroke="url(#arcBurgundy)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 398 120 A 210 210 0 0 0 578 260"
            stroke="url(#arcBurgundy)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 542 186 A 140 140 0 0 0 698 158"
            stroke="url(#arcSage)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 776 174 A 130 130 0 0 0 825 385"
            stroke="url(#arcCream)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 495 296 A 160 160 0 0 1 598 370"
            stroke="url(#arcCream)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 636 296 A 180 180 0 0 1 702 384"
            stroke="url(#arcSage)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 472 396 A 56 56 0 0 0 444 486"
            stroke="url(#arcBurgundy)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 544 420 A 56 56 0 0 1 482 510"
            stroke="url(#arcSage)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 624 426 A 140 140 0 0 1 612 545"
            stroke="url(#arcBurgundy)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 716 420 A 150 150 0 0 1 712 545"
            stroke="url(#arcCream)"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  )
}
