import React from 'react';
import styled from 'styled-components';

const NavContainer = styled.div`
  position: fixed;
  top: 0;
  width: 100%;
  height: 60px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.7) 10%, transparent);
  z-index: 1;
  transition-timing-function: ease-in;
  transition: all 0.5s;

  &:hover {
    background-color: #000;
  }
`;

const NavLogo = styled.img`
  position: fixed;
  left: 20px;
  width: 80px;
  object-fit: contain;
  cursor: pointer;
`;

const NavAvatar = styled.img`
  position: fixed;
  right: 20px;
  width: 30px;
  height: 30px;
  object-fit: contain;
  cursor: pointer;
`;

const Navbar = () => {
  return (
    <NavContainer>
      <NavLogo src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1920px-Netflix_2015_logo.svg.png" alt="Netflix Logo" />
      <NavAvatar src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="Avatar" />
    </NavContainer>
  );
};

export default Navbar;