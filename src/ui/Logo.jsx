import styled from "styled-components";

import { Link } from "react-router-dom";

const Img = styled.img`
  padding: 0.3rem;
  height: 3rem;
`
export default function () {
  return (
    <Link>
      <Img src="/hero/Logo.svg" alt="Zentra logo" className="logo" />
    </Link>
  );
}
