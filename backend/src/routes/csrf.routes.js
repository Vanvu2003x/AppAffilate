import { Router } from "express";

import { issueCsrfToken } from "../middlewares/csrf.middleware.js";

const router = Router();

router.get("/", (req, res) => {
  const csrfToken = issueCsrfToken(req, res);
  res.json({ csrfToken });
});

export default router;
