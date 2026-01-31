import React from "react";
import { cn } from "@/lib/utils";

export function GridBackground({
    children,
    className,
}: {
    children?: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "h-full w-full bg-black bg-grid-white/[0.05] relative",
                className
            )}
        >
            {/* Radial gradient for the container to give a faded look */}
            <div className="absolute pointer-events-none inset-0 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
            {children}
        </div>
    );
}

export function DotBackground({
    children,
    className,
}: {
    children?: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "h-full w-full bg-black bg-dot-white/[0.2] relative",
                className
            )}
        >
            <div className="absolute pointer-events-none inset-0 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
            {children}
        </div>
    );
}
