import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell } from "lucide-react";

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
        <p className="text-muted-foreground">
          Stay updated with the latest alerts and announcements.
        </p>
      </div>
       <Card className="flex items-center justify-center h-full min-h-[400px]">
          <div className="text-center p-8">
              <Bell className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">No new notifications</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                You're all caught up! We'll let you know when there's news.
              </p>
          </div>
      </Card>
    </div>
  );
}
