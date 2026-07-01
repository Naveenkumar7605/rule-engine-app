import { Suspense } from "react";
import { Route } from "react-router-dom";

export function renderRoutes(routes = []) {
  return routes.map((route, index) => (
    <Route
      key={route.path ?? `route-${index}`}
      index={route.index}
      path={route.path}
      element={
        <Suspense fallback={<div>Loading...</div>}>
          {route.element}
        </Suspense>
      }
    >
      {route.children?.length > 0 && renderRoutes(route.children)}
    </Route>
  ));
}