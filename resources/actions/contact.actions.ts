"use server";

import { contactApi } from "../apis";
import { TContactSchema } from "../schemas";

export async function sendEmailAction(data: TContactSchema) {
    try {
        const response = await contactApi.sendEmail(data);
        return { success: true, data: response };
    } catch (error: any) {
        console.error("Contact Action Failure:", error);
        return { 
            success: false, 
            error: error.message || "An unexpected error occurred",
            details: error.flatten?.().fieldErrors // Catch Zod validation errors if thrown by apiRequest
        };
    }
}
