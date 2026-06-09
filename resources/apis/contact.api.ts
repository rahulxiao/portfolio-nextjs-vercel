import { apiRequest } from "@/Config/api.config";
import { emailConfig } from "@/Config/email.config";
import { ContactSchema, type TContactSchema } from "../schemas";

export const contactApi = {
    sendEmail: (data: TContactSchema) =>
        apiRequest({
            url: emailConfig.baseUrl,
            method: "POST",
            data: {
                service_id: emailConfig.serviceId,
                template_id: emailConfig.templateId,
                user_id: emailConfig.publicKey,
                accessToken: emailConfig.privateKey,
                template_params: {
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    from_name: data.name,
                    from_email: data.email,
                    interested_in: data.service,
                    message: data.message,
                    time: new Date().toLocaleString(),
                },
            }
        }),
};
