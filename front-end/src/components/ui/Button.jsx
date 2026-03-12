import React from "react"
import { cn } from "../../lib/utils"

const buttonVariants = ({ variant = "default", size = "default", className } = {}) => {
    const baseStyles = "inline-flex items-center justify-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-50"

    const variants = {
        default: "bg-brand text-white hover:bg-brand/90",
        outline: "border border-slate-200 bg-white hover:bg-slate-100 text-slate-900",
        secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
        ghost: "hover:bg-slate-100 text-slate-600",
        link: "text-brand underline-offset-4 hover:underline",
    }

    const sizes = {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3",
        lg: "h-12 rounded-2xl px-8",
        icon: "h-10 w-10",
    }

    return cn(baseStyles, variants[variant], sizes[size], className)
}

const Button = React.forwardRef(({ className, variant, size, ...props }, ref) => {
    return (
        <button
            className={buttonVariants({ variant, size, className })}
            ref={ref}
            {...props}
        />
    )
})
Button.displayName = "Button"

export { Button, buttonVariants }
