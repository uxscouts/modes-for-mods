import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Badge,
  Button,
  Card,
  CardImg,
  CardBody,
  CardTitle,
  CardSubtitle,
} from 'reactstrap';

const ArticleDetail = ({ articles }) => {
  const { id } = useParams();
  const article = articles.find((item) => item.id === id);

  // Scroll smoothly to top whenever switching to a related article
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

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

  // Grab up to 3 other articles in the same category
  const relatedArticles = articles
    .filter((item) => item.category === article.category && item.id !== article.id)
    .slice(0, 3);

  return (
    <Container className="py-5">
      {/* Main Blow-Up Article */}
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

          <div className="fs-5 lh-lg text-dark mb-5" style={{ whiteSpace: 'pre-line' }}>
            {article.content}
          </div>
        </Col>
      </Row>

      {/* Related Articles Section */}
      {relatedArticles.length > 0 && (
        <Row className="justify-content-center mt-4 pt-5 border-top">
          <Col lg="10">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">More in {article.category}</h4>
              <Link to="/" className="small text-decoration-none">
                View All News &rarr;
              </Link>
            </div>

            <Row>
              {relatedArticles.map((related) => (
                <Col md="4" className="mb-4" key={related.id}>
                  <Card className="h-100 shadow-sm border-0">
                    <CardImg
                      top
                      width="100%"
                      src={related.image}
                      alt={related.title}
                      style={{ height: '160px', objectFit: 'cover' }}
                    />
                    <CardBody className="d-flex flex-column">
                      <CardTitle tag="h6" className="fw-bold">
                        <Link
                          to={`/article/${related.id}`}
                          className="text-decoration-none text-dark"
                        >
                          {related.title}
                        </Link>
                      </CardTitle>
                      <CardSubtitle className="text-muted small mt-auto pt-2">
                        By {related.author} • {related.date}
                      </CardSubtitle>
                    </CardBody>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default ArticleDetail;
