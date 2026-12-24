import { createContext, useContext, useState, type ReactNode } from 'react'

export type BugPriority = 'Critical' | 'High' | 'Medium' | 'Low'
export type BugStatus = 'Open' | 'In Progress' | 'Solved'
export type TestStatus = 'Pass' | 'Fail'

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
}

export interface CategoryItem {
  id: string
  name: string
  description: string
}

interface QaDataContextValue {
  categories: CategoryItem[]
  apps: AppItem[]
  bugs: BugItem[]
  testDocs: TestDocItem[]
  manualBooks: ManualBookItem[]
  addCategory: (name: string, description: string) => void
  deleteCategory: (id: string) => void
  addApp: (categoryId: string, name: string, description: string) => void
  deleteApp: (id: string) => void
  addBug: (bug: Omit<BugItem, 'id'>) => void
  updateBugStatus: (id: string, status: BugStatus) => void
  updateBugPriority: (id: string, priority: BugPriority) => void
  deleteBug: (id: string) => void
  addTestDoc: (doc: Omit<TestDocItem, 'id'>) => void
  updateTestDocStatus: (id: string, status: TestStatus) => void
  deleteTestDoc: (id: string) => void
  addManualBook: (book: Omit<ManualBookItem, 'id'>) => void
  deleteManualBook: (id: string) => void
}

const initialCategories: CategoryItem[] = [
  { id: 'cat-1', name: 'Web Internal', description: 'Aplikasi web operasional internal' },
  { id: 'cat-2', name: 'Mobile App', description: 'Aplikasi Android & iOS' },
  { id: 'cat-3', name: 'E-Commerce', description: 'Platform toko online & transaksi' },
]

const initialApps: AppItem[] = [
  { id: 'app-1', categoryId: 'cat-1', name: 'Portal Akademik FIT', description: 'Sistem informasi mahasiswa & dosen' },
  { id: 'app-2', categoryId: 'cat-1', name: 'Dashboard Keuangan Internal', description: 'Rekap dan pelaporan keuangan' },
  { id: 'app-3', categoryId: 'cat-2', name: 'Sistem Presensi Mobile', description: 'Absensi berbasis GPS' },
  { id: 'app-4', categoryId: 'cat-3', name: 'E-Commerce AWH Store', description: 'Toko online dan manajemen pesanan' },
]

const initialBugs: BugItem[] = [
  {
    id: 'BUG-101',
    appId: 'app-1',
    title: 'Tombol cetak KRS tidak merespons di Safari',
    priority: 'High',
    status: 'In Progress',
    deadline: '2026-12-28',
  },
  {
    id: 'BUG-102',
    appId: 'app-1',
    title: 'Error 500 saat upload foto profil > 2MB',
    priority: 'Critical',
    status: 'Open',
    deadline: '2026-12-26',
  },
  {
    id: 'BUG-103',
    appId: 'app-1',
    title: 'Label filter semester terpotong di layar kecil',
    priority: 'Low',
    status: 'Solved',
    deadline: '2026-12-22',
  },
  {
    id: 'BUG-201',
    appId: 'app-2',
    title: 'Total rekap bulanan tidak sinkron dengan export CSV',
    priority: 'Critical',
    status: 'Open',
    deadline: '2026-12-27',
  },
  {
    id: 'BUG-301',
    appId: 'app-3',
    title: 'GPS gagal mengunci lokasi di Android 14',
    priority: 'Critical',
    status: 'In Progress',
    deadline: '2026-12-26',
  },
  {
    id: 'BUG-401',
    appId: 'app-4',
    title: 'Kode voucher diskon tidak terpotong di halaman checkout',
    priority: 'Critical',
    status: 'Open',
    deadline: '2026-12-25',
  },
]

const initialTestDocs: TestDocItem[] = [
  {
    id: 'TC-001',
    appId: 'app-1',
    feature: 'Fitur Login & Logout',
    steps: '1. Buka halaman /login\n2. Masukkan email & password valid\n3. Klik tombol Log In lalu klik Keluar',
    expectedResult: 'User berhasil masuk ke dashboard dan dapat logout kembali ke halaman login.',
    actualResult: 'Berjalan sesuai harapan tanpa error.',
    status: 'Pass',
    testedAt: '2026-12-23',
  },
  {
    id: 'TC-002',
    appId: 'app-1',
    feature: 'Upload Foto Profil > 2MB',
    steps: '1. Masuk ke menu Profil\n2. Pilih file gambar berukuran 3.5MB\n3. Klik Simpan Perubahan',
    expectedResult: 'Muncul pesan validasi ukuran file maksimal 2MB.',
    actualResult: 'Halaman menampilkan Error 500 Internal Server Error.',
    status: 'Fail',
    testedAt: '2026-12-24',
  },
  {
    id: 'TC-003',
    appId: 'app-3',
    feature: 'Presensi GPS Android 14',
    steps: '1. Aktifkan lokasi perangkat\n2. Buka halaman Presensi\n3. Tekan tombol Check-In',
    expectedResult: 'Koordinat lokasi terkunci otomatis dalam < 5 detik.',
    actualResult: 'Loading terus menerus dan koordinat tidak terbaca.',
    status: 'Fail',
    testedAt: '2026-12-24',
  },
  {
    id: 'TC-004',
    appId: 'app-4',
    feature: 'Pendaftaran Akun Pembeli',
    steps: '1. Buka halaman Register\n2. Isi nama, email, dan password\n3. Klik Daftar',
    expectedResult: 'Akun tersimpan dan email verifikasi terkirim.',
    actualResult: 'Akun berhasil dibuat dan email verifikasi masuk.',
    status: 'Pass',
    testedAt: '2026-12-22',
  },
]

const initialManualBooks: ManualBookItem[] = [
  {
    id: 'MB-001',
    appId: 'app-1',
    title: 'Panduan Pengguna Portal Akademik FIT',
    description:
      'Buku panduan lengkap penggunaan fitur KRS, jadwal kuliah, dan pengelolaan nilai mahasiswa & dosen.',
    version: 'v2.1',
    updatedAt: '2026-12-20',
    pdfName: 'Manual-Book-Portal-Akademik-FIT-v2.1.pdf',
  },
  {
    id: 'MB-002',
    appId: 'app-3',
    title: 'Panduan Presensi Mobile Android & iOS',
    description:
      'Langkah instalasi, aktivasi GPS, cara melakukan check-in/check-out, serta pengajuan izin.',
    version: 'v1.4',
    updatedAt: '2026-12-22',
    pdfName: 'Manual-Book-Presensi-Mobile-v1.4.pdf',
  },
  {
    id: 'MB-003',
    appId: 'app-4',
    title: 'Manual Admin E-Commerce AWH Store',
    description:
      'Panduan manajemen produk, kode voucher diskon, proses checkout, dan rekap pesanan pelanggan.',
    version: 'v3.0',
    updatedAt: '2026-12-24',
    pdfName: 'Manual-Book-AWH-Store-v3.0.pdf',
  },
]

const QaDataContext = createContext<QaDataContextValue | null>(null)

export function QaDataProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<CategoryItem[]>(initialCategories)
  const [apps, setApps] = useState<AppItem[]>(initialApps)
  const [bugs, setBugs] = useState<BugItem[]>(initialBugs)
  const [testDocs, setTestDocs] = useState<TestDocItem[]>(initialTestDocs)
  const [manualBooks, setManualBooks] =
    useState<ManualBookItem[]>(initialManualBooks)

  const addCategory = (name: string, description: string) => {
    setCategories((prev) => [
      ...prev,
      { id: `cat-${Date.now()}`, name: name.trim(), description: description.trim() },
    ])
  }

  const deleteCategory = (id: string) => {
    const removedAppIds = apps.filter((a) => a.categoryId === id).map((a) => a.id)
    setCategories((prev) => prev.filter((c) => c.id !== id))
    setApps((prev) => prev.filter((a) => a.categoryId !== id))
    setBugs((prev) => prev.filter((b) => !removedAppIds.includes(b.appId)))
  }

  const addApp = (categoryId: string, name: string, description: string) => {
    setApps((prev) => [
      ...prev,
      { id: `app-${Date.now()}`, categoryId, name: name.trim(), description: description.trim() },
    ])
  }

  const deleteApp = (id: string) => {
    setApps((prev) => prev.filter((a) => a.id !== id))
    setBugs((prev) => prev.filter((b) => b.appId !== id))
  }

  const addBug = (bug: Omit<BugItem, 'id'>) => {
    setBugs((prev) => [
      { ...bug, id: `BUG-${Math.floor(100 + Math.random() * 900)}` },
      ...prev,
    ])
  }

  const updateBugStatus = (id: string, status: BugStatus) => {
    setBugs((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)))
  }

  const updateBugPriority = (id: string, priority: BugPriority) => {
    setBugs((prev) => prev.map((b) => (b.id === id ? { ...b, priority } : b)))
  }

  const deleteBug = (id: string) => {
    setBugs((prev) => prev.filter((b) => b.id !== id))
  }

  const addTestDoc = (doc: Omit<TestDocItem, 'id'>) => {
    setTestDocs((prev) => [
      { ...doc, id: `TC-${String(Math.floor(100 + Math.random() * 900))}` },
      ...prev,
    ])
  }

  const updateTestDocStatus = (id: string, status: TestStatus) => {
    setTestDocs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status } : d)),
    )
  }

  const deleteTestDoc = (id: string) => {
    setTestDocs((prev) => prev.filter((d) => d.id !== id))
  }

  const addManualBook = (book: Omit<ManualBookItem, 'id'>) => {
    setManualBooks((prev) => [
      { ...book, id: `MB-${String(Math.floor(100 + Math.random() * 900))}` },
      ...prev,
    ])
  }

  const deleteManualBook = (id: string) => {
    setManualBooks((prev) => prev.filter((m) => m.id !== id))
  }

  return (
    <QaDataContext.Provider
      value={{
        categories,
        apps,
        bugs,
        testDocs,
        manualBooks,
        addCategory,
        deleteCategory,
        addApp,
        deleteApp,
        addBug,
        updateBugStatus,
        updateBugPriority,
        deleteBug,
        addTestDoc,
        updateTestDocStatus,
        deleteTestDoc,
        addManualBook,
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
