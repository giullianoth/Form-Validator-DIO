import type { MouseEventHandler } from "react"

export interface ButtonProps {
    title: string
    onClick?: MouseEventHandler<HTMLButtonElement>
    isValid?: boolean
}