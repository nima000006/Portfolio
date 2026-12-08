import { useSyncExternalStore } from "react";
import { Link, NavLink } from "react-router";

const preference = "(prefers-reduced-motion: reduce)";
const match = () => window.matchMedia(preference);

function subscribe(listener) {
  const media = match();
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function useNativeTransition() {
  return useSyncExternalStore(
    subscribe,
    () => typeof document.startViewTransition === "function" && !match().matches,
    () => false,
  );
}

export function TransitionLink(props) {
  const enabled = useNativeTransition();
  return <Link {...props} viewTransition={enabled} />;
}

export function TransitionNavLink(props) {
  const enabled = useNativeTransition();
  return <NavLink {...props} viewTransition={enabled} />;
}
