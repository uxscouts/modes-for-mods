import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Badge, Button } from 'reactstrap';
// import { articles } from '../data/articles';

// Remove: import { articles } from '../data/articles';

const ArticleDetail = ({ articles }) => {
  const { id } = useParams();
  const article = articles.find((item) => item.id === id);

  if (!article) {
    return (
      <Container className="py-5 text-center">
        <h2>Article Not Found</h2>
        <Button tag={Link} to="/" color="primary" className="mt-3">
          Return to News Feed
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg="8">
          <Button
            tag={Link}
            to="/"
            color="link"
            className="text-decoration-none ps-0 mb-3 text-secondary"
          >
            &larr; Back to All News
          </Button>

          <div className="mb-3">
            <Badge color="primary" className="me-2">
              {article.category}
            </Badge>
            <span className="text-muted small">{article.date}</span>
          </div>

          <h1 className="display-5 fw-bold mb-3">{article.title}</h1>
          <p className="lead text-muted mb-4">{article.summary}</p>

          <div className="d-flex align-items-center mb-4 pb-3 border-bottom">
            <div className="fw-semibold">By {article.author}</div>
          </div>

          <img
            src={article.image}
            alt={article.title}
            className="img-fluid rounded mb-4 w-100"
            style={{ maxHeight: '450px', objectFit: 'cover' }}
          />

          <div className="fs-5 lh-lg text-dark" style={{ whiteSpace: 'pre-line' }}>
            {article.content}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ArticleDetail;
