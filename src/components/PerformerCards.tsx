import { Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { performers } from "@/data/avitoCargoSpb";
import { formatRating, formatReviews, formatRub } from "@/lib/format";

export function PerformerCards() {
  return (
    <section>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-950">Лучшие исполнители</h2>
        <p className="mt-1 text-sm text-slate-500">
          Исполнители, которые стабильно получают просмотры, доверие и контакты.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        {performers.map((performer) => (
          <Card key={performer.name}>
            <CardHeader>
              <CardTitle className="leading-6">{performer.name}</CardTitle>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1 rounded-sm bg-blue-50 px-2 py-1 text-blue-700">
                  <Star className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatRating(performer.rating)}
                </span>
                <span className="rounded-sm bg-slate-100 px-2 py-1">{formatReviews(performer.reviews)}</span>
                <span className="rounded-sm bg-slate-100 px-2 py-1">{formatRub(performer.avgPrice)}</span>
              </div>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm leading-6 text-slate-700">
              <p>
                <span className="font-semibold text-slate-950">Специализация:</span> {performer.specialization}
              </p>
              <p>
                <span className="font-semibold text-slate-950">УТП:</span> {performer.utp}
              </p>
              <p className="rounded-md border border-slate-200 bg-slate-50 p-3 text-slate-600">
                {performer.sampleText}
              </p>
              <p>
                <span className="font-semibold text-slate-950">Причина успеха:</span>{" "}
                {performer.successReason}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
