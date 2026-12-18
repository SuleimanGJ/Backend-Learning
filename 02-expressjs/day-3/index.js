import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();

// Middleware to parse cookies
app.use(cookieParser('secret123'));


app.get("/", (req, res) => {
    res.send("Welcome back");
});


app.get('/login', (req, res) => {
  res.cookie('userId', 'abc123', { httpOnly: true, signed: true });
  res.send('Logged in!');
});

app.get('/dashboard', (req, res) => {
  const userId = req.signedCookies.userId;
  if (!userId) {
    return res.status(401).send('Unauthorized');
  }
  res.send(`Welcome back, ${userId}`);
});

app.get('/logout', (req, res) => {
  res.clearCookie('userId');
  res.send('Logged out');
});

app.listen(3000, () => console.log('Server running on port 3000'));
