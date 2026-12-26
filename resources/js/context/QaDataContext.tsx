import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { toast } from 'sonner'
import { useAuth } from '@/context/AuthContext'
import { ApiError, apiRequest } from '@/lib/api'

export type BugPriority = 'Critical' | 'High' | 'Medium' | 'Low'
export type BugStatus = 'Open' | 'In Progress' | 'Solved'
export type TestStatus = 'Pass' | 'Fail'

export interface UserItem {
  id: number
  name: string
  email: string
  createdAt: string
}

export interface TestDocItem {
  id: string
  appId: string
  feature: string
  steps: string
  expectedResult: string
  actualResult: string
  status: TestStatus
  testedAt: string
  screenshotUrl?: string
}

export interface ManualBookItem {
  id: string
  appId: string
  title: string
  description: string
  version: string
  updatedAt: string
  coverUrl?: string
  pdfName: string
  pdfUrl?: string
}

export interface BugItem {
  id: string
  appId: string
  title: string
  priority: BugPriority
  status: BugStatus
  deadline: string
}

export interface AppItem {
  id: string
  categoryId: string
  name: string
  description: string
  pic?: string | null
}

export interface CategoryItem {
  id: string
  name: string
  description: string
}

interface QaDataContextValue {
  users: UserItem[]
  categories: CategoryItem[]
  apps: AppItem[]
  bugs: BugItem[]
  testDocs: TestDocItem[]
  manualBooks: ManualBookItem[]
  loading: boolean
  refreshAll: () => Promise<void>
  addUser: (payload: {
    name: string
    email: string
    password: string
  }) => Promise<void>
  updateUser: (
    id: number,
    payload: { name: string; email: string; password?: string },
  ) => Promise<void>
  deleteUser: (id: number) => Promise<void>
  addCategory: (name: string, description: string) => void
  updateCategory: (id: string, name: string, description: string) => void
  deleteCategory: (id: string) => void
  addApp: (categoryId: string, name: string, description: string) => void
  updateApp: (
    id: string,
    payload: { categoryId: string; name: string; description: string; pic?: string },
  ) => void
  deleteApp: (id: string) => void
  addBug: (bug: Omit<BugItem, 'id'>) => void
  updateBug: (id: string, bug: Omit<BugItem, 'id'>) => void
  updateBugStatus: (id: string, status: BugStatus) => void
  updateBugPriority: (id: string, priority: BugPriority) => void
  deleteBug: (id: string) => void
  addTestDoc: (doc: Omit<TestDocItem, 'id'>) => void
  updateTestDoc: (id: string, doc: Omit<TestDocItem, 'id'>) => void
  updateTestDocStatus: (id: string, status: TestStatus) => void
  deleteTestDoc: (id: string) => void
  addManualBook: (book: Omit<ManualBookItem, 'id'>) => void
  updateManualBook: (id: string, book: Omit<ManualBookItem, 'id'>) => void
  deleteManualBook: (id: string) => void
}

const QaDataContext = createContext<QaDataContextValue | null>(null)

function getErrorMessage(err: unknown, fallback: string): string {
  return err instanceof ApiError ? err.message : fallback
}

export function QaDataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [users, setUsers] = useState<UserItem[]>([])
  const [categories, setCategories] = useState<CategoryItem[]>([])
  const [apps, setApps] = useState<AppItem[]>([])
  const [bugs, setBugs] = useState<BugItem[]>([])
  const [testDocs, setTestDocs] = useState<TestDocItem[]>([])
  const [manualBooks, setManualBooks] = useState<ManualBookItem[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  const refreshAll = useCallback(async () => {
    if (!user) {
      setUsers([])
      setCategories([])
      setApps([])
      setBugs([])
      setTestDocs([])
      setManualBooks([])
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const [userRes, catRes, appRes, bugRes, docRes, bookRes] =
        await Promise.all([
          apiRequest<{ data: UserItem[] }>('/api/users'),
          apiRequest<{ data: CategoryItem[] }>('/api/categories'),
          apiRequest<{ data: AppItem[] }>('/api/applications'),
          apiRequest<{ data: BugItem[] }>('/api/bugs'),
          apiRequest<{ data: TestDocItem[] }>('/api/test-docs'),
          apiRequest<{ data: ManualBookItem[] }>('/api/manual-books'),
        ])
      setUsers(userRes.data)
      setCategories(catRes.data)
      setApps(appRes.data)
      setBugs(bugRes.data)
      setTestDocs(docRes.data)
      setManualBooks(bookRes.data)
    } catch (error) {
      console.error('Gagal memuat data QA dari server:', error)
      toast.error('Gagal memuat data', {
        description: getErrorMessage(error, 'Periksa koneksi ke server.'),
      })
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    void refreshAll()
  }, [refreshAll])

  const addUser = async (payload: {
    name: string
    email: string
    password: string
  }) => {
    try {
      const res = await apiRequest<{ data: UserItem }>('/api/users', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      setUsers((prev) => [...prev, res.data])
      toast.success('User berhasil ditambahkan', {
        description: `${res.data.name} (${res.data.email})`,
      })
    } catch (err) {
      toast.error('Gagal menambahkan user', {
        description: getErrorMessage(err, 'Silakan coba lagi.'),
      })
      throw err
    }
  }

  const updateUser = async (
    id: number,
    payload: { name: string; email: string; password?: string },
  ) => {
    try {
      const res = await apiRequest<{ data: UserItem }>(`/api/users/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      })
      setUsers((prev) => prev.map((u) => (u.id === id ? res.data : u)))
      toast.success('Data user berhasil diperbarui', {
        description: res.data.name,
      })
    } catch (err) {
      toast.error('Gagal memperbarui user', {
        description: getErrorMessage(err, 'Silakan coba lagi.'),
      })
      throw err
    }
  }

  const deleteUser = async (id: number) => {
    try {
      const target = users.find((u) => u.id === id)
      await apiRequest(`/api/users/${id}`, { method: 'DELETE' })
      setUsers((prev) => prev.filter((u) => u.id !== id))
      toast.success('User berhasil dihapus', {
        description: target ? `${target.name} (${target.email})` : undefined,
      })
    } catch (err) {
      toast.error('Gagal menghapus user', {
        description: getErrorMessage(err, 'Silakan coba lagi.'),
      })
      throw err
    }
  }

  const addCategory = (name: string, description: string) => {
    void apiRequest<{ data: CategoryItem }>('/api/categories', {
      method: 'POST',
      body: JSON.stringify({
        name: name.trim(),
        description: description.trim(),
      }),
    })
      .then((res) => {
        setCategories((prev) => [...prev, res.data])
        toast.success('Kategori berhasil dibuat', {
          description: res.data.name,
        })
      })
      .catch((err) => {
        console.error('Gagal menambah kategori:', err)
        toast.error('Gagal membuat kategori', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const updateCategory = (id: string, name: string, description: string) => {
    void apiRequest<{ data: CategoryItem }>(
      `/api/categories/${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
        }),
      },
    )
      .then((res) => {
        setCategories((prev) => prev.map((c) => (c.id === id ? res.data : c)))
        toast.success('Kategori berhasil diperbarui', {
          description: res.data.name,
        })
      })
      .catch((err) => {
        console.error('Gagal memperbarui kategori:', err)
        toast.error('Gagal memperbarui kategori', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const deleteCategory = (id: string) => {
    const target = categories.find((c) => c.id === id)
    const removedAppIds = apps.filter((a) => a.categoryId === id).map((a) => a.id)
    setCategories((prev) => prev.filter((c) => c.id !== id))
    setApps((prev) => prev.filter((a) => a.categoryId !== id))
    setBugs((prev) => prev.filter((b) => !removedAppIds.includes(b.appId)))
    setTestDocs((prev) => prev.filter((d) => !removedAppIds.includes(d.appId)))
    setManualBooks((prev) =>
      prev.filter((m) => !removedAppIds.includes(m.appId)),
    )

    void apiRequest(`/api/categories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
      .then(() => {
        toast.success('Kategori berhasil dihapus', {
          description: target?.name,
        })
      })
      .catch((err) => {
        console.error('Gagal menghapus kategori:', err)
        toast.error('Gagal menghapus kategori', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
        void refreshAll()
      })
  }

  const addApp = (categoryId: string, name: string, description: string) => {
    void apiRequest<{ data: AppItem }>('/api/applications', {
      method: 'POST',
      body: JSON.stringify({
        categoryId,
        name: name.trim(),
        description: description.trim(),
      }),
    })
      .then((res) => {
        setApps((prev) => [...prev, res.data])
        toast.success('Aplikasi berhasil ditambahkan', {
          description: res.data.name,
        })
      })
      .catch((err) => {
        console.error('Gagal menambah aplikasi:', err)
        toast.error('Gagal menambahkan aplikasi', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const updateApp = (
    id: string,
    payload: { categoryId: string; name: string; description: string; pic?: string },
  ) => {
    void apiRequest<{ data: AppItem }>(
      `/api/applications/${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        body: JSON.stringify({
          categoryId: payload.categoryId,
          name: payload.name.trim(),
          description: payload.description.trim(),
          pic: payload.pic?.trim() || null,
        }),
      },
    )
      .then((res) => {
        setApps((prev) => prev.map((a) => (a.id === id ? res.data : a)))
        toast.success('Aplikasi berhasil diperbarui', {
          description: res.data.name,
        })
      })
      .catch((err) => {
        console.error('Gagal memperbarui aplikasi:', err)
        toast.error('Gagal memperbarui aplikasi', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const deleteApp = (id: string) => {
    const target = apps.find((a) => a.id === id)
    setApps((prev) => prev.filter((a) => a.id !== id))
    setBugs((prev) => prev.filter((b) => b.appId !== id))
    setTestDocs((prev) => prev.filter((d) => d.appId !== id))
    setManualBooks((prev) => prev.filter((m) => m.appId !== id))

    void apiRequest(`/api/applications/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
      .then(() => {
        toast.success('Aplikasi berhasil dihapus', {
          description: target?.name,
        })
      })
      .catch((err) => {
        console.error('Gagal menghapus aplikasi:', err)
        toast.error('Gagal menghapus aplikasi', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
        void refreshAll()
      })
  }

  const addBug = (bug: Omit<BugItem, 'id'>) => {
    void apiRequest<{ data: BugItem }>('/api/bugs', {
      method: 'POST',
      body: JSON.stringify(bug),
    })
      .then((res) => {
        setBugs((prev) => [res.data, ...prev])
        toast.success('Bug berhasil ditambahkan', {
          description: `${res.data.id} — ${res.data.title}`,
        })
      })
      .catch((err) => {
        console.error('Gagal menambah bug:', err)
        toast.error('Gagal menambahkan bug', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const updateBug = (id: string, bug: Omit<BugItem, 'id'>) => {
    void apiRequest<{ data: BugItem }>(`/api/bugs/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(bug),
    })
      .then((res) => {
        setBugs((prev) => prev.map((b) => (b.id === id ? res.data : b)))
        toast.success('Bug berhasil diperbarui', {
          description: `${res.data.id} — ${res.data.title}`,
        })
      })
      .catch((err) => {
        console.error('Gagal memperbarui bug:', err)
        toast.error('Gagal memperbarui bug', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const updateBugStatus = (id: string, status: BugStatus) => {
    setBugs((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)))

    void apiRequest<{ data: BugItem }>(`/api/bugs/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })
      .then(() => {
        toast.success('Status bug diperbarui', {
          description: `${id} → ${status}`,
        })
      })
      .catch((err) => {
        console.error('Gagal mengubah status bug:', err)
        toast.error('Gagal mengubah status bug', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
        void refreshAll()
      })
  }

  const updateBugPriority = (id: string, priority: BugPriority) => {
    setBugs((prev) => prev.map((b) => (b.id === id ? { ...b, priority } : b)))

    void apiRequest<{ data: BugItem }>(`/api/bugs/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ priority }),
    })
      .then(() => {
        toast.success('Prioritas bug diperbarui', {
          description: `${id} → ${priority}`,
        })
      })
      .catch((err) => {
        console.error('Gagal mengubah prioritas bug:', err)
        toast.error('Gagal mengubah prioritas bug', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
        void refreshAll()
      })
  }

  const deleteBug = (id: string) => {
    const target = bugs.find((b) => b.id === id)
    setBugs((prev) => prev.filter((b) => b.id !== id))

    void apiRequest(`/api/bugs/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
      .then(() => {
        toast.success('Bug berhasil dihapus', {
          description: target ? `${target.id} — ${target.title}` : id,
        })
      })
      .catch((err) => {
        console.error('Gagal menghapus bug:', err)
        toast.error('Gagal menghapus bug', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
        void refreshAll()
      })
  }

  const addTestDoc = (doc: Omit<TestDocItem, 'id'>) => {
    void apiRequest<{ data: TestDocItem }>('/api/test-docs', {
      method: 'POST',
      body: JSON.stringify(doc),
    })
      .then((res) => {
        setTestDocs((prev) => [res.data, ...prev])
        toast.success('Dokumentasi testing berhasil dibuat', {
          description: `${res.data.id} — ${res.data.feature}`,
        })
      })
      .catch((err) => {
        console.error('Gagal menambah dokumentasi testing:', err)
        toast.error('Gagal membuat dokumentasi testing', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const updateTestDoc = (id: string, doc: Omit<TestDocItem, 'id'>) => {
    void apiRequest<{ data: TestDocItem }>(
      `/api/test-docs/${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(doc),
      },
    )
      .then((res) => {
        setTestDocs((prev) => prev.map((d) => (d.id === id ? res.data : d)))
        toast.success('Dokumentasi testing berhasil diperbarui', {
          description: `${res.data.id} — ${res.data.feature}`,
        })
      })
      .catch((err) => {
        console.error('Gagal memperbarui dokumentasi testing:', err)
        toast.error('Gagal memperbarui dokumentasi testing', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const updateTestDocStatus = (id: string, status: TestStatus) => {
    setTestDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status } : d)),
    )

    void apiRequest<{ data: TestDocItem }>(
      `/api/test-docs/${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      },
    )
      .then(() => {
        toast.success('Status pengujian diperbarui', {
          description: `${id} → ${status}`,
        })
      })
      .catch((err) => {
        console.error('Gagal mengubah status testing:', err)
        toast.error('Gagal mengubah status pengujian', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
        void refreshAll()
      })
  }

  const deleteTestDoc = (id: string) => {
    const target = testDocs.find((d) => d.id === id)
    setTestDocs((prev) => prev.filter((d) => d.id !== id))

    void apiRequest(`/api/test-docs/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
      .then(() => {
        toast.success('Dokumentasi testing berhasil dihapus', {
          description: target ? `${target.id} — ${target.feature}` : id,
        })
      })
      .catch((err) => {
        console.error('Gagal menghapus dokumentasi testing:', err)
        toast.error('Gagal menghapus dokumentasi testing', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
        void refreshAll()
      })
  }

  const addManualBook = (book: Omit<ManualBookItem, 'id'>) => {
    void apiRequest<{ data: ManualBookItem }>('/api/manual-books', {
      method: 'POST',
      body: JSON.stringify(book),
    })
      .then((res) => {
        setManualBooks((prev) => [res.data, ...prev])
        toast.success('Manual book berhasil diunggah', {
          description: res.data.title,
        })
      })
      .catch((err) => {
        console.error('Gagal menambah manual book:', err)
        toast.error('Gagal mengunggah manual book', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const updateManualBook = (id: string, book: Omit<ManualBookItem, 'id'>) => {
    void apiRequest<{ data: ManualBookItem }>(
      `/api/manual-books/${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(book),
      },
    )
      .then((res) => {
        setManualBooks((prev) => prev.map((m) => (m.id === id ? res.data : m)))
        toast.success('Manual book berhasil diperbarui', {
          description: res.data.title,
        })
      })
      .catch((err) => {
        console.error('Gagal memperbarui manual book:', err)
        toast.error('Gagal memperbarui manual book', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
      })
  }

  const deleteManualBook = (id: string) => {
    const target = manualBooks.find((m) => m.id === id)
    setManualBooks((prev) => prev.filter((m) => m.id !== id))

    void apiRequest(`/api/manual-books/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    })
      .then(() => {
        toast.success('Manual book berhasil dihapus', {
          description: target?.title ?? id,
        })
      })
      .catch((err) => {
        console.error('Gagal menghapus manual book:', err)
        toast.error('Gagal menghapus manual book', {
          description: getErrorMessage(err, 'Silakan coba lagi.'),
        })
        void refreshAll()
      })
  }

  return (
    <QaDataContext.Provider
      value={{
        users,
        categories,
        apps,
        bugs,
        testDocs,
        manualBooks,
        loading,
        refreshAll,
        addUser,
        updateUser,
        deleteUser,
        addCategory,
        updateCategory,
        deleteCategory,
        addApp,
        updateApp,
        deleteApp,
        addBug,
        updateBug,
        updateBugStatus,
        updateBugPriority,
        deleteBug,
        addTestDoc,
        updateTestDoc,
        updateTestDocStatus,
        deleteTestDoc,
        addManualBook,
        updateManualBook,
        deleteManualBook,
      }}
    >
      {children}
    </QaDataContext.Provider>
  )
}

export function useQaData() {
  const ctx = useContext(QaDataContext)
  if (!ctx) throw new Error('useQaData must be used inside QaDataProvider')
  return ctx
}
