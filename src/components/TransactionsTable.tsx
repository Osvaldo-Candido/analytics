import { transactions } from "@/data/mock";

const statusStyles: Record<string, string> = {
  Paid: "bg-emerald-500/10 text-emerald-400",
  Pending: "bg-yellow-500/10 text-yellow-400",
  Failed: "bg-red-500/10 text-red-400",
};

export function TransactionsTable() {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
      <h2 className="text-lg font-semibold text-white mb-6">Recent Transactions</h2>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-800 text-zinc-400 text-left">
            <th className="pb-3 font-medium">ID</th>
            <th className="pb-3 font-medium">Customer</th>
            <th className="pb-3 font-medium">Amount</th>
            <th className="pb-3 font-medium">Date</th>
            <th className="pb-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
              <td className="py-3 text-zinc-400">{t.id}</td>
              <td className="py-3 text-white">{t.customer}</td>
              <td className="py-3 text-white font-medium">{t.amount}</td>
              <td className="py-3 text-zinc-400">{t.date}</td>
              <td className="py-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[t.status]}`}>
                  {t.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}