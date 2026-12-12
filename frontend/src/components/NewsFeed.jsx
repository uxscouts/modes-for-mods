import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  CardImg,
  CardBody,
  CardTitle,
  CardSubtitle,
  CardText,
  Badge,
  Button,
  Pagination,
  PaginationItem,
  PaginationLink,
} from 'reactstrap';
import { articles } from '../data/articles';

const ITEMS_PER_PAGE = 9;

const NewsFeed = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentArticles = articles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Container className="py-5">
      {/*
      <header className="mb-5 border-bottom pb-3 d-flex justify-content-between align-items-end flex-wrap">
        <div>
          <h1 className="display-4 fw-bold">Modes for Mods</h1>
          <p className="lead text-muted mb-0">All News and No Lifestyles</p>
        </div>
        <span className="text-muted small">
          Showing {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, articles.length)} of {articles.length} articles
        </span>
      </header>
*/}
      <Row>
        {currentArticles.map((article) => (
          <Col md="4" className="mb-4" key={article.id}>
            <Card className="h-100 shadow-sm border-0">
              <CardImg
                top
                width="100%"
                src={article.image}
                alt={article.title}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <CardBody className="d-flex flex-column">
                <div className="mb-2">
                  <Badge color="primary" pill>
                    {article.category}
                  </Badge>
                </div>
                <CardTitle tag="h5" className="fw-bold">
                  <Link
                    to={`/article/${article.id}`}
                    className="text-decoration-none text-dark"
                  >
                    {article.title}
                  </Link>
                </CardTitle>
                <CardSubtitle className="mb-2 text-muted small">
                  By {article.author} • {article.date}
                </CardSubtitle>
                <CardText className="flex-grow-1 text-secondary">
                  {article.summary}
                </CardText>
                <Button
                  tag={Link}
                  to={`/article/${article.id}`}
                  color="outline-dark"
                  size="sm"
                  className="mt-3 align-self-start"
                >
                  Read Full Article &rarr;
                </Button>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Pagination Controls */}
      <div className="d-flex justify-content-center mt-4">
        <Pagination aria-label="News feed pagination">
          <PaginationItem disabled={currentPage === 1}>
            <PaginationLink first onClick={() => handlePageChange(1)} />
          </PaginationItem>
          <PaginationItem disabled={currentPage === 1}>
            <PaginationLink previous onClick={() => handlePageChange(currentPage - 1)} />
          </PaginationItem>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <PaginationItem active={page === currentPage} key={page}>
              <PaginationLink onClick={() => handlePageChange(page)}>
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}

          <PaginationItem disabled={currentPage === totalPages}>
            <PaginationLink next onClick={() => handlePageChange(currentPage + 1)} />
          </PaginationItem>
          <PaginationItem disabled={currentPage === totalPages}>
            <PaginationLink last onClick={() => handlePageChange(totalPages)} />
          </PaginationItem>
        </Pagination>
      </div>
    </Container>
  );
};

export default NewsFeed;
