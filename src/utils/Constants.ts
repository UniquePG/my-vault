export const ResponseCodes = {
    SUCCESS: 1,                     // Operation completed successfully
    ERROR: 0,                       // General failure or unknown error
    VALIDATION_ERROR: 2,           // Missing or invalid input fields
    AUTH_FAILED: 3,                // Invalid credentials
    UNAUTHORIZED: 4,               // Not authorized to access resource
    NOT_FOUND: 5,                   // Resource not found (e.g., user, item)   
    RESOURCE_EXISTS: 5,             // Resource already exists (e.g., email, username)
    ACTION_REQUIRED: 6,            // Needs additional steps (e.g., 2FA)
    ALREADY_EXISTS: 7,             // Duplicate entry (e.g., email exists)
    RATE_LIMIT_EXCEEDED: 8,        // Too many requests
    FORBIDDEN: 9,                  // Operation not allowed
    CONFLICT: 10                   // Data conflict (e.g., update collision)
  } as const;