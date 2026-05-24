import { ArrowRight, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const recommendations = [
  {
    title: "Какую цену поставить",
    text: "Стартовать с 1 350-1 450 ₽/час для Газели с водителем. Для заказа с грузчиками показывать пакет от 5 900 ₽.",
  },
  {
    title: "Какие фото использовать",
    text: "Первое фото — чистая машина с открытым кузовом. Далее: ремни, плёнка, тележка, бригада, пример аккуратно закреплённой мебели.",
  },
  {
    title: "Какой заголовок лучше",
    text: "Газель с грузчиками 24/7 — переезды и доставка мебели по СПб.",
  },
  {
    title: "Какие УТП добавить",
    text: "Подача от 30 минут, фиксированная цена, аккуратная перевозка, упаковка, безналичная оплата, работа без выходных.",
  },
  {
    title: "Какие районы продвигать",
    text: "Приморский и Московский — высокий спрос; Красносельский и Фрунзенский — меньше конкуренции и хороший потенциал.",
  },
  {
    title: "Какие услуги выделить",
    text: "Квартирные переезды, доставка мебели, перевозка холодильников и диванов, переезд под ключ, грузчики отдельно.",
  },
  {
    title: "Как улучшить конверсию",
    text: "Поставить цену в первые строки, добавить гарантии, показать реальные фото, отвечать до 5 минут, вынести отзывы в текст.",
  },
  {
    title: "Какие ошибки избегать",
    text: "Не писать общий заголовок без цены, не использовать стоковые фото, не скрывать доплаты за этажи, не перегружать описание.",
  },
];

export function RecommendationsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Как выйти в топ Авито</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-2">
        {recommendations.map((item) => (
          <div key={item.title} className="flex gap-3 rounded-md border border-slate-200 bg-white p-4">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-700">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </div>
          </div>
        ))}
        <div className="rounded-md border border-blue-100 bg-blue-50 p-4 md:col-span-2">
          <div className="flex gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
            <p className="text-sm leading-6 text-blue-950">
              Главная стратегия: не конкурировать только ценой. Топовые объявления продают доверие,
              скорость подачи, понятный тариф и аккуратность перевозки.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
