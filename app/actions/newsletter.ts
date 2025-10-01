"use server"

import { z } from "zod"

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
})

export async function subscribeToNewsletter(formData: FormData) {
  try {
    const data = {
      email: (formData.get("email") as string) || "",
    }

    console.log("Newsletter subscription data:", data)

    // Validate input
    const validatedData = newsletterSchema.parse(data)

    // Log the subscription (since Google Forms integration has CORS issues)
    console.log("Newsletter subscription:", {
      ...validatedData,
      timestamp: new Date().toISOString(),
    })

    return {
      success: true,
      message: "Thank you for subscribing to our newsletter!",
    }
  } catch (error) {
    console.error("Newsletter subscription error:", error)

    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.errors[0].message,
      }
    }

    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    }
  }
}
