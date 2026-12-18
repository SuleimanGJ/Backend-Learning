const express = require('express');
const session = require('express-session');

const app = express();
// app.use(express.urlencoded({ extended: false }));

// if (process.env.NODE_ENV === 'production') {
//   app.set('trust proxy', 1); // trust first reverse proxy (e.g. Nginx, Render)
// }

app.use(
  session({
    name: 'sid',
    secret: process.env.SESSION_SECRET || 'change-me-in-env',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  })
);

app.post('/login', (req, res, next) => {
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.user = { username: req.body.user };
    req.session.save((saveErr) => {
      if (saveErr) return next(saveErr);
      res.redirect('/profile');
    });
  });
});

app.get('/profile', (req, res) => {
  if (!req.session.user) return res.status(401).send('Not logged in');
  res.send(`Signed in as ${req.session.user.username}`);
});

app.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('sid');
    res.send('Logged out');
  });
});

app.listen(3009, "0.0.0.0", () => {
    console.log("Server is running on port 3009");
});