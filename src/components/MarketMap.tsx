import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Bar, BarChart } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { marketInsights, pricesByDistrict } from "@/data/avitoCargoSpb";

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-sm border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function MarketMap() {
  return (
    <section className="grid gap-5 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Анализ рынка</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <ListBlock title="Самые конкурентные районы" items={marketInsights.competitiveDistricts} />
          <ListBlock title="Районы с высоким спросом" items={marketInsights.highDemandDistricts} />
          <ListBlock title="Недооценённые районы" items={marketInsights.undervaluedDistricts} />
          <ListBlock title="Популярные формулировки" items={marketInsights.popularPhrases} />
          <ListBlock title="Частые УТП" items={marketInsights.commonUtps} />
          <ListBlock title="Слабые места большинства объявлений" items={marketInsights.weakSpots} />
        </CardContent>
      </Card>

      <div className="grid gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Спрос и конкуренция по районам</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={pricesByDistrict} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="district" tickLine={false} axisLine={false} interval={0} angle={-15} height={54} />
                  <YAxis tickLine={false} axisLine={false} width={36} />
                  <Tooltip />
                  <Bar dataKey="demand" name="Спрос" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="competition" name="Конкуренция" fill="#64748b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Сезонность и прогноз спроса</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5 lg:grid-cols-2">
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={marketInsights.seasonality} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} width={36} />
                  <Tooltip />
                  <Line type="monotone" dataKey="demand" name="Спрос" stroke="#0f172a" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={marketInsights.forecast30d} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="period" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} width={36} />
                  <Tooltip />
                  <Bar dataKey="demand" name="Прогноз" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
