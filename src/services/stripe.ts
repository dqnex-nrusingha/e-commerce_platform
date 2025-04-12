import { loadStripe } from "@stripe/stripe-js"

// Initialize Stripe with your publishable key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY)

// Types for our checkout session
interface ShippingAddress {
  line1: string
  line2?: string
  city: string
  state: string
  postal_code: string
  country: string
}

interface CheckoutSessionParams {
  customerEmail: string
  customerName: string
  shippingAddress: ShippingAddress
}

// Create a checkout session with Stripe
export const createCheckoutSession = async (params: CheckoutSessionParams) => {
  try {
    // Call your backend API to create a checkout session
    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customerEmail: params.customerEmail,
        customerName: params.customerName,
        shippingAddress: params.shippingAddress,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || "Failed to create checkout session")
    }

    const session = await response.json()
    return session
  } catch (error) {
    console.error("Error creating checkout session:", error)
    throw error
  }
}

// Retrieve a checkout session
export const retrieveCheckoutSession = async (sessionId: string) => {
  try {
    const response = await fetch(`/api/checkout-sessions/${sessionId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || "Failed to retrieve checkout session")
    }

    const session = await response.json()
    return session
  } catch (error) {
    console.error("Error retrieving checkout session:", error)
    throw error
  }
}

// Get the Stripe instance
export const getStripe = () => stripePromise
