import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router';

export default function RouteEffects() {
  const { pathname, search } = useLocation();

  const params = new URLSearchParams(search);

  const category =
    params.get('category') ??
    params.get('categoria') ??
    '';

  const vehicle =
    params.get('vehicle') ??
    params.get('vehiculo') ??
    '';

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname, category, vehicle]);

  return (
    <div
      key={pathname}
      className="route-intro"
      aria-hidden="true"
    />
  );
}