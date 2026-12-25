# Database Schema Documentation

## Task Management System

### 1. Database Overview
The Task Management System uses MongoDB as its database and Mongoose as the Object Data Modeling (ODM) library.

### 2. Collection Name
`tasks`

### 3. Task Document Structure

| Field | Data Type | Description |
|---|---|---|
| `_id` | ObjectId | Automatically generated unique identifier |
| `title` | String | Required task title |
| `description` | String | Optional task description |
| `status` | String | Task progress status |
| `priority` | String | Task priority level |
| `dueDate` | Date | Optional task deadline |
| `createdAt` | Date | Automatically records creation time |
| `updatedAt` | Date | Automatically records last update time |

### 4. Default Values and Validation

**Title**
- Required field.
- Empty titles are not accepted.
- Leading and trailing spaces are removed.

**Status**
- Allowed values: Pending, In Progress, Completed.
- Default value: Pending.

**Priority**
- Allowed values: Low, Medium, High.
- Default value: Medium.

**Due Date**
- Optional field.
- Must contain a valid date when provided.

### 5. Automatic Timestamps
Mongoose timestamps are enabled in the schema. The `createdAt` and `updatedAt` fields are maintained automatically.

### 6. Relationships
Each task is stored as an individual document in the `tasks` collection. The current task schema does not define relationships with other collections.

### 7. Conclusion
The database schema provides a structured way to store and manage tasks with validation, default values, and automatic timestamps.