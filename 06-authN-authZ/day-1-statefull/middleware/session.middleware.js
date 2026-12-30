const validateSession = async (req, res, next) => {
    const userSession = req.session.userId;
    if(!userSession){
        return res.status(401).json({
            success: false,
            message: "Unauthenticated"
        });
    }

    next();
}

export { validateSession };