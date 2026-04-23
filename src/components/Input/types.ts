import type { InputHTMLAttributes } from "react"
import type { Control } from "react-hook-form"
import type { LoginFormFields } from "../../pages/Login/types"

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    errorMessage?: string
    name: "email" | "password"
    control: Control<LoginFormFields>
}