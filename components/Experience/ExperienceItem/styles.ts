import styled from "styled-components";

export const Item = styled.div`
  position: relative;
`;

export const Dot = styled.span`
  position: absolute;
  top: 1.75rem;
  left: calc(-2rem + 1px);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primaryColor};
  box-shadow: 0 0 0 4px rgba(4, 232, 185, 0.15);
`;

export const Card = styled.div`
  padding: 1.75rem 2rem;
  border-radius: 8px;
  background-image: linear-gradient(180deg, #202646 0%, #111233 100%);
  -webkit-box-shadow:
    0px 10px 13px -7px #000000,
    0px 0px 6px 0px rgba(0, 0, 0, 0);
  box-shadow:
    0px 10px 13px -7px #000000,
    0px 0px 6px 0px rgba(0, 0, 0, 0);
  transition: all 0.3s ease-in-out;

  &:hover {
    -webkit-box-shadow:
      0px 15px 13px -7px #000000,
      0px 0px 6px 0px rgba(0, 0, 0, 0);
    box-shadow:
      0px 15px 13px -7px #000000,
      0px 0px 6px 0px rgba(0, 0, 0, 0);
    -webkit-transform: translateY(-2%) scale(1.01);
    transform: translateY(-2%) scale(1.01);
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem 1.5rem;
  flex-wrap: wrap;
`;

export const Role = styled.h4`
  color: ${({ theme }) => theme.secondaryColor};
  font-size: 1.2rem;
  font-weight: 700;
`;

export const Type = styled.span`
  color: ${({ theme }) => theme.textColor};
  font-size: 0.95rem;
  font-weight: 400;
`;

export const Period = styled.span`
  color: ${({ theme }) => theme.secondaryColor};
  font-size: 0.9rem;
  font-weight: 700;
  white-space: nowrap;
`;

export const SubHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.25rem 1.5rem;
  flex-wrap: wrap;
  margin-top: 0.15rem;
`;

export const Company = styled.span`
  color: ${({ theme }) => theme.primaryColor};
  font-size: 1.07rem;
  font-style: italic;
  font-weight: 600;
`;

export const Location = styled.span`
  color: ${({ theme }) => theme.textColor};
  font-size: 0.9rem;
  font-style: italic;
  white-space: nowrap;
`;

export const Project = styled.div`
  margin-top: 1.25rem;

  &:first-of-type {
    margin-top: 1.1rem;
  }
`;

export const ProjectSummary = styled.p`
  color: ${({ theme }) => theme.textColor};
  font-size: 1.02rem;
  font-style: italic;
  line-height: 1.5;
`;

export const ProjectName = styled.span`
  color: ${({ theme }) => theme.secondaryColor};
  font-weight: 700;
  font-style: normal;
`;

export const Highlights = styled.ul`
  margin: 0.55rem 0 0;
  padding-left: 1.25rem;
  list-style: disc;

  li {
    color: ${({ theme }) => theme.textColor};
    font-size: 1.02rem;
    line-height: 1.55;
    margin-bottom: 0.4rem;

    &::marker {
      color: ${({ theme }) => theme.primaryColor};
    }

    &:last-child {
      margin-bottom: 0;
    }
  }
`;

export const Tech = styled.p`
  margin-top: 0.65rem;
  color: ${({ theme }) => theme.textColor};
  font-size: 0.9rem;
  line-height: 1.5;
  opacity: 0.85;
`;

export const TechLabel = styled.span`
  color: ${({ theme }) => theme.primaryColor};
  font-weight: 600;
`;
