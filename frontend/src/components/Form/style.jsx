import styled from "styled-components";

export const FormContainer = styled.form`
  display: flex;
  align-items: flex-end;
  gap: 10px;
  flex-wrap: wrap;
  background-color: #fff;
  padding: 20px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 5px;
`;

export const InputArea = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-weight: 500;
  font-size: 1rem;
  color: #333;

  @media only screen and (max-width: 700px) {
    font-size: 0.9rem;
  }
`;

export const Input = styled.input`
  width: minmax(100px, 100%);
  padding: 0 10px;
  border: 1px solid #bbb;
  border-radius: 5px;
  height: 40px;
  font-size: 0.9rem;

  &[type="date"] {
     
  }

  @media only screen and (max-width: 700px) {
    font-size: 0.88rem;
  }
`;

export const Button = styled.button`
  padding: 10px;
  display: inline-block;
  width: minmax(80px, 100%);
  border-radius: 5px;
  background-color: #2c73d2;
  color: #fff;
  height: 40px;
  transition: background 0.2s ease-in;
  font-size: 1rem;

  &:hover {
    background-color: #1553a3;
  }
`;
