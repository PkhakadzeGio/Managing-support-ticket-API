import {z} from 'zod'

export type Ticket = {
  id : number,
  title : string,
  status : "active" | "closed",
  priority : "low" | "medium" | "high",
};

export type Stats = {
  total : number,
  active : number,
  closed : number
}

export const externalInput = z.object({
  title : z.string().trim().max(255),
  priority : z.enum(["low","medium","high"])
});

export const editExternalInput = z.object({
  title: z.string().trim().max(255).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
  status: z.enum(["active", "closed"]).optional()
}).strict();

export const querySchema = z.object({
  status: z.enum(["active", "closed"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional()
});

export type ExternalInput = z.infer<typeof externalInput>;
export type EditExternalInput = z.infer<typeof editExternalInput>;
export type QuerySchema = z.infer<typeof querySchema>;