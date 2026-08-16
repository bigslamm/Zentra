import { NavLink } from "react-router-dom";
import Logo from "./Logo";

import { CiSearch } from "react-icons/ci";
import { BsCartCheck } from "react-icons/bs";
import styled from "styled-components";

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* background-color: #c2136d5a; */
  /* height: 4.6rem; */
  padding: 0rem 2rem;
  position: relative;
`;

const NavList = styled.ul`
  list-style: none;
  display: flex;
  align-items: center;
  gap: 5rem;
  text-decoration: none;
`;

const NavItem = styled.li`
  font-weight: 700;
  font-size: 1.4;
  color: #000000;
`;

const NavLinkStyled = styled(NavLink)`
  text-decoration: none;
  color: #000000;
`;

const HeaderIcon = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;
function PageNav() {
  return (
    <Header>
      <Logo />

      <NavList>
        <NavItem>
          <NavLinkStyled to="/home">Home</NavLinkStyled>
        </NavItem>
        <NavItem>
          <NavLinkStyled to="/product">New Arrivals</NavLinkStyled>
        </NavItem>
        <NavItem>
          <NavLinkStyled to="/product">Shop</NavLinkStyled>
        </NavItem>
        <NavItem>
          <NavLinkStyled to="/help">Help</NavLinkStyled>
        </NavItem>
        <NavItem>
          <NavLinkStyled>Account</NavLinkStyled>
        </NavItem>
      </NavList>

      <HeaderIcon>
        <CiSearch size={30} />
        <BsCartCheck size={30} />
      </HeaderIcon>
    </Header>
  );
}

export default PageNav;
