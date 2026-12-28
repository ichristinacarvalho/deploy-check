import styled from "styled-components";

export const Form = styled.form`
  display: flex;
  gap: 10px;
`;

export const Input = styled.input`
  flex: 1;
  padding: 13px 16px;
  font-size: 0.95rem;
  outline: none;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
    opacity: 0.75;
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 0 0 3px rgba(250, 204, 21, 0.15);
  }
`;

export const Button = styled.button`
  padding: 13px 22px;
  font-size: 0.95rem;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.bg};
  cursor: pointer;
  transition: transform 0.15s ease, filter 0.2s ease;

  &:hover {
    filter: brightness(1.05);
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.98);
  }
`;
