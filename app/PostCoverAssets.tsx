"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function PostCoverAssets(){
 const path=usePathname()||"";
 return /^\/(blog|research)(\/|$)/.test(path) ? <Script src="/post-covers-v1/covers-d4920d257ac0.js" strategy="afterInteractive" /> : null;
}
