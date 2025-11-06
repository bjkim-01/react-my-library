import { Container } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();

  const goToLoginPage = () => {
    navigate("/login");
  };

  const goToMainPage = () => {
    navigate("/");
  };

  const goToMyBookPage = () => {
    navigate("/my-book");
  };

  return (
    <div className="navbar-box">
      <Container>
        <div className="navbar">
          <div className="logo-area">
            <h2>코딩알려주는 누나 도서관</h2>
          </div>
          <div className="menu-area">
            <div onClick={goToMainPage}>메인</div>
            <div onClick={goToMyBookPage}>나의 책</div>
            <div onClick={goToLoginPage}>로그인</div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
