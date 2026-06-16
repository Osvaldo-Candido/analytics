import { kpis } from "@/data/mock";
import { TrendingDown, TrendingUp } from "lucide-react";

export function KpiCards(){
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {
          kpis.map((kp) => {
            return (
              <div key={kp.title} className="rounded-xl border border-zinc-900 bg-zinc-900/50 p-5">
                <p className="text-sm text-zinc-400">{kp.title}</p>
                <p className="mt-2 text-2xl font-bold text-white">{kp.value}</p>
                <div className="mt-1 flex items-center gap-1">
                  {
                    kp.positive ? (
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    )
                  }
                  <span className={`text-sm font-medium ${
                    kp.positive ? "text-emerald-400" : "text-red-400"
                  }`}>
                    {kp.change}
                  </span>
                </div>
              </div>
            )
          })
        }
    </div>
  )
}