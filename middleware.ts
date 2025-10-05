import NextAuth from "next-auth";

import { apiAuthPrefix,DEFAULT_LOGIN_REDIRECT,authRoutes,protectedRoutes, publicRoutes } from "./routes";

import authConfig from "./auth.config";

const {auth} = NextAuth(authConfig)

export default auth((req)=>{

    const {nextUrl} = req;
    const isLoggedIn = !!req.auth;

    const isApiAuthRoute = nextUrl.pathname.startsWith(apiAuthPrefix);
    const isPublicRoute = publicRoutes.includes(nextUrl.pathname);
    const isAuthRoute = authRoutes.includes(nextUrl.pathname);

     if (isAuthRoute && isLoggedIn) {
    return Response.redirect(new URL(DEFAULT_LOGIN_REDIRECT, nextUrl));
  }

  return null;

});

export const config = {
    matcher:["/((?!.+\\.[\\w]+$|_next).*)","/","/(api|trpc)(.*)"],
};