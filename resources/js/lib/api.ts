export class ApiError extends Error {
  status: number
  errors?: Record<string, string[]>

  constructor(status: number, message: string, errors?: Record<string, string[]>) {
    super(message)
    this.status = status
    this.errors = errors
  }
}

function getCsrfToken(): string {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')
  return meta?.content ?? ''
}

export function setCsrfToken(token?: string): void {
  if (!token) return
  const meta = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')
  if (meta) {
    meta.content = token
  }
}

export async function apiRequest<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-CSRF-TOKEN': getCsrfToken(),
    ...(options.headers as Record<string, string> | undefined),
  }

  const response = await fetch(url, {
    credentials: 'same-origin',
    ...options,
    headers,
  })

  if (!response.ok) {
    let message = `Terjadi kesalahan (${response.status})`
    let errors: Record<string, string[]> | undefined
    try {
      const body = (await response.json()) as {
        message?: string
        errors?: Record<string, string[]>
      }
      if (body.message) message = body.message
      if (body.errors) errors = body.errors
    } catch {
      // ignore non-JSON error body
    }
    throw new ApiError(response.status, message, errors)
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}
