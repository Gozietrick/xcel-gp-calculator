import { Router } from "express";
const router = Router();

router.get("/", (req, res) => {
    res.send("Welcome to Xcel GP API");
});

export default router;
