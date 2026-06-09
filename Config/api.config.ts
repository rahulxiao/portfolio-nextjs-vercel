import { z } from "zod";
import { appConfig } from "@/Config/app.config";
import { cookies } from "next/headers";

// ----------------------
// TYPES
// ----------------------

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type ApiRequest<TBody = unknown> = {
    url: string;
    method?: HttpMethod;
    data?: TBody;
    params?: Record<string, string | number | boolean>;
    headers?: Record<string, string>;
};

// ----------------------
// HELPERS
// ----------------------

const buildUrl = (path: string, params?: ApiRequest["params"]) => {
    let base = appConfig.env.BACKEND_API_BASE_URL || "";

    // Ensure base ends with / and path doesn't start with / to avoid // issues
    if (base && !base.endsWith("/")) base += "/";
    const cleanPath = path.startsWith("/") ? path.slice(1) : path;

    // If path is an absolute URL (starts with http/https), ignore the base
    const url = (cleanPath.startsWith("http://") || cleanPath.startsWith("https://")) 
        ? new URL(cleanPath) 
        : new URL(cleanPath, base || "http://localhost");

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            url.searchParams.append(key, String(value));
        });
    }

    return url.toString();
};

const buildHeaders = async (fullUrl: string, customHeaders?: Record<string, string>) => {
    // If it's an external API (like EmailJS), don't try to fetch cookies or add Auth headers
    const isInternal = !fullUrl.startsWith("http://") && !fullUrl.startsWith("https://") || 
                       (process.env.BACKEND_API_BASE_URL && fullUrl.startsWith(process.env.BACKEND_API_BASE_URL));

    if (!isInternal) {
        return {
            "Content-Type": "application/json",
            ...customHeaders,
        };
    }

    // Internal backend logic
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("auth_token")?.value;

        return {
            "Content-Type": "application/json",
            "Accept": "application/json",
            ...(token ? { "Authorization": `Bearer ${token}` } : {}),
            ...customHeaders,
        };
    } catch {
        return { "Content-Type": "application/json", ...customHeaders };
    }
};

const buildBody = (method: HttpMethod, data: unknown) => {
    if (["GET", "HEAD"].includes(method)) return undefined;
    return data ? JSON.stringify(data) : undefined;
};

// ----------------------
// MAIN REQUEST FUNCTION
// ----------------------

export const apiRequest = async <T extends z.ZodTypeAny>(
    config: ApiRequest,
    schema?: T,
): Promise<z.infer<T>> => {
    const { url, method = "GET", data, params, headers } = config;
    const fullUrl = buildUrl(url, params);
    const headersConfig = await buildHeaders(fullUrl, headers);

    console.log(`[API REQUEST] ${method} ${fullUrl}`);
    const response = await fetch(fullUrl, {
        method,
        headers: headersConfig,
        body: buildBody(method, data),
    });

    let raw: any;
    const text = await response.text();
    try {
        raw = text ? JSON.parse(text) : null;
    } catch {
        raw = text || null;
    }

    console.log(`[API RESPONSE] ${response.status}`, raw);
    if (!response.ok) {
        throw {
            status: response.status,
            message: raw?.message || response.statusText || "Communication failure with backend",
            data: raw,
        };
    }

    if (schema && raw !== null) {
        // Handle Laravel Resource wrap
        // Only unwrap if 'data' exists in response but is NOT explicitly expected in the schema
        const isDataExpected = schema instanceof z.ZodObject && 'data' in schema.shape;
        const dataToParse = (raw && typeof raw === 'object' && 'data' in raw && !Array.isArray(raw) && !isDataExpected) ? raw.data : raw;

        try {
            return schema.parse(dataToParse);
        } catch (e) {
            console.error("[API PARSE ERROR]", e);
            throw e;
        }
    }

    return raw;
};