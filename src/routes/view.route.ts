import { Router } from "express";

const viewRouter: Router = Router();

viewRouter.get("/", (req, res) => {
   res.render("home");
});

export { viewRouter };
