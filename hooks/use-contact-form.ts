"use client";

import { useState } from "react";
import { sendEmailAction } from "@/resources/actions";

export const useContactForm = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Software Development",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrors({});
    setErrorMessage("");

    try {
      const result = await sendEmailAction(formData);
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", service: "Software Development", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(result.error || "Failed to send message.");
        if (result.details) {
          setErrors(result.details as Record<string, string[]>);
        }
      }
    } catch (error: any) {
      console.error(error);
      setStatus("error");
      setErrorMessage(error?.message || "An unexpected error occurred. Please try again.");
    }
  };

  return {
    formData,
    status,
    errors,
    errorMessage,
    handleChange,
    handleSubmit,
    setFormData,
  };
};
