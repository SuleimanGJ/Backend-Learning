import { validateToken } from "../utils/token.js";

const auth = (req, res, next) => {
    const token = req.headers["Authentication"]
    console.log(req.headers)
    console.log(token)
    // const token = req.headers("Authentication");

    if(token && validateToken(token)){
        req.user = { name: "Suleiman", id: 1 };
        next();
    }

    res.status(401).json({ message: "Unauthorized: invalid or missing token " });
};

export default auth;