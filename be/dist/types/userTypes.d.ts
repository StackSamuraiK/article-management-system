import zod from "zod";
export declare const SignUpSchema: zod.ZodObject<{
    email: zod.ZodEmail;
    password: zod.ZodString;
    name: zod.ZodString;
}, zod.z.core.$strip>;
export declare const SignInSchema: zod.ZodObject<{
    email: zod.ZodEmail;
    password: zod.ZodString;
}, zod.z.core.$strip>;
//# sourceMappingURL=userTypes.d.ts.map