import { Button } from '@/components/ui/button';
import { Calendar, TrendingUp, Clock } from 'lucide-react';

interface PeriodFilterProps {
  selectedPeriod: string;
  onPeriodChange: (period: string) => void;
}

const periods = [
  { value: 'week', label: 'This Week', icon: Clock },
  { value: 'bimonthly', label: 'Bi-Monthly', icon: Calendar },
  { value: 'month', label: 'This Month', icon: TrendingUp },
  { value: 'all', label: 'All Time', icon: Calendar },
];

export function PeriodFilter({ selectedPeriod, onPeriodChange }: PeriodFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 animate-fade-in">
      {periods.map((period) => {
        const Icon = period.icon;
        return (
          <Button
            key={period.value}
            variant={selectedPeriod === period.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => onPeriodChange(period.value)}
            className="transition-all duration-200 hover:scale-105"
          >
            <Icon className="h-4 w-4 mr-2" />
            {period.label}
          </Button>
        );
      })}
    </div>
  );
}
