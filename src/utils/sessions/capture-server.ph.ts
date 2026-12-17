"use server";

import PostHogClient from "@/app/posthog";
import { isPrerenderAbort } from "@/utils/is-prerender-abort";
import { uuidv7 } from "uuidv7";
import { isDevelopment } from "../get-environment";
import { getVisitorContext } from "./visitor";

interface ICaptureServerEvent {
  eventName: string;
}

/**
 * Captures Posthog capture event from server components. This function can be used to capture events from server components and ensure that the events are sent to Posthog before the response is returned to the client.
 * @param event ICaptureServerEvent
 * @returns null
 */
export const phCapture = async (event: ICaptureServerEvent) => {
  // If environment is developmement return null and do not execute capture logic.
  if (isDevelopment()) {
    return null;
  }

  // Analytics must never break a render. Every failure below — including the
  // prerender ending mid-capture — degrades to "no event sent".
  try {
    // Posthog client instance
    const posthog = PostHogClient();

    // The PostHog cookie holds a JSON blob, not a bare id — getVisitorContext
    // parses `distinct_id` out of it. Fall back to a fresh uuid for a visitor
    // whose posthog-js has not initialised yet.
    const { distinctId: parsedId, sessionId } = await getVisitorContext();
    const distinctId = parsedId ?? sessionId ?? uuidv7();

    // Posthog capture call
    posthog.capture({
      distinctId: distinctId,
      event: event.eventName,
      timestamp: new Date(),
    });

    // Posthog shutdown to ensure the event is sent before the response is returned
    await posthog.shutdown();
  } catch (error) {
    if (!isPrerenderAbort(error)) {
      console.error("[analytics] phCapture failed:", error);
    }
  }

  // End of capture, return from server function
  return;
};
