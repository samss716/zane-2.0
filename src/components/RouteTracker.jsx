import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { readScrollMap, saveScrollPosition } from "../utils/scrollMemory.js";

const GA_ID = "G-HHXQJWCBG0";

function getRouteGroup(pathname) {
  if (pathname === "/portfolio" || pathname.startsWith("/portfolio/")) {
    return "portfolio";
  }
  if (pathname === "/traditional" || pathname.startsWith("/traditional/")) {
    return "traditional";
  }
  return pathname;
}

export default function RouteTracker() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const activePathRef = useRef(location.pathname);
  const isRestoringRef = useRef(false);

  // Keep browser native scroll restoration from racing React Router updates
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // Continuously record scroll position for the active route
  useEffect(() => {
    const handleScroll = () => {
      if (isRestoringRef.current) return;
      saveScrollPosition(activePathRef.current, window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle GA tracking + smooth header landing on entry vs smooth restore on back nav
  useEffect(() => {
    if (typeof window.gtag === "function") {
      window.gtag("config", GA_ID, {
        page_path: location.pathname + location.search,
      });
    }

    const previousPath = activePathRef.current;
    if (previousPath && previousPath !== location.pathname) {
      saveScrollPosition(previousPath, window.scrollY);
    }

    activePathRef.current = location.pathname;

    // Frosted /about overlay manages its own scroll lock; leave underlying scroll untouched
    if (location.pathname === "/about") return;

    // Navbar section anchor navigation handles its own smooth scroll target
    if (location.state?.scrollTo) return;

    const shouldRestore =
      navigationType === "POP" || Boolean(location.state?.restoreScroll);
    const savedY = readScrollMap()[location.pathname];

    if (shouldRestore && typeof savedY === "number" && savedY > 0) {
      isRestoringRef.current = true;
      let cancelled = false;
      let hasScrolled = false;
      let resizeObserver = null;
      let settleTimer = null;
      let fallbackTimer = null;

      const stopRestoring = () => {
        if (cancelled) return;
        cancelled = true;
        isRestoringRef.current = false;
        resizeObserver?.disconnect();
        if (settleTimer) window.clearTimeout(settleTimer);
        if (fallbackTimer) window.clearTimeout(fallbackTimer);
        window.removeEventListener("wheel", stopRestoring);
        window.removeEventListener("touchstart", stopRestoring);
        window.removeEventListener("pointerdown", stopRestoring);
      };

      const runSmoothRestore = () => {
        if (cancelled || hasScrolled) return;
        hasScrolled = true;
        resizeObserver?.disconnect();
        if (fallbackTimer) window.clearTimeout(fallbackTimer);
        window.scrollTo({ top: savedY, left: 0, behavior: "smooth" });
        // Keep isRestoringRef locked briefly while the smooth scroll finishes
        settleTimer = window.setTimeout(stopRestoring, 800);
      };

      const tryRestoreWhenReady = () => {
        if (cancelled || hasScrolled) return;
        const maxReachableY =
          document.documentElement.scrollHeight - window.innerHeight;
        if (maxReachableY >= savedY - 4) {
          window.requestAnimationFrame(runSmoothRestore);
        }
      };

      window.addEventListener("wheel", stopRestoring, { passive: true, once: true });
      window.addEventListener("touchstart", stopRestoring, { passive: true, once: true });
      window.addEventListener("pointerdown", stopRestoring, { passive: true, once: true });

      window.requestAnimationFrame(tryRestoreWhenReady);

      if ("ResizeObserver" in window && document.body) {
        resizeObserver = new ResizeObserver(tryRestoreWhenReady);
        resizeObserver.observe(document.body);
      }

      // Fallback in case content finishes slightly shorter than savedY
      fallbackTimer = window.setTimeout(runSmoothRestore, 350);

      return () => {
        stopRestoring();
      };
    }

    // Keep inner-tab switches (/portfolio/*, /traditional/*) fluid without yanking to top
    if (
      previousPath &&
      previousPath !== location.pathname &&
      getRouteGroup(previousPath) === getRouteGroup(location.pathname)
    ) {
      return;
    }

    // Entering a new page/section: smoothly bring the header into view
    isRestoringRef.current = false;
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.search, location.state, navigationType]);

  return null;
}
