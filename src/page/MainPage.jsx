import { Container, Grid } from "@mui/material";
import React from "react";
import { Button, Form, InputGroup } from "react-bootstrap";
import ContentCard from "../component/ContentCard";
import useBookListStore from "../store/useBookListStore";

const MainPage = () => {
  const { bookList } = useBookListStore();

  return (
    <div>
      <div className="search-bar-area">
        <Container>
          <Grid container spacing={2}>
            <Grid size={6}>
              <div>
                <h1>코딩알려주는 누나 도서관</h1>
              </div>
              {/* <div><h3>~~님 환영합니다!</h3></div> */}
            </Grid>
            <Grid size={6}>
              <div className="search-bar">
                <InputGroup className="mb-3">
                  <Form.Control
                    placeholder="책 제목이나 작가명을 입력하세요."
                    aria-label="Recipient's username"
                    aria-describedby="basic-addon2"
                  />
                  <Button variant="outline-secondary" id="button-addon2">
                    검색
                  </Button>
                </InputGroup>
              </div>
            </Grid>
          </Grid>
        </Container>
      </div>

      <div className="main-content-area">
        <Container>
          <h3>인기도서</h3>
          <Grid container spacing={6}>
            {bookList.map((book) => (
              <Grid size={2}>
                <ContentCard book={book} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </div>
    </div>
  );
};

export default MainPage;
