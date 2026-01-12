import zod from "zod";
export declare const CreateArticleSchema: zod.ZodObject<{
    title: zod.ZodString;
    article: zod.ZodString;
}, zod.z.core.$strip>;
export declare const UpdateArticleSchema: zod.ZodObject<{
    title: zod.ZodOptional<zod.ZodString>;
    article: zod.ZodOptional<zod.ZodString>;
}, zod.z.core.$strip>;
export type CreateArticleInput = zod.infer<typeof CreateArticleSchema>;
export type UpdateArticleInput = zod.infer<typeof UpdateArticleSchema>;
//# sourceMappingURL=articleTypes.d.ts.map