import Link from 'next/link';
import {
  Book,
  Calendar,
  ClipboardList,
  Compass,
  FileText,
  Bookmark,
  TrendingUp,
  FlaskConical
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { AiPerformanceCard } from '@/components/dashboard/ai-performance-card';

const features = [
  {
    title: 'All Exams',
    description: 'Browse all major Indian entrance exams.',
    icon: Compass,
    href: '#',
  },
  {
    title: 'Syllabus',
    description: 'Searchable syllabus for each exam.',
    icon: Book,
    href: '#',
  },
  {
    title: 'Rules & Guidelines',
    description: 'Eligibility, patterns, and more.',
    icon: FileText,
    href: '#',
  },
  {
    title: 'Preparation Planner',
    description: 'Create your personalized study schedule.',
    icon: Calendar,
    href: '/planner',
  },
  {
    title: 'Exam Updates',
    description: 'Real-time news and announcements.',
    icon: ClipboardList,
    href: '#',
  },
  {
    title: 'Study Resources',
    description: 'Mock tests, papers, and video lectures.',
    icon: FlaskConical,
    href: '/resources',
  },
  {
    title: 'Bookmarks',
    description: 'Access your saved topics and questions.',
    icon: Bookmark,
    href: '#',
  },
  {
    title: 'Progress Tracker',
    description: 'Visualize your subject-wise completion.',
    icon: TrendingUp,
    href: '#',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Hello, User!</h1>
        <p className="text-muted-foreground">
          Welcome back to your ExamMaster dashboard.
        </p>
      </div>

      <div className="relative">
        <Input placeholder="Search for exams, topics, or resources..." className="pr-10" />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.title}>
            <Card className="h-full hover:bg-muted/50 transition-colors hover:shadow-lg">
              <CardHeader>
                <feature.icon className="h-8 w-8 text-primary" />
              </CardHeader>
              <CardContent>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription className="mt-1">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <AiPerformanceCard />
    </div>
  );
}
