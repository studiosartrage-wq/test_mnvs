import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { hourlyData } from '../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
);

export default function TimelineChart() {
  const labels = hourlyData.map((d) => d.hour);
  const values = hourlyData.map((d) => d.count);

  const data = {
    labels,
    datasets: [
      {
        label: 'Registrations / hour',
        data: values,
        borderColor: '#D9531E',
        backgroundColor: 'rgba(217, 83, 30, 0.15)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#D9531E',
        pointBorderColor: '#D9531E',
        pointRadius: 3,
        pointHoverRadius: 7,
        borderWidth: 2.5,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        backgroundColor: '#1A1A1A',
        titleColor: '#D9531E',
        bodyColor: '#E0E0E0',
        borderColor: '#333',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context: any) => {
            const val = context.parsed.y;
            const peak = Math.max(...values);
            const suffix = val === peak ? '  🔥 Peak!' : '';
            return `${val} registrations/hr${suffix}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: {
          color: '#888',
          font: { size: 11 },
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: {
          color: '#888',
          font: { size: 11 },
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="admin__chart-container">
      <Line data={data} options={options} />
    </div>
  );
}
