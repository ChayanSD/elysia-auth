// import { Elysia } from "elysia";
// import { z } from "zod";
// import { openapi } from '@elysiajs/openapi'

// const getUserOptions = () => ({
//   detail: {
//     summary: "Get user by id",
//     tags: ["user"]
//   },
//   params: z.object({
//     id: z.string()
//   }),
//   response: z.object({
//     id: z.string(),
//     name: z.string()
//   })
// });

// const app = new Elysia()
//   .use(openapi())
//   .get("/", () => "Hello Elysia")
//   .get(
//     "/user/:id",
//     ({ params }) => ({ id: params.id, name: "John Doe" }),
//     getUserOptions()
//   )
//   .listen(3000);

// console.log(
//   `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
// );


import { Elysia } from "elysia";
import { z } from "zod";
import { openapi } from '@elysiajs/openapi'
import { betterAuthPlugin , OpenAPI} from "./http/plugins/better-auth";

const app = new Elysia()
  .use(openapi({
        documentation: {
            components: await OpenAPI.components,
            paths: await OpenAPI.getPaths()
        }
    }))
  .use(betterAuthPlugin)
  .get("/", () => "Hello Elysia")
  .get(
    "/user/:id",
    ({ params , user , session}) => {
      const userId = params.id;
      const authenticatedUserName = user.name;
      return {
        id: userId,
        name: "John Doe",
      };
    },
    {
      auth : true,
      detail: {
        summary: "Get user by id",
        tags: ["user"]
      },
      params: z.object({
        id: z.string(),
      }),
      response: z.object({
        id: z.string(),
        name: z.string()
      })
    }
  )
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
