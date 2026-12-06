import {NextResponse,type NextRequest} from "next/server";
export function proxy(request:NextRequest){
  const headers=new Headers(request.headers);
  const path=request.nextUrl.pathname;
  headers.set("x-srishty-language",path==="/ml"||path.startsWith("/ml/")?"ml":"en");
  return NextResponse.next({request:{headers}});
}
export const config={matcher:["/","/ml/:path*","/furniture/:path*","/about","/contact","/interior-design"]};
