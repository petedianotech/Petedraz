import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function RecentActivity() {
  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          Updates on document creation and reviews.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center">
          <Avatar className="h-9 w-9" data-ai-hint="person portrait">
            <AvatarImage src="https://picsum.photos/seed/102/40/40" alt="Avatar" />
            <AvatarFallback>OM</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">Olivia Martin</p>
            <p className="text-sm text-muted-foreground">
              Approved "Brand Style Guide v2".
            </p>
          </div>
          <div className="ml-auto font-medium text-sm">5m ago</div>
        </div>
        <div className="flex items-center">
          <Avatar className="flex h-9 w-9 items-center justify-center space-y-0 border" data-ai-hint="person portrait">
            <AvatarImage src="https://picsum.photos/seed/103/40/40" alt="Avatar" />
            <AvatarFallback>JL</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">Jackson Lee</p>
            <p className="text-sm text-muted-foreground">
              Submitted "API Documentation" for review.
            </p>
          </div>
          <div className="ml-auto font-medium text-sm">1h ago</div>
        </div>
        <div className="flex items-center">
          <Avatar className="h-9 w-9" data-ai-hint="person portrait">
            <AvatarImage src="https://picsum.photos/seed/104/40/40" alt="Avatar" />
            <AvatarFallback>IN</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">Isabella Nguyen</p>
            <p className="text-sm text-muted-foreground">
              Started drafting "Mobile App UI Kit".
            </p>
          </div>
          <div className="ml-auto font-medium text-sm">3h ago</div>
        </div>
        <div className="flex items-center">
          <Avatar className="h-9 w-9" data-ai-hint="person portrait">
            <AvatarImage src="https://picsum.photos/seed/105/40/40" alt="Avatar" />
            <AvatarFallback>WK</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">William Kim</p>
            <p className="text-sm text-muted-foreground">
              Commented on "Security Protocols".
            </p>
          </div>
          <div className="ml-auto font-medium text-sm">1d ago</div>
        </div>
      </CardContent>
    </Card>
  );
}
