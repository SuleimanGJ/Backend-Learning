import express from "express";
import cookieParser, { JSONCookie } from "cookie-parser";
const app = express();

// enable cookie parsing

// // 1. Use without a secret (unsigned cookies only)
// app.use(cookieParser()); 

// 2. Or pass a secret (or array of secrets) for signed cookies
app.use(cookieParser('mySecretKey'));



app.get("/", (req, res) => {
    // Cookies that have not been signed
    console.log('Cookies: ', req.cookies);

    // Cookies that have been signed
    console.log('Signed Cookies: ', req.signedCookies);
    console.log(JSONCookie(req.signedCookies))
    res.send('Cookies parsed');
});


app.get('/session', (req, res) => {
  res.json({
    plain: req.cookies,
    signed: req.signedCookies,
  });
});



// Cookies that have not been signed
// Examples

app.get('/set-cookie', (req, res) => {
  res.cookie('username', 'john_doe');
  res.send('Cookie has been set!');
});

app.get('/get', (req, res) => {
  const username = req.cookies.username;
  res.send(`Your Username is: ${username}`);
});

app.get('/set', (req, res) => {
  res.cookie('theme', 'dark');
  res.send('Theme cookie set!');
});

app.get('/get', (req, res) => {
  const theme = req.cookies.theme;
  res.send(`Theme is: ${theme}`);
});



// Cookies that have been signed
// Examples

app.get("/set-sign", (req, res) => {
    // Setting a Signed Cookie
    res.cookie('token', 'secureValue', { signed: true });
    res.send('Cookie signed');
})

app.get("/get-sign", (req, res) => {
    // Reading a Signed Cookie
    const token = req.signedCookies.token;
    res.send(`Signed Token: ${token}`);
})

app.get("/clear", (req, res) => {    
    res.clearCookie("username");
    res.clearCookie("theme");
    res.clearCookie("token");
    res.send("Cleared cookies");
})

app.listen(3000, () => console.log("Server is running at http://localhost:3000"));