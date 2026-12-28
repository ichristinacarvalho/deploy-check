import styled from "styled-components";

export const FilterGroup = styled.div`
  display: flex;
  gap: 6px;
  padding: 5px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const FilterButton = styled.button`
  flex: 1;
  padding: 8px 12px;
  font-size: 0.85rem;
  font-weight: 600;
  border-radius: 8px;
  border: 1px solid transparent;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.surfaceLight};
  }

  &:disabled {
    background-color: ${({ theme }) => theme.colors.surfaceLight};
    color: ${({ theme }) => theme.colors.accent};
    border-color: ${({ theme }) => theme.colors.border};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    cursor: default;
  }
`;
