import { NextFunction, Request, Response } from "express";

import { AppError } from "../../utils/classError";
import { signUpSchemaType } from "./user.validation";
import userModel from "../../DB/models/user.model";
import { UserRepository } from "../../DB/repositories/user.repository";
import { Hash } from "../../utils/hash";
import { generateOTP, sendEmail } from "../../services/sendEmail";
import { verifyEmailTemplate } from "../../services/templates/email.template";
import { eventEmitter } from "../../utils/event";

class UserService {
  private _userModel = new UserRepository(userModel);

  constructor() {}

  // Sign Up

  signUp = async (req: Request, res: Response, next: NextFunction) => {
    const {
      userName,
      email,
      password,
      confirmPassword,
      age,
      address,
      phone,
      gender,
    }: signUpSchemaType = req.body;

    if (await this._userModel.findOne({ email })) {
      throw new AppError("Email already exists", 409);
    }

    const hash = await Hash(password);

    const user = await this._userModel.createOneUser({
      userName,
      email,
      password: hash,
      age,
      address,
      phone,
      gender,
    });

    eventEmitter.emit("confirmEmail", { email });

    res.status(201).json({ message: "User Created Successfully", user });
  };

  // Sign In

  signIn = (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({ message: "Sign In" });
  };
}

export default new UserService();
