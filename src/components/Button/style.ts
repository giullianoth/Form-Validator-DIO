import styled from "styled-components"

export const ButtonElement = styled.button`
    width: 100%;
    height: 42px;
    border: none;
    background-color: #81259d;
    color: #fff;
    border-radius: 42px;
    transition-duration: 0.3s;
    cursor: pointer;

    &:not(:disabled):hover {
        background-color: #6b1f7a;
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`