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
  Input,
  InputGroup,
  Pagination,
  PaginationItem,
  PaginationLink,
} from 'reactstrap';

const ITEMS_PER_PAGE = 9;
const CATEGORIES = ['All', 'Technology', 'Science', 'Environment', 'Business', 'Health', 'Culture'];

const NewsFeed = ({ articles }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // 1. Filter by category AND search query
  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory;

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      article.title.toLowerCase().includes(query) ||
      article.summary.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  // 2. Calculate pagination on the filtered list
  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentArticles = filteredArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Container className="py-4">
      {/* Filter & Search Bar */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4 pb-3 border-bottom">
        {/* Category Pills */}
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

        {/* Live Search Input */}
        <div style={{ minWidth: '260px' }}>
          <InputGroup size="sm">
            <Input
              type="text"
              placeholder="Search headlines, authors..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            {searchQuery && (
              <Button
                color="outline-secondary"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
              >
                Clear
              </Button>
            )}
          </InputGroup>
        </div>
      </div>

      {/* Results Summary */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="text-muted small">
          Showing {filteredArticles.length === 0 ? 0 : startIndex + 1}–
          {Math.min(startIndex + ITEMS_PER_PAGE, filteredArticles.length)} of{' '}
          {filteredArticles.length} {selectedCategory === 'All' ? 'articles' : `${selectedCategory} articles`}
          {searchQuery && ` matching "${searchQuery}"`}
        </span>
      </div>

      {/* Empty Search State */}
      {currentArticles.length === 0 ? (
        <div className="text-center py-5 bg-light rounded my-4">
          <h5>No matching articles found</h5>
          <p className="text-muted small">
            Try clearing your search term or switching back to All categories.
          </p>
          <Button
            color="dark"
            size="sm"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
              setCurrentPage(1);
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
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
      )}

      {/* Pagination Controls */}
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
