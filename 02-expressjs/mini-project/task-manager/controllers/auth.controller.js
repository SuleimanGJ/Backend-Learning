

const Login = (req, res) => {
    const { username } = req.body;
    if(!username){
        return res.status(400).json({ message: "Username is required" });
    } else {
        req.session.user = { username };
        res.cookie("username", username, { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 });
        res.json({ message: "Login successfully", username });
    }
}


const Logout = (req, res) => {
    res.clearCookie("username");
    // res.clearCookie("connect.sid"); // with session id
    req.session.destroy((err) => {
        if(err) res.status(500).json({ message: "Failed to logout" });
        res.json({ message: "Logout successfully" });
    });
}

export { Login, Logout };