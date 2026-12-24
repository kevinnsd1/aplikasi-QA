import { AlertTriangle, Bug, CheckCircle2, Clock } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const summaryCards = [
  {
    title: "Total Bug Ditemukan",
    value: "128",
    description: "Dari seluruh siklus pengujian aktif",
    icon: Bug,
    accent: "text-[#4B1426] bg-[#4B1426]/10",
  },
  {
    title: "Berhasil Diperbaiki",
    value: "96",
    description: "75% tingkat penyelesaian",
    icon: CheckCircle2,
    accent: "text-[#17433F] bg-[#558467]/20",
  },
  {
    title: "Sedang Dikerjakan",
    value: "21",
    description: "Dalam proses perbaikan programmer",
    icon: Clock,
    accent: "text-amber-700 bg-amber-100",
  },
  {
    title: "Prioritas Critical",
    value: "11",
    description: "Perlu penanganan segera",
    icon: AlertTriangle,
    accent: "text-rose-700 bg-rose-100",
  },
];

const monthlyBugData = [
  { bulan: "Jul", ditemukan: 24, teratasi: 19 },
  { bulan: "Agu", ditemukan: 18, teratasi: 16 },
  { bulan: "Sep", ditemukan: 28, teratasi: 22 },
  { bulan: "Okt", ditemukan: 22, teratasi: 18 },
  { bulan: "Nov", ditemukan: 19, teratasi: 14 },
  { bulan: "Des", ditemukan: 17, teratasi: 15 },
];

const resolutionTrendData = [
  { minggu: "Mgg 1", selesai: 68, tepatWaktu: 62 },
  { minggu: "Mgg 2", selesai: 72, tepatWaktu: 66 },
  { minggu: "Mgg 3", selesai: 70, tepatWaktu: 65 },
  { minggu: "Mgg 4", selesai: 78, tepatWaktu: 74 },
  { minggu: "Mgg 5", selesai: 82, tepatWaktu: 79 },
  { minggu: "Mgg 6", selesai: 88, tepatWaktu: 84 },
];

interface AppBugReport {
  id: string;
  aplikasi: string;
  pic: string;
  totalBug: number;
  teratasi: number;
  sisaBug: number;
  critical: number;
  status: "Stabil" | "Dalam Perbaikan" | "Perlu Perhatian";
}

const appReports: AppBugReport[] = [
  {
    id: "APP-01",
    aplikasi: "Portal Akademik FIT",
    pic: "Raka Pratama",
    totalBug: 34,
    teratasi: 30,
    sisaBug: 4,
    critical: 0,
    status: "Stabil",
  },
  {
    id: "APP-02",
    aplikasi: "Sistem Presensi Mobile",
    pic: "Nadia Putri",
    totalBug: 28,
    teratasi: 20,
    sisaBug: 8,
    critical: 3,
    status: "Dalam Perbaikan",
  },
  {
    id: "APP-03",
    aplikasi: "E-Commerce AWH Store",
    pic: "Dimas Saputra",
    totalBug: 31,
    teratasi: 19,
    sisaBug: 12,
    critical: 5,
    status: "Perlu Perhatian",
  },
  {
    id: "APP-04",
    aplikasi: "Dashboard Keuangan Internal",
    pic: "Ayu Lestari",
    totalBug: 19,
    teratasi: 17,
    sisaBug: 2,
    critical: 0,
    status: "Stabil",
  },
  {
    id: "APP-05",
    aplikasi: "Aplikasi Helpdesk Tiket",
    pic: "Fajar Nugroho",
    totalBug: 16,
    teratasi: 10,
    sisaBug: 6,
    critical: 3,
    status: "Dalam Perbaikan",
  },
];

const statusBadgeVariant: Record<
  AppBugReport["status"],
  "success" | "warning" | "danger"
> = {
  Stabil: "success",
  "Dalam Perbaikan": "warning",
  "Perlu Perhatian": "danger",
};

export function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard Monitoring QA">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#17433F]">
          Ringkasan Monitoring QA
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Pantau dokumentasi testing, skala prioritas bug fixing, dan progres
          perbaikan tim.
        </p>
      </div>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {summaryCards.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.title}
              className="border-slate-200/80 bg-white shadow-xs"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {item.title}
                </CardTitle>
                <div className={`rounded-lg p-2 ${item.accent}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-[#17433F]">
                  {item.value}
                </p>
                <CardDescription className="text-xs mt-1">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* Side-by-Side Charts: Bar Chart & Line Chart */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Bar Chart: Bug Ditemukan vs Teratasi */}
        <Card className="border-slate-200/80 bg-white shadow-xs">
          <CardHeader>
            <CardTitle className="text-base font-bold text-[#17433F]">
              Perbandingan Bug Ditemukan vs Teratasi
            </CardTitle>
            <CardDescription className="text-xs">
              Jumlah bug yang ditemukan dan berhasil diperbaiki per bulan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%" debounce={220}>
                <BarChart
                  data={monthlyBugData}
                  margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />
                  <XAxis
                    dataKey="bulan"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #E2E8F0",
                      fontSize: "12px",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                  />
                  <Bar
                    dataKey="ditemukan"
                    name="Bug Ditemukan"
                    fill="#4B1426"
                    radius={[6, 6, 0, 0]}
                    barSize={18}
                  />
                  <Bar
                    dataKey="teratasi"
                    name="Bug Teratasi"
                    fill="#558467"
                    radius={[6, 6, 0, 0]}
                    barSize={18}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Line Chart: Tren Keberhasilan Perbaikan Bug */}
        <Card className="border-slate-200/80 bg-white shadow-xs">
          <CardHeader>
            <CardTitle className="text-base font-bold text-[#17433F]">
              Tren Keberhasilan Perbaikan Bug (%)
            </CardTitle>
            <CardDescription className="text-xs">
              Persentase bug terselesaikan dan ketepatan waktu deadline
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%" debounce={220}>
                <LineChart
                  data={resolutionTrendData}
                  margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />
                  <XAxis
                    dataKey="minggu"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#64748B", fontSize: 12 }}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <Tooltip
                    formatter={(value) => [`${value}%`, ""]}
                    contentStyle={{
                      borderRadius: "10px",
                      border: "1px solid #E2E8F0",
                      fontSize: "12px",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="selesai"
                    name="Tingkat Solve"
                    stroke="#17433F"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#17433F" }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="tepatWaktu"
                    name="Sesuai Deadline"
                    stroke="#558467"
                    strokeWidth={2.5}
                    strokeDasharray="5 5"
                    dot={{ r: 4, fill: "#558467" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Application Bug Report Table */}
      <section>
        <Card className="border-slate-200/80 bg-white shadow-xs">
          <CardHeader>
            <CardTitle className="text-base font-bold text-[#17433F]">
              Laporan Status Bug per Aplikasi
            </CardTitle>
            <CardDescription className="text-xs">
              Daftar aplikasi yang sedang dipantau beserta jumlah bug teratasi
              dan sisa bug aktif
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="py-3 pr-4">Aplikasi</th>
                    <th className="py-3 px-4 text-center">Total Bug</th>
                    <th className="py-3 px-4 text-center">Teratasi</th>
                    <th className="py-3 px-4 text-center">Sisa Bug</th>
                    <th className="py-3 px-4">Progres Solve</th>
                    <th className="py-3 pl-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {appReports.map((row) => {
                    const percent = Math.round(
                      (row.teratasi / row.totalBug) * 100,
                    );
                    return (
                      <tr
                        key={row.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-3.5 pr-4">
                          <div className="font-semibold text-[#17433F]">
                            {row.aplikasi}
                          </div>
                          <div className="text-xs text-slate-400">{row.id}</div>
                        </td>
                        <td className="py-3.5 px-4 text-center font-semibold text-slate-700">
                          {row.totalBug}
                        </td>
                        <td className="py-3.5 px-4 text-center font-semibold text-[#558467]">
                          {row.teratasi}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <span
                            className={`font-semibold ${
                              row.sisaBug > 5
                                ? "text-[#4B1426]"
                                : "text-slate-700"
                            }`}
                          >
                            {row.sisaBug}
                          </span>
                          {row.critical > 0 && (
                            <span className="ml-1.5 text-[11px] font-medium text-rose-600">
                              ({row.critical} critical)
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 min-w-[160px]">
                          <div className="flex items-center gap-2.5">
                            <div className="h-2 flex-1 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[#558467] transition-all"
                                style={{ width: `${percent}%` }}
                              />
                            </div>
                            <span className="text-xs font-semibold text-[#17433F] w-9 text-right">
                              {percent}%
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 pl-4 text-right">
                          <Badge variant={statusBadgeVariant[row.status]}>
                            {row.status}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>
    </DashboardLayout>
  );
}
