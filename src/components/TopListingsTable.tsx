import { CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { topListings } from "@/data/avitoCargoSpb";
import { formatPercent, formatRating, formatReviews, formatRub, formatViews } from "@/lib/format";

export function TopListingsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Лучшие объявления в выдаче</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Место</TableHead>
              <TableHead className="min-w-[260px]">Название объявления</TableHead>
              <TableHead>Исполнитель</TableHead>
              <TableHead>Район</TableHead>
              <TableHead className="text-right">Цена</TableHead>
              <TableHead className="text-right">Рейтинг</TableHead>
              <TableHead className="text-right">Отзывы</TableHead>
              <TableHead className="text-right">Просмотры</TableHead>
              <TableHead className="text-right">Контакт</TableHead>
              <TableHead>Фото</TableHead>
              <TableHead>УТП</TableHead>
              <TableHead className="min-w-[260px]">Причина позиции</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {topListings.map((listing) => (
              <TableRow key={listing.rank}>
                <TableCell className="font-semibold text-slate-950">#{listing.rank}</TableCell>
                <TableCell>
                  <p className="font-semibold text-slate-950">{listing.title}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{listing.whyTop}</p>
                  <div className="mt-3 grid gap-2 text-xs leading-5 text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">Сильные стороны:</span>{" "}
                      {listing.strengths.join("; ")}.
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Слабые стороны:</span>{" "}
                      {listing.weaknesses.join("; ")}.
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Что скопировать:</span>{" "}
                      {listing.copyStrategy}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap">{listing.performer}</TableCell>
                <TableCell>{listing.district}</TableCell>
                <TableCell className="whitespace-nowrap text-right">
                  {formatRub(listing.priceHour)}/час
                  <p className="text-xs text-slate-500">{formatRub(listing.priceOrder)} заказ</p>
                </TableCell>
                <TableCell className="text-right">{formatRating(listing.rating)}</TableCell>
                <TableCell className="whitespace-nowrap text-right">{formatReviews(listing.reviews)}</TableCell>
                <TableCell className="whitespace-nowrap text-right">{formatViews(listing.views)}</TableCell>
                <TableCell className="text-right">{formatPercent(listing.contactConversion)}</TableCell>
                <TableCell>
                  {listing.hasVehiclePhoto ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-label="Есть фото" />
                  ) : (
                    <XCircle className="h-5 w-5 text-slate-400" aria-label="Нет фото" />
                  )}
                </TableCell>
                <TableCell>
                  {listing.hasUtp ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-label="Есть УТП" />
                  ) : (
                    <XCircle className="h-5 w-5 text-slate-400" aria-label="Нет УТП" />
                  )}
                </TableCell>
                <TableCell className="text-sm leading-6">{listing.highPositionReason}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
