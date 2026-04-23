import styled from "styled-components"

export const LabelContainer = styled.label`
    display: block;
    width: 100%;
`

export const InputElement = styled.input`
    width: 100%;
    height: 42px;
    border: 1px solid #81259d;
    border-radius: 42px;
    outline: none;
    background-color: transparent;
    padding-inline: 21px;
`

export const ErrorMessage = styled.span`
    display: block;
    margin-top: 6px;
    margin-left: 10px;
    color: red;
    font-size: 0.875rem;
`