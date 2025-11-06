import { authOptions } from "./auth";
import NextAuth from "next-auth";

const handler = NextAuth(authOptions);

export const auth = handler.auth;

