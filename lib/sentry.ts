import * as Sentry from "@sentry/nextjs";

/**
 * Initialize Sentry error monitoring.
 * This is called in instrumentation.ts for both client and server.
 */
export function initSentry() {
  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

    // Adjust this value in production, or use tracesSampler for greater control
    tracesSampleRate: 1.0,

    // Set sampling rate for profiling - this is relative to tracesSampleRate
    profilesSampleRate: 1.0,

    // Setting this option to true will print useful information to the console while you're setting up Sentry.
    debug: false,

    // Replay settings - only on client side
    replaysOnErrorSampleRate: 1.0,
    replaysSessionSampleRate: 0.1,

    // Configure which errors to ignore
    ignoreErrors: [
      // Ignore common non-actionable errors
      "ResizeObserver loop limit exceeded",
      "ResizeObserver loop completed with undelivered notifications",
      /^Loading chunk .* failed/,
      /^Network request failed/,
    ],

    // Tag all events with environment
    environment: process.env.NODE_ENV,

    // Custom before send hook
    beforeSend(event) {
      // Don't send errors in development
      if (process.env.NODE_ENV === "development") {
        return null;
      }
      return event;
    },
  });
}

/**
 * Capture an exception with optional context
 */
export function captureException(
  error: Error,
  context?: Record<string, unknown>
) {
  Sentry.captureException(error, {
    extra: context,
  });
}

/**
 * Set user context for Sentry
 */
export function setUser(user: { id: string; email?: string; name?: string }) {
  Sentry.setUser(user);
}

/**
 * Clear user context (on logout)
 */
export function clearUser() {
  Sentry.setUser(null);
}

/**
 * Add breadcrumb for debugging
 */
export function addBreadcrumb(
  message: string,
  category: string,
  data?: Record<string, unknown>
) {
  Sentry.addBreadcrumb({
    message,
    category,
    data,
    level: "info",
  });
}
