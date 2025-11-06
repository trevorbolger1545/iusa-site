import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);

// NextAuth v5 beta exports GET and POST directly from the handler
export const { GET, POST } = handler;

