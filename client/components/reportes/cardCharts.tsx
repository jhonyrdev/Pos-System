import { ReactNode } from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

interface ChartCardProps {
  title: string;
  placeholder: string | ReactNode;
  className?: string;
}

export default function CardChart({ title, placeholder, className = "" }: ChartCardProps) {
  return (
    <Card className={`overflow-hidden bg-transparent rounded-none border-none shadow-none hover:shadow-none ${className}`}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] flex items-center justify-center bg-secondary/30 rounded-xl">
          {typeof placeholder === "string" ? <p className="text-muted-foreground">{placeholder}</p> : placeholder}
        </div>
      </CardContent>
    </Card>
  );
}
