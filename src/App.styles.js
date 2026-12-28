import styled from "styled-components";

export const Container = styled.div`
  min-height: 100vh;
  padding: 64px 16px;
  display: flex;
  justify-content: center;
  align-items: flex-start;

  @media (max-width: 600px) {
    padding: 32px 16px;
  }
`;

export const Card = styled.main`
  width: 100%;
  max-width: 580px;
  padding: 36px 32px;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 18px;
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.45);
  display: flex;
  flex-direction: column;
  gap: 22px;

  @media (max-width: 600px) {
    padding: 28px 20px;
  }
`;

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Title = styled.h1`
  font-size: 1.85rem;
  font-weight: 700;
  letter-spacing: -0.5px;
  margin: 0;
  color: ${({ theme }) => theme.colors.text};

  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const Subtitle = styled.p`
  font-size: 0.9rem;
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
`;
