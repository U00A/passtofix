
## Notification and Chat Integration
- When creating system notifications for accepted consultations, use the `SYSTEM` type.
- Creating chat threads should use `prisma.chatThread.upsert` to avoid race conditions and ensure idempotency.
- The notification link should point to the relevant chat thread using `/messages/[threadId]`.
