import { ReactNode } from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

interface CardItemProps {
  title: string;
  value: string | number;
  percent?: string;
  icon: ReactNode;
  bg: string;
}

export default function CardItem({ title, value, percent, icon, bg }: CardItemProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${bg}`}>
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {percent && <p className="text-xs text-muted-foreground mt-2">{percent}</p>}
      </CardContent>
    </Card>
  );
}
