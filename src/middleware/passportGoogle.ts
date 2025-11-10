import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { UserRepository } from "../repositories/user.repo.ts";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "default_secret_key";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      callbackURL: "/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
     
        let user = await UserRepository.getUserByEmail(profile.emails![0].value);

        if (!user) {
        
          user = await UserRepository.createUser({
            name: profile.displayName,
            email: profile.emails![0].value,
            password: "", 
          });
        }

        // Generate JWT token
        const token = jwt.sign(
          { id: user.id, email: user.email },
          JWT_SECRET,
          { expiresIn: "1d" }
        );

        done(null, { user, token });
      } catch (err) {
        done(err as Error, undefined);
      }
    }
  )
);

passport.serializeUser((data:any, done) => done(null, data));
passport.deserializeUser((data:any, done) => done(null, data));

export default passport;
