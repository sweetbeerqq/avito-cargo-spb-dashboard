import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";

export function FilterBar() {
  return (
    <div className="flex flex-col gap-3 xl:items-end">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Select label="Район СПб" defaultValue="all">
          <option value="all">Все районы</option>
          <option value="primorskiy">Приморский</option>
          <option value="moskovskiy">Московский</option>
          <option value="nevskiy">Невский</option>
          <option value="central">Центральный</option>
        </Select>
        <Select label="Тип услуги" defaultValue="all">
          <option value="all">Все услуги</option>
          <option value="gazel">Газель</option>
          <option value="moving">Квартирный переезд</option>
          <option value="loaders">Грузчики</option>
          <option value="furniture">Доставка мебели</option>
        </Select>
        <Select label="Цена" defaultValue="all">
          <option value="all">Любая</option>
          <option value="economy">До 1 200 ₽/час</option>
          <option value="standard">1 200-1 700 ₽/час</option>
          <option value="premium">От 1 700 ₽/час</option>
        </Select>
        <Select label="Рейтинг" defaultValue="48">
          <option value="48">4.8+</option>
          <option value="45">4.5+</option>
          <option value="all">Любой</option>
        </Select>
        <Select label="Дата публикации" defaultValue="30">
          <option value="7">7 дней</option>
          <option value="30">30 дней</option>
          <option value="90">90 дней</option>
        </Select>
      </div>
      <Button className="w-full sm:w-auto">
        <Download className="h-4 w-4" aria-hidden="true" />
        Экспорт отчёта
      </Button>
    </div>
  );
}
