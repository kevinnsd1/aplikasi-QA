import { useEffect, useState } from "react";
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
import { Skeleton } from "@/components/ui/skeleton";
import { useQaData } from "@/context/QaDataContext";
import { apiRequest } from "@/lib/api";

interface MonthlyBugPoint {
  bulan: string;
  ditemukan: number;
  teratasi: number;
}

interface ResolutionTrendPoint {
  minggu: string;
  selesai: number;
  tepatWaktu: number;
}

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

interface DashboardResponse {
  summary: {
    totalBugs: number;
    solvedBugs: number;
    solveRate: number;
    inProgressBugs: number;
    criticalBugs: number;
  };
  monthlyBugData: MonthlyBugPoint[];
  resolutionTrendData: ResolutionTrendPoint[];
  appReports: AppBugReport[];
}

const statusBadgeVariant: Record<
  AppBugReport["status"],
  "success" | "warning" | "danger"
> = {
  Stabil: "success",
  "Dalam Perbaikan": "warning",
  "Perlu Perhatian": "danger",
};

export function DashboardPage() {
  const { bugs, apps, loading: qaLoading } = useQaData();
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
  const [dashLoading, setDashLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setDashLoading(true);
    void apiRequest<{ data: DashboardResponse }>("/api/dashboard")
      .then((res) => {
        if (active) setDashboard(res.data);
      })
      .catch((err) => console.error("Gagal memuat data dashboard:", err))
      .finally(() => {
        if (active) setDashLoading(false);
      });

    return () => {
      active = false;
    };
  }, [bugs, apps]);

  const isLoading = (qaLoading || dashLoading) && !dashboard;

  const summary = dashboard?.summary ?? {
    totalBugs: 0,
    solvedBugs: 0,
    solveRate: 0,
    inProgressBugs: 0,
    criticalBugs: 0,
  };

  const summaryCards = [
    {
      title: "Total Bug Ditemukan",
      value: String(summary.totalBugs),
      description: "Dari seluruh siklus pengujian aktif",
      icon: Bug,
      accent: "text-[#4B1426] bg-[#4B1426]/10",
    },
    {
      title: "Berhasil Diperbaiki",
      value: String(summary.solvedBugs),
      description: `${summary.solveRate}% tingkat penyelesaian`,
      icon: CheckCircle2,
      accent: "text-[#17433F] bg-[#558467]/20",
    },
    {
      title: "Sedang Dikerjakan",
      value: String(summary.inProgressBugs),
      description: "Dalam proses perbaikan programmer",
      icon: Clock,
      accent: "text-amber-700 bg-amber-100",
    },
    {
      title: "Prioritas Critical",
      value: String(summary.criticalBugs),
      description: "Perlu penanganan segera",
      icon: AlertTriangle,
      accent: "text-rose-700 bg-rose-100",
    },
  ];

  const monthlyBugData = dashboard?.monthlyBugData ?? [];
  const resolutionTrendData = dashboard?.resolutionTrendData ?? [];
  const appReports = dashboard?.appReports ?? [];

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
        {isLoading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <Card
                key={idx}
                className="border-slate-200/80 bg-white shadow-xs"
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="size-8 rounded-lg" />
                </CardHeader>
                <CardContent className="space-y-2">
                  <Skeleton className="h-9 w-16" />
                  <Skeleton className="h-3 w-40" />
                </CardContent>
              </Card>
            ))
          : summaryCards.map((item) => {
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
            {isLoading ? (
              <Skeleton className="h-[280px] w-full rounded-lg" />
            ) : (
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
            )}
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
            {isLoading ? (
              <Skeleton className="h-[280px] w-full rounded-lg" />
            ) : (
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
            )}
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
                  {isLoading
                    ? Array.from({ length: 5 }).map((_, idx) => (
                        <tr key={idx}>
                          <td className="py-3.5 pr-4 space-y-1.5">
                            <Skeleton className="h-4 w-44" />
                            <Skeleton className="h-3 w-28" />
                          </td>
                          <td className="py-3.5 px-4">
                            <Skeleton className="h-4 w-8 mx-auto" />
                          </td>
                          <td className="py-3.5 px-4">
                            <Skeleton className="h-4 w-8 mx-auto" />
                          </td>
                          <td className="py-3.5 px-4">
                            <Skeleton className="h-4 w-14 mx-auto" />
                          </td>
                          <td className="py-3.5 px-4">
                            <Skeleton className="h-2.5 w-full rounded-full" />
                          </td>
                          <td className="py-3.5 pl-4 text-right">
                            <Skeleton className="h-5 w-24 ml-auto rounded-full" />
                          </td>
                        </tr>
                      ))
                    : appReports.map((row) => {
                    const percent =
                      row.totalBug > 0
                        ? Math.round((row.teratasi / row.totalBug) * 100)
                        : 100;
                    return (
                      <tr
                        key={row.id}
                        className="hover:bg-slate-50/80 transition-colors"
                      >
                        <td className="py-3.5 pr-4">
                          <div className="font-semibold text-[#17433F]">
                            {row.aplikasi}
                          </div>
                          <div className="text-xs text-slate-400">
                            {row.id}
                            {row.pic && row.pic !== "-" ? ` • ${row.pic}` : ""}
                          </div>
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
