import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert,
  Card,
  CardBody,
  Badge,
} from 'reactstrap';

const CreateArticle = () => {
  // Individual useState hooks for each article field
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Technology');
  const [author, setAuthor] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('published');

  // UI feedback states
  const [submittedArticle, setSubmittedArticle] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Construct the payload matching your exact articles.js schema
    const newArticlePayload = {
      id: String(Date.now()), // In production, your database auto-generates this ID
      title,
      category,
      author,
      image: coverUrl || 'https://picsum.photos',
      summary,
      content,
      status,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };


    // Future API hook:
    // await fetch('/api/articles', { method: 'POST', body: JSON.stringify(newArticlePayload) });

    console.log('Ready to send to PHP/Node backend:', newArticlePayload);
    setSubmittedArticle(newArticlePayload);
  };

  const handleReset = () => {
    setTitle('');
    setCategory('Technology');
    setAuthor('');
    setImage('');
    setSummary('');
    setContent('');
    setStatus('published');
    setSubmittedArticle(null);
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg="8">
          <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
            <div>
              <h2 className="fw-bold mb-0">Newsroom CMS: New Article</h2>
              <p className="text-muted small mb-0">
                Draft and publish stories to The Daily Chronicle
              </p>
            </div>
            <Button tag={Link} to="/" color="outline-secondary" size="sm">
              &larr; Back to Feed
            </Button>
          </div>

          {submittedArticle && (
            <Alert color="success" className="mb-4">
              <h5 className="alert-heading fw-bold">
                Article {submittedArticle.status === 'published' ? 'Published' : 'Saved as Draft'}!
              </h5>
              <p className="mb-2 small">
                <strong>&ldquo;{submittedArticle.title}&rdquo;</strong> by {submittedArticle.author} is ready.
              </p>
              <Button color="success" size="sm" onClick={handleReset}>
                Write Another Article
              </Button>
            </Alert>
          )}

          <Card className="shadow-sm border-0">
            <CardBody className="p-4">
              <Form onSubmit={handleSubmit}>
                {/* Headline */}
                <FormGroup>
                  <Label for="articleTitle" className="fw-semibold">
                    Headline
                  </Label>
                  <Input
                    id="articleTitle"
                    type="text"
                    placeholder="e.g., Solid State Batteries Enter Mass Production"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </FormGroup>

                <Row>
                  {/* Category Dropdown */}
                  <Col md="6">
                    <FormGroup>
                      <Label for="articleCategory" className="fw-semibold">
                        Category
                      </Label>
                      <Input
                        id="articleCategory"
                        type="select"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        <option value="Technology">Technology</option>
                        <option value="Science">Science</option>
                        <option value="Environment">Environment</option>
                        <option value="Business">Business</option>
                        <option value="Health">Health</option>
                        <option value="Culture">Culture</option>
                      </Input>
                    </FormGroup>
                  </Col>

                  {/* Writer / Byline */}
                  <Col md="6">
                    <FormGroup>
                      <Label for="articleAuthor" className="fw-semibold">
                        Writer Byline
                      </Label>
                      <Input
                        id="articleAuthor"
                        type="text"
                        placeholder="e.g., Elena Rostova"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        required
                      />
                    </FormGroup>
                  </Col>
                </Row>

                {/* Cover Image URL */}
                <FormGroup>
                  <Label for="articleImage" className="fw-semibold">
                    Cover Image URL
                  </Label>
                  <Input
                    id="articleImage"
                    type="url"
                    placeholder="https://example.com (leave blank for default)"
                    value={coverUrl}
                    onChange={(e) => setCoverUrl(e.target.value)}
                  />
                </FormGroup>

                {/* Short Summary */}
                <FormGroup>
                  <Label for="articleSummary" className="fw-semibold">
                    Deck / Short Summary
                  </Label>
                  <Input
                    id="articleSummary"
                    type="textarea"
                    rows="2"
                    placeholder="A 1–2 sentence hook shown on the main news feed card..."
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    required
                  />
                </FormGroup>

                {/* Full Body Content */}
                <FormGroup>
                  <Label for="articleContent" className="fw-semibold">
                    Full Article Body
                  </Label>
                  <Input
                    id="articleContent"
                    type="textarea"
                    rows="8"
                    placeholder="Write your full story here. Use blank lines to separate paragraphs..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                  />
                </FormGroup>

                {/* Publish Status & Submit Actions */}
                <div className="d-flex justify-content-between align-items-center pt-3 border-top flex-wrap gap-3">
                  <FormGroup className="mb-0 d-flex align-items-center gap-2">
                    <Label for="articleStatus" className="fw-semibold mb-0 small">
                      Status:
                    </Label>
                    <Input
                      id="articleStatus"
                      type="select"
                      bsSize="sm"
                      style={{ width: 'auto' }}
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="published">Publish Immediately</option>
                      <option value="draft">Save as Draft</option>
                    </Input>
                  </FormGroup>

                  <div className="d-flex gap-2">
                    <Button type="button" color="light" onClick={handleReset}>
                      Clear Form
                    </Button>
                    <Button type="submit" color="primary" className="px-4">
                      {status === 'published' ? 'Publish Article' : 'Save Draft'}
                    </Button>
                  </div>
                </div>
              </Form>
            </CardBody>
          </Card>

          {/* Live Card Preview */}
          {title && (
            <div className="mt-4">
              <div className="small text-uppercase fw-bold text-muted mb-2">
                Live Feed Card Preview
              </div>
              <Card className="shadow-sm border-0">
                <CardBody>
                  <Badge color="primary" pill className="mb-2">
                    {category}
                  </Badge>
                  <h5 className="fw-bold mb-1">{title}</h5>
                  <div className="text-muted small mb-2">
                    By {author || 'Staff Writer'} • Preview
                  </div>
                  <p className="text-secondary mb-0 small">{summary}</p>
                </CardBody>
              </Card>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default CreateArticle;
