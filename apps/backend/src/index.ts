import { Elysia } from "elysia";
import { z } from "zod";

const app = new Elysia()
  .post("/api/v1/signup", ({body}) =>{
    console.log(body)
    return "hi there";
  }, {
    body: z.object({
      username: z.string().min(3),
      password: z.string().min(8)
    })
  })
  .listen(3000);

console.log(
  `Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
