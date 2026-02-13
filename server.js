const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const fs = require('fs');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from the "public" folder
app.use(express.static(path.join(__dirname, 'public')));

// Define routes for different pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'about.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});


app.get('/blog', (req, res) => {
  const postsPath = path.join(__dirname, 'data', 'post.json');
  const posts = JSON.parse(fs.readFileSync(postsPath, 'utf8'));
  res.render('blog', { posts });
});


// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

