import { CategoryChart } from "@/components/CategoryData";
import { KpiCards } from "@/components/KpiCards";
import { RevenueChart } from "@/components/RevenueChart";
import { TransactionsTable } from "@/components/TransactionsTable";

export default function Home(){
  return(
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold text-white mb-8">Analytics Dashboard</h1>
      <KpiCards />
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <RevenueChart />
        <CategoryChart />
      </div>
      <div className="mt-6">
        <TransactionsTable />
      </div>
    </main>
  )
}