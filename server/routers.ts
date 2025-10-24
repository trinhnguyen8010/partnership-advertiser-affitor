import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { appendToGoogleSheet } from "./googleSheets";

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  application: router({
    submit: publicProcedure
      .input(
        z.object({
          companyName: z.string().min(1),
          yourName: z.string().min(1),
          website: z.string().url(),
          email: z.string().email(),
          country: z.string(),
          category: z.string(),
          productDescription: z.string(),
          goals: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        await appendToGoogleSheet(input);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
