"use client";

import { useSession } from "next-auth/react";
import { TrendingUp, TrendingDown, DollarSign, CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { data: session } = useSession();

  const stats = [
    {
      title: "Total Balance",
      value: "$12,345.67",
      change: "+2.5%",
      changeType: "positive",
      icon: DollarSign,
    },
    {
      title: "Monthly Income",
      value: "$8,430.00",
      change: "+12.3%",
      changeType: "positive",
      icon: TrendingUp,
    },
    {
      title: "Monthly Expenses",
      value: "$3,247.89",
      change: "-5.2%",
      changeType: "positive",
      icon: TrendingDown,
    },
    {
      title: "Active Cards",
      value: "3",
      change: "No change",
      changeType: "neutral",
      icon: CreditCard,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <Card>
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold mb-2">
            Welcome back, {session?.user?.name?.split(" ")[0]}!
          </h1>
          <p>Here&apos;s an overview of your financial activity</p>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      stat.changeType === "positive"
                        ? "text-green-600 dark:text-green-400"
                        : stat.changeType === "negative"
                        ? "text-red-600 dark:text-red-400"
                        : "text-muted-foreground"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-1">
                  {stat.value}
                </h3>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity Section */}
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="p-4 h-auto flex-col flex-1 cursor-pointer"
              >
                <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400 mb-2" />
                <span className=" font-medium">Add Income</span>
              </Button>
              <Button
                variant="outline"
                className="p-4 h-auto flex-col flex-1 cursor-pointer"
              >
                <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400 mb-2" />
                <span className=" font-medium">Add Expense</span>
              </Button>
              <Button
                variant="outline"
                className="p-4 h-auto flex-col flex-1 cursor-pointer"
              >
                <CreditCard className="w-6 h-6 text-green-600 dark:text-green-400 mb-2" />
                <span className=" font-medium">Transfer</span>
              </Button>
              <Button
                variant="outline"
                className="p-4 h-auto flex-col flex-1 cursor-pointer"
              >
                <DollarSign className="w-6 h-6 text-purple-600 dark:text-purple-400 mb-2" />
                <span className=" font-medium">Set Budget</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Grocery Store", amount: "-$127.50", date: "Today" },
                {
                  name: "Salary Deposit",
                  amount: "+$3,500.00",
                  date: "Yesterday",
                },
                {
                  name: "Electric Bill",
                  amount: "-$89.32",
                  date: "2 days ago",
                },
                { name: "Coffee Shop", amount: "-$15.75", date: "3 days ago" },
              ].map((transaction, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-2"
                >
                  <div>
                    <p className="font-medium text-foreground">
                      {transaction.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {transaction.date}
                    </p>
                  </div>
                  <span
                    className={`font-semibold ${
                      transaction.amount.startsWith("+")
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {transaction.amount}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
