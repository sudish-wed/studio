import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FlaskConical } from "lucide-react";

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Study Resources</h1>
        <p className="text-muted-foreground">
          Downloadable content, mock tests, and video lectures.
        </p>
      </div>
       <Card className="flex items-center justify-center h-full min-h-[400px]">
          <div className="text-center p-8">
              <FlaskConical className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-medium">Coming Soon</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                We're busy curating the best study materials for you.
              </p>
          </div>
      </Card>
    </div>
  );
}
