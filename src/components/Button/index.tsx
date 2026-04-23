import { ButtonElement } from "./style"
import type { ButtonProps } from "./types"

const Button = ({ title, onClick, isValid }: ButtonProps) => {
    return (
        <ButtonElement onClick={onClick} disabled={!isValid}>
            {title}
        </ButtonElement>
    )
}

export default Button