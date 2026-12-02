"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import type { CallbackForm as CallbackFormType } from "./CallbackForm";

/**
 * The call-back form, loaded only when the visitor gets near it.
 *
 * The form brings the phone-country list, every language's form copy and the
 * add-on names (about 16 KB gzipped). On the home page it sits near the
 * bottom, so loading it with the first screen slowed every visit for a form
 * most visitors never reach (SEO plan 2 Dec 2026: cut home-page JS). It loads
 * 600px before it scrolls into view, so it is ready by the time it is seen,
 * and at once when the page opens on its #anchor.
 */
const CallbackForm = dynamic(() => import("./CallbackForm").then((m) => m.CallbackForm), {
  ssr: false,
});

type Props = ComponentProps<typeof CallbackFormType>;

export function LazyCallbackForm(props: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Very old browsers: no observer, so load it straight after first paint.
    if (typeof IntersectionObserver === "undefined") {
      const t = window.setTimeout(() => setShow(true), 0);
      return () => window.clearTimeout(t);
    }
    // Also fires at once when the page opens on the section's #anchor.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={show ? undefined : "min-h-[560px]"}>
      {show ? <CallbackForm {...props} /> : null}
    </div>
  );
}
