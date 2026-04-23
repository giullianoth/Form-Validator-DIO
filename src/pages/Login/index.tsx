import { useForm } from "react-hook-form";
import Button from "../../components/Button"
import Input from "../../components/Input"
import { Container } from "../../styles/container"
import { LoginContainer, LoginTitle } from "./style"
import * as yup from "yup";
import { initialLoginFormValues, type LoginFormFields } from "./types";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = yup.object({
  email: yup.string().email("E-mail inválido").required("Campo obrigatório"),
  password: yup.string().min(6, "No mínimo 6 caracteres").required("Campo obrigatório")
}).required()

function App() {
  const { control, formState: { errors, isValid } } = useForm<LoginFormFields>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues: initialLoginFormValues,
    reValidateMode: "onChange"
  })

  return (
    <Container>
      <LoginContainer>
        <LoginTitle>Login</LoginTitle>

        <Input
          control={control}
          type="email"
          name="email"
          placeholder="E-mail"
          errorMessage={errors.email?.message} />

        <Input
          control={control}
          type="password"
          name="password"
          placeholder="Senha"
          errorMessage={errors.password?.message} />

        <Button title="Entrar" isValid={isValid} />
      </LoginContainer>
    </Container>
  )
}

export default App
