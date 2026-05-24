import { CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { topAdvantages } from "@/data/avitoCargoSpb";
import { formatPercent } from "@/lib/format";

export function AdvantageInfographics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Преимущества топ-объявлений</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {topAdvantages.map((item) => (
          <div key={item.name} className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-950">{item.name}</p>
              </div>
              <span className="text-sm font-semibold text-blue-700">{formatPercent(item.value)}</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-slate-200">
              <div className="h-2 rounded-full bg-blue-700" style={{ width: `${item.value}%` }} />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
