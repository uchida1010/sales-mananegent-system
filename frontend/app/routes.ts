import { type RouteConfig, route, layout, index } from "@react-router/dev/routes";

export default [
  index("./routes/home.tsx"),

  route("login", "./routes/login/login.tsx"),

  layout("./components/ProtectedRoute.tsx", [
    route("user", "./routes/user/index.tsx"),
    route("user/create", "./routes/user/create.tsx"),
    route("users/:userCode/edit", "./routes/user/edit.tsx"),

    route("customer", "./routes/customer/index.tsx"),
    route("customer/create", "./routes/customer/create.tsx"),
    route("customer/show/:id", "routes/customer/show.tsx"),
    route("customer/edit/:id", "routes/customer/edit.tsx"),

    route("customer-contact", "./routes/customer-contact/index.tsx"),
    route("customer-contact/create", "./routes/customer-contact/create.tsx"),
  ]),
] satisfies RouteConfig;
