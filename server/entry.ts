import { clerkMiddleware, getAuth } from "@hono/clerk-auth";
import { apply, serve } from "@photonjs/hono";
import { Hono } from "hono";
import { createTodoHandler } from "./create-todo-handler";

const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

export default startServer() as unknown;

function startServer() {
  const app = new Hono();

  app.use(
    "*",
    clerkMiddleware({
      publishableKey: "<CHANGE_ME>",
      secretKey: "<CHANGE_ME>",
    }),
  );
  app.get("/", (c) => {
    const auth = getAuth(c);

    if (!auth?.userId) {
      return c.json({
        message: "You are not logged in.",
      });
    }

    return c.json({
      message: "You are logged in!",
      userId: auth.userId,
    });
  });

  apply(app, [createTodoHandler]);

  return serve(app, {
    port,
  });
}
