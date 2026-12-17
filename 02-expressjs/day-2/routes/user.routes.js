import { Router } from "express";

const router = Router();

router.post("/createUser", (req, res) => {
    res.send("Create User");
});


router.get("/getAllUser", (req, res) => {
    res.send("Get All User");
});



router.get("/getUserById", (req, res) => {
    res.send("Get User By Id");
});



router.put("/updateUserById", (req, res) => {
    res.send("Update User By Id");
});



router.post("/createUser", (req, res) => {
    res.send("Create User");
});


router.post("/createUser", (req, res) => {
    res.send("Create User");
});

export default router;