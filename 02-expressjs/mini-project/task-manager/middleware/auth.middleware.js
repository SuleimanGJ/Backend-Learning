export const auth = (req, res, next) => {
    if(!req.session && !req.session.user){
        res.status(401).json({ message: "Unauthorized" });
    };

    next();
}