import zod from "zod";
export const CreateArticleSchema = zod.object({
    title: zod.string().min(1, "Title is required"),
    article: zod.string().min(1, "Article content is required")
});
export const UpdateArticleSchema = zod.object({
    title: zod.string().min(1, "Title is required").optional(),
    article: zod.string().min(1, "Article content is required").optional()
});
//# sourceMappingURL=articleTypes.js.map