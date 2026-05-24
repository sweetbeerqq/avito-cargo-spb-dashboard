import { Camera, Gauge, Medal, Percent, Receipt, Search, Star, Truck, Users, WalletCards } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { kpi } from "@/data/avitoCargoSpb";
import { formatPercent, formatRating, formatRub, formatViews } from "@/lib/format";

const items = [
  { label: "Всего объявлений", value: kpi.totalListings.toLocaleString("ru-RU"), hint: "в сегменте СПб", icon: Search },
  { label: "Средняя цена за час", value: formatRub(kpi.avgPriceHour), hint: "Газель + водитель", icon: Truck },
  { label: "Средняя цена за заказ", value: formatRub(kpi.avgPriceOrder), hint: "типовой заказ 3-4 часа", icon: WalletCards },
  { label: "Медианная цена", value: formatRub(kpi.medianPrice), hint: "устойчивый центр рынка", icon: Receipt },
  { label: "Средний рейтинг", value: formatRating(kpi.avgRating), hint: "по активным исполнителям", icon: Star },
  { label: "С грузчиками", value: formatPercent(kpi.loadersShare), hint: "объявлений в выдаче", icon: Users },
  { label: "С фото машины", value: formatPercent(kpi.vehiclePhotoShare), hint: "есть доверительный визуал", icon: Camera },
  { label: "Средние просмотры", value: formatViews(kpi.avgViews), hint: "на объявление за 30 дней", icon: Gauge },
  { label: "Конкуренция по району", value: formatPercent(kpi.districtCompetition), hint: "индекс плотности выдачи", icon: Medal },
  { label: "Привлекательность рынка", value: formatPercent(kpi.marketAttractiveness), hint: "спрос выше среднего", icon: Percent },
];

export function KpiCards() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.label}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-500">{item.label}</p>
                  <p className="mt-2 truncate text-2xl font-semibold text-slate-950">{item.value}</p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-blue-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-slate-500">{item.hint}</p>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
