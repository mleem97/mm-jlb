import type { ComponentProps } from "react";
import { Primitive } from "@radix-ui/react-primitive";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: ComponentProps<typeof Primitive.div>) {
  return <Primitive.div className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)} {...props} />;
}
export function CardHeader({ className, ...props }: ComponentProps<typeof Primitive.div>) {
  return <Primitive.div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />;
}
export function CardTitle({ className, ...props }: ComponentProps<typeof Primitive.h3>) {
  return <Primitive.h3 className={cn("text-2xl font-semibold leading-none tracking-tight", className)} {...props} />;
}
export function CardDescription({ className, ...props }: ComponentProps<typeof Primitive.p>) {
  return <Primitive.p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}
export function CardContent({ className, ...props }: ComponentProps<typeof Primitive.div>) {
  return <Primitive.div className={cn("p-6 pt-0", className)} {...props} />;
}
export function CardFooter({ className, ...props }: ComponentProps<typeof Primitive.div>) {
  return <Primitive.div className={cn("flex items-center p-6 pt-0", className)} {...props} />;
}
