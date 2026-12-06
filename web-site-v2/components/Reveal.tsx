"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

/**
 * [data-reveal] を付けた要素のうち、最初の画面より下にあるものだけを
 * 「隠した状態」にし、画面に入ったら表示するクライアントコンポーネント。
 *
 * - HTML（SSG の出力）は最初から表示状態なので、JS が動かなくても内容は隠れない
 * - 最初の画面内の要素は触らないため、チラつきも起きない
 * - 「視差・動きを減らす」設定の場合は何もしない
 */
export default function Reveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const limit = window.innerHeight * 0.92;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ).filter((el) => el.getBoundingClientRect().top > limit);

    targets.forEach((el) => el.classList.add("reveal--hidden"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal--hidden");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 },
    );
    targets.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      targets.forEach((el) => el.classList.remove("reveal--hidden"));
    };
  }, [pathname]);

  return null;
}
