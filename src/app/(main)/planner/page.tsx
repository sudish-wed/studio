import { PlannerForm } from '@/components/planner-form';

export default function PlannerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Preparation Planner</h1>
        <p className="text-muted-foreground">
          Let's create a smart study schedule tailored just for you.
        </p>
      </div>
      <PlannerForm />
    </div>
  );
}
