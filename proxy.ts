import {NextResponse,type NextRequest} from "next/server";
export function proxy(request:NextRequest){const headers=new Headers(request.headers);headers.set("x-srishty-language",request.nextUrl.pathname.startsWith("/ml")?"ml":"en");return NextResponse.next({request:{headers}});}
export const config={matcher:["/","/ml/:path*"]};
