"use client";

import posthog from "posthog-js";
import { PostHogProvider as PHProvider } from "posthog-js/react";

/**
 * Initialize PostHog analytics.
 * Call this once in your app, typically in a provider component.
 */
export function initPostHog() {
  if (typeof window === "undefined") return;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

  if (!key || !host) {
    console.warn("PostHog not initialized: missing NEXT_PUBLIC_POSTHOG_KEY or NEXT_PUBLIC_POSTHOG_HOST");
    return;
  }

  posthog.init(key, {
    api_host: host,
    person_profiles: "identified_only",
    capture_pageview: false, // We'll capture manually with Next.js router
    capture_pageleave: true,
    autocapture: true,
    persistence: "localStorage+cookie",
    loaded: (posthog) => {
      // Opt out of tracking in development
      if (process.env.NODE_ENV === "development") {
        posthog.opt_out_capturing();
      }
    },
  });
}

/**
 * PostHog React Provider component
 */
export function PostHogProvider({ children }: { children: React.ReactNode }) {
  return <PHProvider client={posthog}>{children}</PHProvider>;
}

/**
 * Track a custom event
 */
export function trackEvent(
  eventName: string,
  properties?: Record<string, unknown>
) {
  posthog.capture(eventName, properties);
}

/**
 * Identify a user
 */
export function identifyUser(
  userId: string,
  properties?: Record<string, unknown>
) {
  posthog.identify(userId, properties);
}

/**
 * Reset user identity (on logout)
 */
export function resetUser() {
  posthog.reset();
}

/**
 * Track page view - call this in your layout or page components
 */
export function trackPageView(url: string) {
  posthog.capture("$pageview", {
    $current_url: url,
  });
}

/**
 * Feature flags helper
 */
export function isFeatureEnabled(flagKey: string): boolean {
  return posthog.isFeatureEnabled(flagKey) ?? false;
}

/**
 * Get feature flag payload
 */
export function getFeatureFlagPayload(flagKey: string) {
  return posthog.getFeatureFlagPayload(flagKey);
}

// Re-export posthog instance for advanced usage
export { posthog };
