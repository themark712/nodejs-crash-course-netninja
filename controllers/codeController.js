const Code = require('../models/code');

const code_search = (req, res) => {
  const search = req.body.search;
  Code.find({"tags":search})
  .collation({locale: 'en', strength: 2})
    .then(result => {
      console.log(result);
      res.render('search', { code: result, title: 'Search Results' });
    })
    .catch(err => {
      console.log(err);
    })
}

const code_all = (req, res ) => {
  Code.find().sort({ createdAt: -1 })
    .then((result) => {
      res.render('code', { title: "All Code", code: result });
    })
    .catch((err) => {
      console.log(err);
    });
}

const code_details = (req, res) => {
  const id = req.params.id;
  Code.findById(id)
    .then(result => {
      res.render('details', { code: result, title: 'Code Details' });
    })
    .catch(err => {
      console.log(err);
    })
}

const code_create_get =  (req, res) => {
  res.render('create', { title: "Create Code" });
}

const code_create_post = (req, res) => {
  let tags = [];
  if (req.body.tag1 != '') {
    tags.push(req.body.tag1);
  }
  if (req.body.tag2 != '') {
    tags.push(req.body.tag2);
  }
  if (req.body.tag3 != '') {
    tags.push(req.body.tag3);
  }
  if (req.body.tag4 != '') {
    tags.push(req.body.tag4);
  }

  let codeArray = [];
  if (req.body.type == 'link') {
    codeArray.push(req.body.body);
  } else {
    codeArray = req.body.body.split(/\r?\n/);
  }

  const code = new Code({
    title: req.body.title,
    type: req.body.type,
    tags: tags,
    code: codeArray
  });

  code.save()
    .then((result) => {
      res.redirect('/code');
    })
    .catch((err) => {
      console.log(err);
    });
}

const code_delete = (req, res) => {
  const id = req.params.id;
  Code.findByIdAndDelete(id)
    .then(result => {
      res.json({ redirect: '/code' });
    })
    .catch(err => {
      console.log(err);
    });
}

module.exports = {
  code_all,
  code_details,
  code_create_get,
  code_create_post,
  code_delete,
  code_search
}