import { compare, hash } from "bcrypt";

export const Hash = async (
  plainText: string,
  salt: number = Number(process.env.SALT)
) => {
  return hash(plainText, salt);
};

export const Compare = async (plainText: string, cipherText: string) => {
  return compare(plainText, cipherText);
};
