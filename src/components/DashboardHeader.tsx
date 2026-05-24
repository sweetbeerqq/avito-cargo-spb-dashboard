import { BarChart3 } from "lucide-react";
import { FilterBar } from "@/components/FilterBar";

export function DashboardHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-slate-900 text-white">
              <BarChart3 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-semibold tracking-normal text-slate-950 sm:text-2xl">
                Avito Cargo Market Analytics — Санкт-Петербург
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Анализ выдачи, цен, конкуренции и спроса в нише грузоперевозок
              </p>
            </div>
          </div>
          <FilterBar />
        </div>
      </div>
    </header>
  );
}
