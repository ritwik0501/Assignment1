import { Router } from "express";
import passport from "../middleware/passportGoogle.ts";

import { UserController } from "../controllers/usercontroller.ts";
import { validateRequest } from "../middleware/validateRequest.ts";
import {  registerSchema, loginSchema,} from "../validation/schema.ts";

const router = Router();

router.post("/register",validateRequest(registerSchema) ,UserController.signup);
router.post("/login", validateRequest(loginSchema),UserController.login);

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);


router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/login" }),
  (req, res) => {
    // @ts-ignore
    const { user, token } = req.user;

    res.status(200).json({
      message: "Google login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token,
    });
  }
);

export default router;
