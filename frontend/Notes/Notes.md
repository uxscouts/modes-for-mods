For a multi-writer newsroom setup, I would use a protected /admin route in your React app backed by a token-based API (Node/Express or PHP) and a relational database (PostgreSQL or MySQL).

1. Multi-Writer CMS Architecture

In a production setup with multiple writers, your system separates responsibilities into four clear layers:
• Authentication & Roles (JWT or Session Tokens): When a writer logs in through your TopBar modal, your PHP or Node backend verifies their credentials and sends back a token plus a role (writer vs. editor). React stores this token and attaches it to every article submission so the backend knows who wrote the piece.
• Protected Frontend Route (/write or /admin): You keep the public news feed completely separate from the publishing dashboard. Only logged-in users with a valid token can access the article creation route.
• Database Schema (Relational Tables):
	• users table: id, name, email, password_hash, role
	• articles table: id, author_id (foreign key linked to users), title, category, summary, content, image_url, status (draft vs. published), created_at
• Image Storage (Object Storage vs. Database): Never save raw image files directly inside your SQL database. Writers upload an image to an endpoint that saves the file to cloud storage (like AWS S3 or Cloudinary) or a server /uploads folder, returning a clean URL string (https://...) that gets saved in your articles table.

2. Reactstrap Article Creation Form (src/components/CreateArticle.js)

Here is a complete Reactstrap form with individual useState hooks for every field, (e) => setField(e.target.value) handlers, a live preview card, and a simulated publish payload matching your exact article schema.


2. Reactstrap Article Creation Form (src/components/CreateArticle.js)

Here is a complete Reactstrap form with individual useState hooks for every field, (e) => setField(e.target.value) handlers, a live preview card, and a simulated publish payload matching your exact article schema.