"use client"

import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Dropdown, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown"
import { Bell, LogOut, Moon, Settings, Sun, User } from "lucide-react"
import { useEffect, useState } from "react"

export function Header() {
    const { setTheme, theme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <header className="flex h-16 items-center gap-4 border-b bg-background px-6">
                <div className="flex-1" />
            </header>
        )
    }

    return (
        <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-border bg-background px-6">
            <div className="flex-1">
            </div>
            
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" title="Notificaciones" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
                    <span className="sr-only">Notificaciones</span>
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                    title="Cambiar tema"
                    className="relative"
                >
                    <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Cambiar tema</span>
                </Button>

                <Dropdown
                    align="right"
                    trigger={
                        <Button variant="ghost" className="flex items-center gap-3 px-3 py-2 h-auto hover:bg-secondary">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary ring-2 ring-primary/20">
                                <User className="h-4 w-4" />
                            </div>
                            <div className="hidden md:flex flex-col text-left">
                                <p className="text-sm font-semibold leading-none">Admin User</p>
                                <p className="text-xs text-muted-foreground mt-1">admin@pos.com</p>
                            </div>
                        </Button>
                    }
                >
                    
                    <div className="py-2">
                        <DropdownItem onClick={() => console.log("Logout")} className="mx-2 rounded-md flex items-center text-destructive hover:bg-destructive/10 hover:text-destructive">
                            <LogOut className="mr-3 h-4 w-4" />
                            <span className="font-medium">Cerrar Sesión</span>
                        </DropdownItem>
                    </div>
                </Dropdown>
            </div>
        </header>
    )
}
