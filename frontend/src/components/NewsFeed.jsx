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
const CATEGORIES = ['All', 'Technology', 'Science', 'Environment', 'Business', 'Health', 'Culture'];

const NewsFeed = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  // 1. Filter articles based on active category
  const filteredArticles =
    selectedCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  // 2. Calculate pagination on the filtered list
  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentArticles = filteredArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1); // Always reset to page 1 when switching categories
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Container className="py-4">
      {/* Category Filter Bar & Article Count */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4 pb-3 border-bottom">
        <div className="d-flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              size="sm"
              color={selectedCategory === category ? 'dark' : 'outline-secondary'}
              className="rounded-pill px-3"
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <span className="text-muted small">
          Showing {filteredArticles.length === 0 ? 0 : startIndex + 1}–
          {Math.min(startIndex + ITEMS_PER_PAGE, filteredArticles.length)} of{' '}
          {filteredArticles.length} {selectedCategory === 'All' ? 'articles' : `${selectedCategory} articles`}
        </span>
      </div>

      {/* Filtered Article Grid */}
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
                  <Badge
                    color="primary"
                    pill
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleCategoryChange(article.category)}
                  >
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

      {/* Pagination Controls (Only shown if more than 1 page) */}
      {totalPages > 1 && (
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
      )}
    </Container>
  );
};

export default NewsFeed;
