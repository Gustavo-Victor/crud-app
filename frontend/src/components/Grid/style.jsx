import styled from "styled-components";

export const GridContainer = styled.div`
  width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;

  @media screen and (max-width: 700px) {
    padding: 0 1rem;
  }
`;

export const Table = styled.table`
  width: 100%;
  background-color: #fff;
  padding: 20px;
  box-shadow: 0 0 5px #ccc;
  border-radius: 5px;
  max-width: 800px;
  margin: 20px auto;

  th,
  td {
    white-space: nowrap;
  }
`;

export const THead = styled.thead``;
export const TBody = styled.tbody``;
export const Tr = styled.tr``;
export const Th = styled.th`
  font-size: 16px;
  color: #444;
  text-align: start;
  border-bottom: inset;
  padding-bottom: 5px;

  @media (max-width: 700px) {
    ${(props) => props.onlyWeb && `display: none;`}
    font-size: 15px;
  }

  @media only screen and (max-width: 450px) {
    font-size: 13px;
  }

  @media only screen and (max-width: 415px) {
    &.email {
      display: none;
    }
  }
`;
export const Td = styled.td`
  padding-top: 15px;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  width: ${(props) => (props.width ? props.width : "auto")};
  text-align: ${(props) => (props.alignCenter ? "center" : "start")};

  &.icon {
    cursor: pointer; 
    transition: all 0.2s; 

    &.delete {
      color: #df6f6f;

      &:hover, &:active {
        color: #b34242;
      }
    }

    &.edit {
      color: #86c086;

      &:hover, &:active {
        color: #3b8a3b;
      }
    }

  }

  @media only screen and (max-width: 700px) {
    ${(props) => props.onlyWeb && "display: none;"}
    font-size: 14px;
  }

  @media only screen and (max-width: 450px) {
    font-size: 12px;
  }

  @media only screen and (max-width: 415px) {
    &.email {
      display: none;
    }
  }
`;
