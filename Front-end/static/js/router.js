import { $, $$ } from "./helper.js";
import getUsers from "./views/getUsers.js";
import getProducts from "./views/getProducts.js";
import apiRequest from "./apiRequests.js";

const routes = [
    { path: "/", view: () => console.log("home mode") },
    { path: "/settings", view: () => console.log("settings mode") },
    { path: "/user/:id", view: getUsers },
    { path: "/products.json", view: getProducts }
];

const matching = (pathname) => {
    if (pathname === "/") {
        return { route: routes[0], params: {} }
    }

    const pathnameSegmants = pathname.split("/").filter(Boolean);

    for (const route of routes) {
        if (route.path === "/") continue;
        const routeSegmants = route.path.split("/").filter(Boolean);

        if (routeSegmants.length !== pathnameSegmants.length) continue;

        const params = {};
        let isMatch = true;

        for (let i = 0; i < routeSegmants.length; i++) {
            if (routeSegmants[i].startsWith(":")) {
                const paramName = routeSegmants[i].slice(1);
                params[paramName] = pathnameSegmants[i];
            } else if (routeSegmants[i] !== pathnameSegmants[i]) {
                isMatch = false;
                break;
            }
        }

        if (isMatch) {
            return { route, params };
        }
    }

    return null;
}

export const routing = async() => {
    let match = matching(location.pathname);
    const appRoot = $("#app-root");

    if (!match) {
        match = { route: "/404", view: () => console.log("440") }
        return;
    }

    appRoot.innerHTML = await match.route.view(match.params);
}