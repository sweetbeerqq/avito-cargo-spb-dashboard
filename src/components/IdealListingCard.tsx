import { Camera, CheckCircle2, PhoneCall } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const advantages = [
  "Газель 4 метра, чистый кузов, ремни и плёнка",
  "2-4 аккуратных грузчика в день заказа",
  "Фиксируем цену до начала работ",
  "Оплата наличными, переводом или по счёту",
  "Работаем по СПб и Ленинградской области",
];

const photos = [
  "Машина снаружи и открытый кузов",
  "Крепёжные ремни, плёнка, тележка",
  "Бригада в рабочей форме",
  "Пример перевозки дивана или шкафа",
  "Фото чистого салона и кузова",
];

export function IdealListingCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Идеальное объявление</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-5 xl:grid-cols-[1fr_0.9fr]">
        <div className="grid gap-4">
          <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Заголовок</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-950">
              Газель с грузчиками 24/7 — переезды и доставка мебели по СПб
            </h3>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Описание</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              Быстро и аккуратно перевезём квартиру, офис, мебель или технику по Санкт-Петербургу.
              Подача от 30 минут, Газель 4 метра, опытные грузчики, упаковка и крепление вещей.
              Перед началом работ называем итоговую цену и не добавляем скрытые платежи.
            </p>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Структура цены</p>
            <div className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-3">
              <span className="rounded-sm bg-slate-100 px-3 py-2">Газель: от 1 350 ₽/час</span>
              <span className="rounded-sm bg-slate-100 px-3 py-2">Грузчик: от 700 ₽/час</span>
              <span className="rounded-sm bg-slate-100 px-3 py-2">Переезд: от 5 900 ₽</span>
            </div>
          </div>
          <div className="rounded-md border border-blue-100 bg-blue-50 p-4">
            <div className="flex gap-3">
              <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
              <p className="text-sm font-semibold leading-6 text-blue-950">
                Позвоните или напишите — рассчитаем стоимость за 3 минуты и подберём машину под ваш переезд.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-md border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Преимущества</p>
            <div className="mt-3 grid gap-2">
              {advantages.map((item) => (
                <div key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">Рекомендуемые фото</p>
            <div className="mt-3 grid gap-2">
              {photos.map((item) => (
                <div key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
                  <Camera className="mt-1 h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
