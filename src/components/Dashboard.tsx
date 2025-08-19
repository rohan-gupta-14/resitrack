import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Building, 
  AlertCircle, 
  Bell, 
  Users, 
  DollarSign, 
  Clock,
  Eye,
  Plus
} from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Residents",
      value: "248",
      icon: Users,
      change: "+12 this month",
      color: "text-primary"
    },
    {
      title: "Pending Complaints",
      value: "8",
      icon: AlertCircle,
      change: "-3 from last week",
      color: "text-warning"
    },
    {
      title: "Monthly Collection",
      value: "₹2,45,000",
      icon: DollarSign,
      change: "98% collected",
      color: "text-success"
    },
    {
      title: "Active Notices",
      value: "5",
      icon: Bell,
      change: "2 new today",
      color: "text-accent-foreground"
    }
  ];

  const recentComplaints = [
    {
      id: "C001",
      title: "Water leakage in basement parking",
      resident: "Flat 304 - Rajesh ",
      status: "In Progress",
      priority: "High",
      date: "2 hours ago"
    },
    {
      id: "C002",
      title: "Elevator maintenance required",
      resident: "Flat 507 - Sharma",
      status: "Pending",
      priority: "Medium",
      date: "5 hours ago"
    },
    {
      id: "C003",
      title: "Garden lighting not working",
      resident: "Flat 201 - Amit ",
      status: "Resolved",
      priority: "Low",
      date: "1 day ago"
    }
  ];

  const upcomingPayments = [
    {
      resident: "Flat 101 - Sara",
      amount: "₹5,500",
      dueDate: "Dec 15, 2024",
      status: "Overdue"
    },
    {
      resident: "Flat 205 - ram",
      amount: "₹4,200",
      dueDate: "Dec 20, 2024", 
      status: "Due Soon"
    },
    {
      resident: "Flat 308 - Kumar",
      amount: "₹4,800",
      dueDate: "Dec 25, 2024",
      status: "Upcoming"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Resolved":
        return <Badge className="status-success">{status}</Badge>;
      case "In Progress":
        return <Badge className="status-warning">{status}</Badge>;
      case "Pending":
        return <Badge className="status-pending">{status}</Badge>;
      case "Overdue":
        return <Badge variant="destructive">{status}</Badge>;
      case "Due Soon":
        return <Badge className="status-warning">{status}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 p-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Society Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening in your society today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className={`text-xs ${stat.color}`}>
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full bg-primary/10`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Complaints */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Recent Complaints
              </CardTitle>
              <Button size="sm" className="text-xs">
                <Plus className="w-4 h-4 mr-1" />
                New Complaint
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentComplaints.map((complaint) => (
                  <div key={complaint.id} className="border-b border-border pb-4 last:border-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">
                          {complaint.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {complaint.resident}
                        </p>
                      </div>
                      {getStatusBadge(complaint.status)}
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Priority: {complaint.priority}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {complaint.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                <Eye className="w-4 h-4 mr-2" />
                View All Complaints
              </Button>
            </CardContent>
          </Card>

          {/* Maintenance Payments */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Maintenance Payments
              </CardTitle>
              <Button size="sm" className="text-xs">
                <Plus className="w-4 h-4 mr-1" />
                Send Reminder
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingPayments.map((payment, index) => (
                  <div key={index} className="border-b border-border pb-4 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-foreground">
                          {payment.resident}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Due: {payment.dueDate}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">
                          {payment.amount}
                        </p>
                        {getStatusBadge(payment.status)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                <Eye className="w-4 h-4 mr-2" />
                View All Payments
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;