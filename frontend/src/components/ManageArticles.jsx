import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Container,
  Table,
  Button,
  Badge,
  Input,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  FormGroup,
  Label,
  Row,
  Col,
  Alert,
  Pagination,
  PaginationItem,
  PaginationLink,
} from 'reactstrap';

const ROWS_PER_PAGE = 15;

const ManageArticles = ({ articles, onUpdateArticle, onDeleteArticle }) => {
  const [filterText, setFilterText] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Edit Modal state
  const [editingArticle, setEditingArticle] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editAuthor, setEditAuthor] = useState('');
  const [editCoverUrl, setEditCoverUrl] = useState('');
  const [editSummary, setEditSummary] = useState('');
  const [editContent, setEditContent] = useState('');

  // 1. Filter articles by search text
  const filteredList = articles.filter((art) => {
    const q = filterText.toLowerCase().trim();
    return (
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.author.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q)
    );
  });

  // 2. Paginate filtered list
  const totalPages = Math.ceil(filteredList.length / ROWS_PER_PAGE);
  const startIndex = (currentPage - 1) * ROWS_PER_PAGE;
  const paginatedList = filteredList.slice(startIndex, startIndex + ROWS_PER_PAGE);

  const handleFilterChange = (e) => {
    setFilterText(e.target.value);
    setCurrentPage(1);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Populate modal fields when clicking "Edit"
  const openEditModal = (article) => {
    setEditingArticle(article);
    setEditTitle(article.title);
    setEditCategory(article.category);
    setEditAuthor(article.author);
    setEditCoverUrl(article.image || '');
    setEditSummary(article.summary);
    setEditContent(article.content);
  };

  const closeEditModal = () => {
    setEditingArticle(null);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    const updated = {
      ...editingArticle,
      title: editTitle,
      category: editCategory,
      author: editAuthor,
      image: editCoverUrl || 'https://picsum.photos',
      summary: editSummary,
      content: editContent,
    };

    onUpdateArticle(updated);
    setFeedbackMsg(`Updated "${updated.title}"`);
    closeEditModal();
  };

  const handleDeleteClick = (article) => {
    if (window.confirm(`Delete "${article.title}"? This cannot be undone.`)) {
      onDeleteArticle(article.id);
      setFeedbackMsg(`Deleted "${article.title}"`);
      if (paginatedList.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    }
  };

  return (
    <Container className="py-5">
      {/* Header Row */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4 pb-3 border-bottom">
        <div>
          <h2 className="fw-bold mb-0">Manage Articles</h2>
          <p className="text-muted small mb-0">
            Showing {filteredList.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + ROWS_PER_PAGE, filteredList.length)} of {filteredList.length} stories
          </p>
        </div>
        <div className="d-flex gap-2 align-items-center">
          <Input
            type="text"
            bsSize="sm"
            placeholder="Filter by title, author..."
            value={filterText}
            onChange={handleFilterChange}
            style={{ width: '220px' }}
          />
          <Button tag={Link} to="/write" color="primary" size="sm">
            + Write Article
          </Button>
        </div>
      </div>

      {feedbackMsg && (
        <Alert
          color="info"
          toggle={() => setFeedbackMsg('')}
          className="py-2 small"
        >
          {feedbackMsg}
        </Alert>
      )}

      {/* Articles Table */}
      <div className="table-responsive bg-white shadow-sm rounded">
        <Table hover className="align-middle mb-0">
          <thead className="table-light small text-uppercase text-muted">
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Author</th>
              <th>Date</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedList.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4 text-muted">
                  No articles match your filter.
                </td>
              </tr>
            ) : (
              paginatedList.map((article) => (
                <tr key={article.id}>
                  <td className="fw-semibold" style={{ maxWidth: '340px' }}>
                    <Link
                      to={`/article/${article.id}`}
                      className="text-decoration-none text-dark"
                    >
                      {article.title}
                    </Link>
                  </td>
                  <td>
                    <Badge color="secondary" pill>
                      {article.category}
                    </Badge>
                  </td>
                  <td className="small text-muted">{article.author}</td>
                  <td className="small text-muted">{article.date}</td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-2">
                      <Button
                        color="outline-primary"
                        size="sm"
                        onClick={() => openEditModal(article)}
                      >
                        Edit
                      </Button>
                      <Button
                        color="outline-danger"
                        size="sm"
                        onClick={() => handleDeleteClick(article)}
                      >
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>
      {/* Table Pagination */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center mt-4">
          <Pagination aria-label="Manage articles pagination">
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

      {/* Edit Article Modal */}
      <Modal isOpen={Boolean(editingArticle)} toggle={closeEditModal} size="lg" centered>
        <ModalHeader toggle={closeEditModal}>Edit Article</ModalHeader>
        <ModalBody>
          <Form onSubmit={handleSaveEdit}>
            <FormGroup>
              <Label className="fw-semibold small">Headline</Label>
              <Input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                required
              />
            </FormGroup>

            <Row>
              <Col md="6">
                <FormGroup>
                  <Label className="fw-semibold small">Category</Label>
                  <Input
                    type="select"
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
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
              <Col md="6">
                <FormGroup>
                  <Label className="fw-semibold small">Writer Byline</Label>
                  <Input
                    type="text"
                    value={editAuthor}
                    onChange={(e) => setEditAuthor(e.target.value)}
                    required
                  />
                </FormGroup>
              </Col>
            </Row>

            <FormGroup>
              <Label className="fw-semibold small">Cover Image URL</Label>
              <Input
                type="url"
                value={editCoverUrl}
                onChange={(e) => setEditCoverUrl(e.target.value)}
              />
            </FormGroup>

            <FormGroup>
              <Label className="fw-semibold small">Short Summary</Label>
              <Input
                type="textarea"
                rows="2"
                value={editSummary}
                onChange={(e) => setEditSummary(e.target.value)}
                required
              />
            </FormGroup>

            <FormGroup>
              <Label className="fw-semibold small">Full Article Body</Label>
              <Input
                type="textarea"
                rows="6"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                required
              />
            </FormGroup>

            <div className="d-flex justify-content-end gap-2 pt-2">
              <Button type="button" color="light" onClick={closeEditModal}>
                Cancel
              </Button>
              <Button type="submit" color="primary">
                Save Changes
              </Button>
            </div>
          </Form>
        </ModalBody>
      </Modal>
    </Container>
  );
};

export default ManageArticles;
