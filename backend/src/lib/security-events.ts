/**
 * Security event bus — logs anomalies and suspicious activity to stdout.
 * All events are structured JSON so they can feed into a SIEM or alerting pipeline.
 *
 * Patterns tracked here should be reviewed weekly and converted to automated
 * blocks once base-rate is understood. Start with logging; harden later.
 */

import { logger } from './logger.js';

export type SecurityEventType =
  | 'auth_failure'           // invalid session / bad token
  | 'xp_anomaly'             // claimed XP far exceeds what's possible in durationSeconds
  | 'quiz_speed_anomaly'     // quiz submitted faster than humanly possible
  | 'score_manipulation'     // game score exceeds plausible maximum
  | 'credit_insufficient'    // AI call attempted with 0 balance
  | 'credit_replay'          // idempotency key reused with different params
  | 'rate_limit_hit'         // rate limiter triggered (logged by express-rate-limit)
  | 'admin_access'           // admin endpoint accessed
  | 'admin_access_denied'    // non-admin tried to reach admin endpoint
  | 'invalid_topic_id'       // submitted topicId not in content corpus
  | 'challenge_spam'         // challenger already has MAX_PENDING challenges
  | 'self_action'            // attempted to follow/challenge themselves
  | 'webhook_replay'         // Stripe webhook event ID already processed
  | 'suspicious_ip';         // same IP hitting multiple accounts

export interface SecurityEvent {
  type:     SecurityEventType;
  userId:   string | null;
  ip?:      string;
  cid?:     string;          // correlation/request ID
  details:  Record<string, unknown>;
}

export function logSecurityEvent(event: SecurityEvent): void {
  logger.warn(`security:${event.type}`, {
    securityEvent: true,
    eventType:     event.type,
    userId:        event.userId,
    ip:            event.ip,
    cid:           event.cid,
    ...event.details,
  });
}
