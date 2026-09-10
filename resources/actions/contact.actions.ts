"use server";

import { contactApi } from "../apis";
import { ContactSchema, type TContactSchema } from "../schemas";

export async function sendEmailAction(data: TContactSchema) {
    try {
        const validatedData = ContactSchema.parse(data);
        const response = await contactApi.sendEmail(validatedData);
        return { success: true, data: response };
    } catch (error: any) {
        console.error("Contact Action Failure:", error);
        return { 
            success: false, 
            error: error.message || "An unexpected error occurred",
            details: error.flatten?.().fieldErrors
        };
    }
}
