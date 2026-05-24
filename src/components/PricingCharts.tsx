import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartCard } from "@/components/ChartCard";
import {
  priceByRating,
  priceByService,
  priceSegments,
  pricesByDistrict,
  pricingByHour,
  privateVsCompany,
} from "@/data/avitoCargoSpb";
import { formatPercent, formatRub } from "@/lib/format";

const colors = ["#0f172a", "#1d4ed8", "#475569", "#64748b", "#94a3b8"];

export function PricingCharts() {
  const priceSummary = [
    { label: "Минимальная", value: 900 },
    { label: "Средняя", value: 1370 },
    { label: "Медианная", value: 1350 },
    { label: "Премиальная", value: 2150 },
  ];

  return (
    <section className="grid gap-5 xl:grid-cols-2">
      <ChartCard title="Распределение цен за час" description="Количество активных объявлений по ценовым диапазонам">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={pricingByHour} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="range" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={36} />
            <Tooltip formatter={(value) => `${value} объявлений`} />
            <Bar dataKey="listings" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Цены по районам СПб" description="Средняя ставка за час по ключевым районам">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={pricesByDistrict} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="district" tickLine={false} axisLine={false} interval={0} angle={-15} height={54} />
            <YAxis tickLine={false} axisLine={false} width={48} />
            <Tooltip formatter={(value) => formatRub(Number(value))} />
            <Bar dataKey="price" radius={[4, 4, 0, 0]}>
              {pricesByDistrict.map((item, index) => (
                <Cell key={item.district} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Цена по типу услуги" description="Средняя ставка за час в разных сегментах">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={priceByService} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="service" tickLine={false} axisLine={false} interval={0} angle={-15} height={54} />
            <YAxis tickLine={false} axisLine={false} width={48} />
            <Tooltip formatter={(value) => formatRub(Number(value))} />
            <Bar dataKey="price" fill="#0f172a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Зависимость цены от рейтинга" description="Исполнители с рейтингом 4.8+ удерживают более высокую цену">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" />
            <XAxis dataKey="rating" name="Рейтинг" tickLine={false} axisLine={false} />
            <YAxis dataKey="price" name="Цена" tickLine={false} axisLine={false} width={48} />
            <Tooltip formatter={(value, name) => (name === "Цена" ? formatRub(Number(value)) : value)} />
            <Scatter data={priceByRating} fill="#1d4ed8" />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Частник / компания" description="Сравнение цены и конверсии в контакт">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={privateVsCompany} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="type" tickLine={false} axisLine={false} />
            <YAxis yAxisId="left" tickLine={false} axisLine={false} width={48} />
            <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} width={42} />
            <Tooltip
              formatter={(value, name) =>
                name === "Конверсия" ? formatPercent(Number(value)) : formatRub(Number(value))
              }
            />
            <Legend />
            <Bar yAxisId="left" dataKey="avgPrice" name="Средняя цена" fill="#0f172a" radius={[4, 4, 0, 0]} />
            <Line yAxisId="right" type="monotone" dataKey="conversion" name="Конверсия" stroke="#1d4ed8" strokeWidth={2} />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Ценовые сегменты" description="Минимальная, средняя, медианная и премиальная цена">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={priceSegments} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#e2e8f0" vertical={false} />
            <XAxis dataKey="segment" tickLine={false} axisLine={false} interval={0} angle={-15} height={54} />
            <YAxis tickLine={false} axisLine={false} width={48} />
            <Tooltip formatter={(value) => formatRub(Number(value))} />
            <Legend />
            <Bar dataKey="min" name="Минимум" fill="#94a3b8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="avg" name="Средняя" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="max" name="Премиум" fill="#0f172a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid gap-3 rounded-lg border border-slate-200 bg-white p-5 xl:col-span-2">
        <h3 className="text-base font-semibold text-slate-950">Сводка по цене</h3>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {priceSummary.map((item) => (
            <div key={item.label} className="rounded-md border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-500">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-950">{formatRub(item.value)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
