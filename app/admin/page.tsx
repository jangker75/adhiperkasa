import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FileText,
  Package,
  MessageSquare,
  Eye,
  TrendingUp,
  Users,
} from "lucide-react";

// This would normally come from the API
const stats = [
  {
    title: "Total Pages",
    value: "12",
    description: "Active pages",
    icon: FileText,
    trend: "+2 from last month",
  },
  {
    title: "Products",
    value: "48",
    description: "Published products",
    icon: Package,
    trend: "+5 from last month",
  },
  {
    title: "Inquiries",
    value: "24",
    description: "New this month",
    icon: MessageSquare,
    trend: "+12% from last month",
  },
  {
    title: "Page Views",
    value: "2,345",
    description: "This month",
    icon: Eye,
    trend: "+18% from last month",
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your admin dashboard. Manage your website content here.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
              <div className="mt-2 flex items-center text-xs text-green-600">
                <TrendingUp className="mr-1 h-3 w-3" />
                {stat.trend}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Inquiries</CardTitle>
            <CardDescription>Latest contact form submissions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 rounded-lg border p-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">John Doe</p>
                    <p className="text-xs text-muted-foreground">
                      Inquiry about Garage Door
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">2h ago</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <a
                href="/admin/pages/new"
                className="flex items-center gap-3 rounded-lg border p-3 hover:bg-muted transition-colors"
              >
                <FileText className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Create New Page</span>
              </a>
              <a
                href="/admin/products/new"
                className="flex items-center gap-3 rounded-lg border p-3 hover:bg-muted transition-colors"
              >
                <Package className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Add New Product</span>
              </a>
              <a
                href="/admin/inquiries"
                className="flex items-center gap-3 rounded-lg border p-3 hover:bg-muted transition-colors"
              >
                <MessageSquare className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">View All Inquiries</span>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
