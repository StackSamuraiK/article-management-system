import zod from "zod";
export const SignUpSchema = zod.object({
    email: zod.email(),
    password: zod.string().min(6),
    name: zod.string()
});
export const SignInSchema = zod.object({
    email: zod.email(),
    password: zod.string().min(6),
});
//# sourceMappingURL=userTypes.js.map