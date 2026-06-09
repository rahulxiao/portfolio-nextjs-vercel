export const appConfig = {
    env: {
        BACKEND_API_BASE_URL: process.env.BACKEND_API_BASE_URL || "",
    }
};

// // ----------------------
// // EXTERNAL SERVICES
// // ----------------------

// export const API_CONFIG = {
//     EMAILJS: {
//         SERVICE_ID: process.env.EMAILJS_SERVICE_ID || "",
//         TEMPLATE_ID: process.env.EMAILJS_TEMPLATE_ID || "",
//         PUBLIC_KEY: process.env.EMAILJS_PUBLIC_KEY || "",
//         BASE_URL: "https://api.emailjs.com/api/v1.0/email/send",
//     },
// };