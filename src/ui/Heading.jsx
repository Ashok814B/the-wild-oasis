import styled, { css } from "styled-components";

const test = css`
  //background-color: yellow;
`;
const Heading = styled.h1`
  font-size: 30px;
  font-weight: 600;
  ${(props) =>
    props.as === "h1" &&
    css`
      font-size: 3rem;
      font-weight: 600;
    `}

  ${(props) =>
    props.as === "h2" &&
    css`
      font-size: 2rem;
      font-weight: 600;
    `}

${(props) =>
    props.as === "h4" &&
    css`
      font-size: 3rem;
      font-weight: 600;
      text-align: center;
    `}
    ${test}
`;

export default Heading;
