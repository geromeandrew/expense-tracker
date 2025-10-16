import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { expenseApi, Expense, ExpenseCreate, ExpenseSummary, ExpenseComparison, ExpenseTrends } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ExpenseDialog } from '@/components/ExpenseDialog';
import { ExpenseList } from '@/components/ExpenseList';
import { PeriodFilter } from '@/components/PeriodFilter';
import { StatCard } from '@/components/StatCard';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useToast } from '@/components/ui/use-toast';
import { Plus, DollarSign, TrendingUp, Receipt, LogOut, BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar } from 'recharts';
import { format } from 'date-fns';

const COLORS = ['#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#06b6d4', '#6366f1'];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [summary, setSummary] = useState<ExpenseSummary | null>(null);
  const [comparison, setComparison] = useState<ExpenseComparison | null>(null);
  const [trends, setTrends] = useState<ExpenseTrends | null>(null);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>();
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  const fetchData = async (period: string = 'all') => {
    try {
      const [expensesData, summaryData, comparisonData, trendsData] = await Promise.all([
        expenseApi.getAll(),
        expenseApi.getSummary(period === 'all' ? undefined : period),
        expenseApi.getComparison(),
        expenseApi.getTrends(),
      ]);
      setExpenses(expensesData);
      setSummary(summaryData);
      setComparison(comparisonData);
      setTrends(trendsData);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch expenses',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(selectedPeriod);
  }, [selectedPeriod]);

  const handleAddExpense = async (expense: ExpenseCreate) => {
    try {
      await expenseApi.create(expense);
      toast({
        title: 'Success',
        description: 'Expense added successfully',
      });
      fetchData(selectedPeriod);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to add expense',
        variant: 'destructive',
      });
    }
  };

  const handleUpdateExpense = async (expense: ExpenseCreate) => {
    if (!editingExpense) return;
    try {
      await expenseApi.update(editingExpense.id, expense);
      toast({
        title: 'Success',
        description: 'Expense updated successfully',
      });
      fetchData(selectedPeriod);
      setEditingExpense(undefined);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update expense',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteExpense = async (id: number) => {
    if (!confirm('Are you sure you want to delete this expense?')) return;
    try {
      await expenseApi.delete(id);
      toast({
        title: 'Success',
        description: 'Expense deleted successfully',
      });
      fetchData(selectedPeriod);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete expense',
        variant: 'destructive',
      });
    }
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setDialogOpen(true);
  };

  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setEditingExpense(undefined);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-bg-light">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your expenses...</p>
        </div>
      </div>
    );
  }

  const chartData = summary?.by_category.map((item) => ({
    name: item.category,
    value: item.total,
    count: item.count,
  })) || [];

  const dailyTrendData = trends?.daily.map((item) => ({
    date: format(new Date(item.date), 'MMM dd'),
    amount: item.total,
  })) || [];

  return (
    <div className="min-h-screen gradient-bg-light">
      <div className="container mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Expense Tracker
            </h1>
            <p className="text-muted-foreground mt-1">Welcome back, {user?.username}! 👋</p>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="outline" onClick={logout} className="hover-lift">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Period Filter */}
        <div className="mb-6">
          <PeriodFilter selectedPeriod={selectedPeriod} onPeriodChange={setSelectedPeriod} />
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard
            title="Total Expenses"
            value={`$${summary?.total.toFixed(2) || '0.00'}`}
            icon={DollarSign}
            trend={comparison ? {
              value: comparison.month_change,
              isPositive: comparison.month_change <= 0
            } : undefined}
            delay={0}
          />
          <StatCard
            title="Number of Expenses"
            value={`${summary?.count || 0}`}
            icon={Receipt}
            delay={100}
          />
          <StatCard
            title="Daily Average"
            value={`$${summary?.daily_average.toFixed(2) || '0.00'}`}
            icon={TrendingUp}
            delay={200}
          />
          <StatCard
            title="This Week"
            value={`$${comparison?.this_week.toFixed(2) || '0.00'}`}
            icon={BarChart3}
            trend={comparison ? {
              value: comparison.week_change,
              isPositive: comparison.week_change <= 0
            } : undefined}
            delay={300}
          />
        </div>

        {/* Comparison Cards */}
        {comparison && (
          <div className="grid gap-4 md:grid-cols-2 mb-8">
            <Card className="hover-lift animate-slide-up" style={{ animationDelay: '400ms' }}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Weekly Comparison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">This Week</span>
                    <span className="text-lg font-bold">${comparison.this_week.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Last Week</span>
                    <span className="text-lg font-semibold text-muted-foreground">${comparison.last_week.toFixed(2)}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <span className={`text-sm font-medium ${comparison.week_change <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {comparison.week_change <= 0 ? '↓' : '↑'} {Math.abs(comparison.week_change).toFixed(1)}% 
                      {comparison.week_change <= 0 ? ' less spending' : ' more spending'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift animate-slide-up" style={{ animationDelay: '500ms' }}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Monthly Comparison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">This Month</span>
                    <span className="text-lg font-bold">${comparison.this_month.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Last Month</span>
                    <span className="text-lg font-semibold text-muted-foreground">${comparison.last_month.toFixed(2)}</span>
                  </div>
                  <div className="pt-2 border-t">
                    <span className={`text-sm font-medium ${comparison.month_change <= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {comparison.month_change <= 0 ? '↓' : '↑'} {Math.abs(comparison.month_change).toFixed(1)}% 
                      {comparison.month_change <= 0 ? ' less spending' : ' more spending'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Expenses List */}
          <div className="animate-slide-up" style={{ animationDelay: '600ms' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Recent Expenses</h2>
              <Button onClick={() => setDialogOpen(true)} className="hover-lift">
                <Plus className="h-4 w-4 mr-2" />
                Add Expense
              </Button>
            </div>
            <div className="max-h-[600px] overflow-y-auto pr-2 space-y-3">
              <ExpenseList
                expenses={expenses}
                onEdit={handleEdit}
                onDelete={handleDeleteExpense}
              />
            </div>
          </div>

          {/* Charts */}
          <div className="space-y-6">
            {/* Category Pie Chart */}
            <Card className="hover-lift animate-slide-up" style={{ animationDelay: '700ms' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5 text-primary" />
                  Expenses by Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={90}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-[300px]">
                    <p className="text-muted-foreground">No data to display</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Daily Trend Line Chart */}
            <Card className="hover-lift animate-slide-up" style={{ animationDelay: '800ms' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  30-Day Spending Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                {dailyTrendData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={dailyTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis 
                        dataKey="date" 
                        tick={{ fontSize: 12 }}
                        interval="preserveStartEnd"
                      />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
                      <Line 
                        type="monotone" 
                        dataKey="amount" 
                        stroke="#8b5cf6" 
                        strokeWidth={2}
                        dot={{ fill: '#8b5cf6', r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-[250px]">
                    <p className="text-muted-foreground">No trend data available</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <ExpenseDialog
        open={dialogOpen}
        onOpenChange={handleDialogClose}
        onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
        expense={editingExpense}
      />
    </div>
  );
}
