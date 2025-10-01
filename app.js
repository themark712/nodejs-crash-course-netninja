const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const codeRoutes = require('./routes/codeRoutes');

// express app
const app = express();

// connect to mongodb, then listen for request
const dbURI = "mongodb+srv://markustn73:VuFs3CVdVmySHyxV@nodejs-blog.qokzk.mongodb.net/code?retryWrites=true&w=majority"
//mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true});     DEPRICATED OPTIONS
mongoose.connect(dbURI)
  .then((result) => app.listen(3000))
  .catch((err) => console.log(err));

// register view engine
app.set('view engine', 'ejs');

// middleware & static files
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get('/', (req, res) => {
  // for redirect:
  // res.redirect('/code');
  res.render('index', { title: "Home Page" });
});

app.get('/about', (req, res) => {
  res.render('about', { title: "About Page" });
});

// code routes
app.use('/code', codeRoutes);

// 404 page
app.use((req, res) => {                   // OR:  app.get('*', (req, res) => {
  res.status(404).render('404', { title: "Page Not Found" });
});


/*
// mongoose and mongo sandbox routes
app.get('/add-code', (req, res) => {
  const code = new Code({
    title: "Image Icon Links", type: "list", tags: "Images", code: ["https://icons8.com/", "https://icon-icons.com/", "https://www.iconfinder.com/icons"]
  });

  code.save()
    .then((result) => {
      res.send(result)
    })
    .catch((err) => {
      console.log(err);
    });
});

app.get('/all-code', (req, res) => {
  Code.find()
    .then((result) => {
      res.send(result);
    })
    .catch((err) => {
      console.log(err);
    })
});

app.get('/single-code', (req, res) => {
  Code.findById('67190182869408dce1d69e6b')
    .then((result) => {
      res.send(result)
    })
    .catch((err) => {
      console.log(err);
    });
});


*/