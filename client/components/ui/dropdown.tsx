"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface DropdownProps {
    trigger: React.ReactNode
    children: React.ReactNode
    align?: "left" | "right"
}

export function Dropdown({ trigger, children, align = "right" }: DropdownProps) {
    const [isOpen, setIsOpen] = React.useState(false)
    const dropdownRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            <div onClick={() => setIsOpen(!isOpen)}>{trigger}</div>
            {isOpen && (
                <div
                    className={cn(
                        "absolute z-50 mt-2 w-56 rounded-md border border-border bg-popover shadow-md ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
                        align === "right" ? "right-0" : "left-0"
                    )}
                >
                    <div className="py-1">{children}</div>
                </div>
            )}
        </div>
    )
}

export function DropdownItem({
    children,
    onClick,
    className,
}: {
    children: React.ReactNode
    onClick?: () => void
    className?: string
}) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "block w-full px-4 py-2 text-left text-sm text-popover-foreground hover:bg-accent hover:text-accent-foreground",
                className
            )}
        >
            {children}
        </button>
    )
}

export function DropdownHeader({ children }: { children: React.ReactNode }) {
    return <div className="px-4 py-2 text-xs font-semibold text-muted-foreground">{children}</div>
}

export function DropdownSeparator() {
    return <div className="my-1 h-px bg-muted" />
}
