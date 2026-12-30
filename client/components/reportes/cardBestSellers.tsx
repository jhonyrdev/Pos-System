import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";

interface Seller {
  name: string;
  sales: number;
  amount: string;
}

const sellers: Seller[] = [
  { name: "Juan Perez", sales: 15, amount: "$600.00" },
  { name: "Maria R.", sales: 12, amount: "$450.00" },
  { name: "Carlos L.", sales: 8, amount: "$320.00" },
];

export default function CardBestSellers() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>Mejores Vendedores</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sellers.map((s) => (
            <div key={s.name} className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
              <div className="flex-1">
                <p className="text-sm font-medium">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.sales} ventas</p>
              </div>
              <div className="font-semibold text-primary">{s.amount}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
