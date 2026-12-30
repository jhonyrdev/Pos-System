"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  ArrowLeftRight,
  MoreHorizontal,
  User,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

type SidebarProps = React.HTMLAttributes<HTMLDivElement>;

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const routes = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      href: "/",
    },
    {
      label: "Ventas",
      icon: ShoppingCart,
      href: "/ventas",
    },
    {
      label: "Productos",
      icon: Package,
      href: "/producto",
    },
    {
      label: "Clientes",
      icon: Users,
      href: "/cliente",
    },
    {
      label: "Reportes",
      icon: BarChart3,
      href: "/reporte",
    },
    {
      label: "Movimientos",
      icon: ArrowLeftRight,
      href: "/movimientos",
    },
    {
      label: "Más",
      icon: MoreHorizontal,
      href: "/mas",
      subRoutes: [
        { label: "Usuarios", href: "/mas/usuarios" },
        { label: "Sucursales", href: "/mas/sucursal" },
        { label: "Configuración", href: "/mas/configuracion" },
      ],
    },
  ];

  const toggleSection = (label: string) => {
    setExpandedSections((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {!isMobileOpen && (
        <div className="lg:hidden fixed top-4 left-4 z-50">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="bg-background shadow-md"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      )}

      <div
        className={cn(
          "flex flex-col h-screen border-r border-sidebar-border bg-sidebar fixed lg:sticky lg:top-0 inset-y-0 left-0 z-40 transition-transform duration-300 ease-in-out w-64 shadow-lg lg:shadow-none",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          className,
        )}
      >
        <div className="flex items-center justify-between py-3 px-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-lg font-bold text-sidebar-foreground">
                POS System
              </h2>
              <p className="text-xs text-muted-foreground">Profesional</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-1">
            {routes.map((route) => {
              const hasSubRoutes =
                route.subRoutes && route.subRoutes.length > 0;
              const isExpanded = expandedSections.includes(route.label);
              const isRouteActive = isActive(route.href);

              return (
                <div key={route.href}>
                  {hasSubRoutes ? (
                    <button
                      onClick={() => toggleSection(route.label)}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium",
                        isRouteActive
                          ? "border-b-4 border-primary"
                          : "text-sidebar-foreground hover:text-primary",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <route.icon className="h-5 w-5 flex-shrink-0" />
                        <span>{route.label}</span>
                      </div>
                      <ChevronRight
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isExpanded && "rotate-90",
                        )}
                      />
                    </button>
                  ) : (
                    <Link
                      href={route.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 text-sm font-medium",
                        isRouteActive
                          ? "border-l-4 border-primary"
                          : "text-sidebar-foreground",
                      )}
                    >
                      <route.icon className="h-5 w-5 flex-shrink-0" />
                      <span>{route.label}</span>
                    </Link>
                  )}

                  {hasSubRoutes && (isExpanded || isRouteActive) && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-sidebar-border pl-4 py-1">
                      {route.subRoutes.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setIsMobileOpen(false)}
                          className={cn(
                            "block px-3 py-2 rounded-md text-sm transition-all duration-200",
                            pathname === sub.href
                              ? "text-primary font-medium"
                              : "text-muted-foreground hover:text-sidebar-foreground ",
                          )}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent/30 hover:bg-sidebar-accent/50 transition-colors cursor-pointer">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary">
              <User className="h-5 w-5" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold text-sidebar-foreground truncate">
                Admin User
              </p>
              <p className="text-xs text-muted-foreground truncate">
                admin@pos.com
              </p>
            </div>
          </div>
        </div>
      </div>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}
