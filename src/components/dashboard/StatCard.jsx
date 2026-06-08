import { Card } from "@heroui/react";

export default function StatCard({ icon: Icon, label, value }) {
  return (
    <Card className="p-4 bg-[#111] border border-white/10 rounded-2xl flex flex-col gap-3">
      {/* Icon */}
      <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5">
        <Icon className="w-5 h-5 text-gray-300" />
      </div>

      {/* Content */}
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <h2 className="text-xl font-semibold text-white">{value}</h2>
      </div>
    </Card>
  );
}