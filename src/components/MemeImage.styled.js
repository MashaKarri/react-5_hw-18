import styled from "styled-components";

export const ImageWrapper = styled.div`
  position: relative;
  margin-top: 20px;
`;

export const Img = styled.img`
  width: 400px;
`;

export const Text = styled.div`
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  font-weight: bold;
  text-shadow: 2px 2px 5px rgba(1, 1, 1, 1);
`;
