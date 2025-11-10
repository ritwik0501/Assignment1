import { Request, Response } from "express";
import { UserService } from "../services/userservice.ts";

export class UserController {
  static async signup(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const user = await UserService.signup(name, email, password);
      const {id}=user;
      res.status(201).json({ 
        message:"user registered successfully",
        user:{
            id,
            name,
            email
        }
       });

    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password required" });
      }

      const {user,token} = await UserService.login(email, password);
      res.status(200).json({ message: "Login successful", 
        token

       });
    } catch (err: any) {
      
      res.status(401).json({ message: err.message });
    }
  }
}
