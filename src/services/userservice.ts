import { UserRepository } from "../repositories/user.repo.ts";
import jwt from "jsonwebtoken"
import "dotenv/config"

export class UserService {
 
  static async signup(name: string, email: string, password: string) {
    
    const existingUser = await UserRepository.getUserByEmail(email);
    if (existingUser) {
      throw new Error("Email already exists");
    }

    const user = await UserRepository.createUser({
      name,
      email,
      password,
    });

    return user;
  }

  static async login(email: string, password: string) {
    
    const user = await UserRepository.getUserByEmail(email);
    if (!user || user.password !== password) {
      throw new Error("Invalid credentials");
    }
     let JWT_SECRET:string= process.env.JWT_SECRET||"default_secret";
     console.log(JWT_SECRET);
     
 const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "1d",
    });
    return {user,token};
  }
}
