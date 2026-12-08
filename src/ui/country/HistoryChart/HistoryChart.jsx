import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatNumber } from '../../../core/utils/format.js';

export default function HistoryChart({ points }) {
  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={points}>
          <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.4} />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} />
          <YAxis yAxisId="left" tickFormatter={formatNumber} width={90} tick={{ fontSize: 12 }} />
          <YAxis yAxisId="right" orientation="right" tickFormatter={formatNumber} width={70} tick={{ fontSize: 12 }} />
          <Tooltip formatter={(value) => formatNumber(value)} />
          <Legend />
          <Line yAxisId="left" type="monotone" dataKey="cases" name="Випадки" stroke="#2563eb" dot={false} />
          <Line yAxisId="left" type="monotone" dataKey="recovered" name="Одужало" stroke="#16a34a" dot={false} />
          <Line yAxisId="right" type="monotone" dataKey="deaths" name="Смерті" stroke="#dc2626" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
