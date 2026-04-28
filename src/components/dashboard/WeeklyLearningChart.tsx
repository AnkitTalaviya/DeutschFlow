import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

export function WeeklyLearningChart({
  data,
}: {
  data: Array<{
    date: string;
    label: string;
    reviewed: number;
    retained: number;
  }>;
}) {
  return (
    <section className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Weekly Activity</p>
        <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">Your last 7 days</h2>
      </div>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="reviewedGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="retainedGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" vertical={false} />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                borderRadius: '1rem',
                border: '1px solid rgba(148,163,184,0.2)',
                backgroundColor: 'rgba(15,23,42,0.96)',
                color: '#fff',
                fontSize: 12,
              }}
            />
            <Area type="monotone" dataKey="reviewed" stroke="#6366f1" fill="url(#reviewedGradient)" strokeWidth={3} />
            <Area type="monotone" dataKey="retained" stroke="#10b981" fill="url(#retainedGradient)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
