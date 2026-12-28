import styled from "styled-components";

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ListItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.surfaceLight};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-left: 4px solid
    ${({ theme, $concluida }) =>
        $concluida ? theme.colors.bronze : theme.colors.accent};
  transition: transform 0.2s ease, opacity 0.2s ease, border-color 0.2s ease;
  opacity: ${({ $concluida }) => ($concluida ? 0.65 : 1)};

  &:hover {
    transform: translateX(2px);
  }
`;

export const TaskText = styled.span`
  flex: 1;
  text-align: left;
  font-size: 0.95rem;
  line-height: 1.4;
  word-break: break-word;
  text-decoration: ${({ $concluida }) => ($concluida ? "line-through" : "none")};
  color: ${({ theme, $concluida }) =>
        $concluida ? theme.colors.textMuted : theme.colors.text};
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
  flex-shrink: 0;
`;

export const CompleteButton = styled.button`
  padding: 7px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 7px;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.bronze};
  border: 1px solid ${({ theme }) => theme.colors.bronze};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.bronze};
    color: ${({ theme }) => theme.colors.bg};
  }
`;

export const RemoveButton = styled.button`
  padding: 7px 12px;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: 7px;
  border: 1px solid transparent;
  background-color: rgba(220, 38, 38, 0.18);
  color: #fca5a5;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.danger};
    color: #ffffff;
  }
`;

export const EmptyState = styled.p`
  text-align: center;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  padding: 24px 16px;
  margin: 0;
  border-radius: 10px;
  border: 1px dashed ${({ theme }) => theme.colors.border};
`;
