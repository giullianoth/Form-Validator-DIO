import { Controller } from "react-hook-form"
import { ErrorMessage, InputElement, LabelContainer } from "./style"
import type { InputProps } from "./types"

const Input = ({ errorMessage, name, control, ...rest }: InputProps) => {
    return (
        <LabelContainer>
            <Controller
                control={control}
                name={name}
                render={({ field }) => <InputElement {...field} {...rest} />} />

            {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </LabelContainer>
    )
}

export default Input