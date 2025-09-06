import { HydratedDocument, Model } from "mongoose";
import { IUser } from "../models/user.model";
import { DBRepository } from "./db.repository";

export class UserRepository extends DBRepository<IUser> {
  constructor(protected readonly model: Model<IUser>) {
    super(model);
  }

  async createOneUser(data: Partial<IUser>): Promise<HydratedDocument<IUser>> {
    const user: HydratedDocument<IUser> = await this.model.create(data);
    if (!user) {
      throw new Error("User not created");
    }
    return user;
  }
}
