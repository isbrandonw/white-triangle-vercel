# Linear to JIRA and Confluence Integration

This integration automatically synchronizes Linear project items with JIRA issues and Confluence pages when Linear items are created or updated.

## Overview

When a Linear issue is created or updated, a webhook is triggered that:
1. Receives the Linear webhook event
2. Syncs the issue data to JIRA (creates new issue or updates existing)
3. Syncs the issue data to Confluence (creates new page or updates existing)

## Setup Instructions

### 1. Configure Environment Variables

Copy `.env.example` to `.env` and fill in the required values:

```bash
cp .env.example .env
```

Required environment variables:

#### Linear Configuration
- `LINEAR_API_KEY`: Your Linear API key (obtain from Linear Settings > API)

#### JIRA Configuration
- `JIRA_BASE_URL`: Your JIRA instance URL (e.g., `https://your-domain.atlassian.net`)
- `JIRA_EMAIL`: Your Atlassian account email
- `JIRA_API_TOKEN`: JIRA API token (create at https://id.atlassian.com/manage-profile/security/api-tokens)
- `JIRA_PROJECT_KEY`: The JIRA project key where issues will be created/updated

#### Confluence Configuration
- `CONFLUENCE_BASE_URL`: Your Confluence instance URL (e.g., `https://your-domain.atlassian.net/wiki`)
- `CONFLUENCE_EMAIL`: Your Atlassian account email
- `CONFLUENCE_API_TOKEN`: Confluence API token (same as JIRA token if using Atlassian Cloud)
- `CONFLUENCE_SPACE_KEY`: The Confluence space key where pages will be created/updated

### 2. Set Up Linear Webhook

1. Go to your Linear workspace settings
2. Navigate to **Settings > API > Webhooks**
3. Click **Create new webhook**
4. Configure the webhook:
   - **URL**: `https://your-domain.com/api/webhooks/linear`
   - **Events**: Select `Issue` events (create and update)
   - **Enabled**: Check to enable the webhook
5. Save the webhook

### 3. Deploy the Application

Deploy your Nuxt application with the environment variables configured:

```bash
# Build the application
pnpm run build

# Start the production server
node .output/server/index.mjs
```

Or deploy to Vercel/other hosting platforms with the environment variables set in their dashboard.

## How It Works

### Webhook Flow

1. **Linear Issue Updated**: When an issue is created or updated in Linear, a webhook is sent to `/api/webhooks/linear`
2. **JIRA Sync**:
   - The system searches for an existing JIRA issue with a label `linear-{linearId}`
   - If found, it updates the existing issue
   - If not found, it creates a new issue with the Linear data
3. **Confluence Sync**:
   - The system searches for an existing Confluence page with a label `linear-{linearId}`
   - If found, it updates the existing page
   - If not found, it creates a new page with the Linear data

### Data Mapping

#### Linear to JIRA
- `title` → `summary`
- `description` → `description`
- `labels` → `labels` (array)
- `priority` (0-4) → `priority` (Lowest, Low, Medium, High, Highest)

#### Linear to Confluence
- `title` → Page title
- `description` → Page content (formatted)
- `state` → Status badge
- `assignee` → Assignee section
- `priority` → Priority section
- `labels` → Label badges
- `project` → Project section

### Tracking and Linking

- Both JIRA issues and Confluence pages are tagged with `linear-{linearId}` labels
- This enables the system to find and update existing items on subsequent syncs
- Linear issues link back to their JIRA/Confluence counterparts

## API Endpoints

### POST `/api/webhooks/linear`

Receives Linear webhook events and syncs to JIRA and Confluence.

**Request Body**: Linear webhook payload (automatically sent by Linear)

**Response**:
```json
{
  "success": true,
  "jiraUpdated": true,
  "confluenceUpdated": true,
  "message": "Successfully synced Linear issue ABC-123"
}
```

## Testing

You can test the webhook endpoint manually:

```bash
curl -X POST https://your-domain.com/api/webhooks/linear \
  -H "Content-Type: application/json" \
  -d '{
    "action": "create",
    "type": "Issue",
    "data": {
      "id": "test-123",
      "title": "Test Issue",
      "description": "This is a test issue",
      "priority": 2,
      "labels": [{"id": "1", "name": "bug"}]
    }
  }'
```

## Troubleshooting

### Webhook Not Firing
- Verify the webhook URL is correct in Linear settings
- Check that the webhook is enabled
- Ensure your server is publicly accessible

### JIRA Sync Failing
- Verify JIRA credentials are correct
- Check that the JIRA project key exists
- Ensure the API token has appropriate permissions
- Review server logs for error messages

### Confluence Sync Failing
- Verify Confluence credentials are correct
- Check that the Confluence space key exists
- Ensure the API token has appropriate permissions
- Verify the user has write access to the space

### Environment Variables Not Loading
- Ensure `.env` file is in the project root
- Restart the development server after changing environment variables
- For production, ensure variables are set in your hosting platform's dashboard

## Security Notes

- API tokens and credentials are server-side only and never exposed to the client
- All API communications use HTTPS
- Tokens should be kept secret and rotated regularly
- Use environment-specific credentials (dev, staging, prod)

## Limitations

- Currently only syncs on issue create and update events
- Does not sync comments or attachments
- One-way sync from Linear to JIRA/Confluence only
- Requires public webhook endpoint (no signature verification implemented yet)

## Future Enhancements

Potential improvements for future versions:
- Bi-directional sync
- Webhook signature verification for security
- Comment synchronization
- Attachment handling
- Custom field mapping
- Batch sync for existing issues
- Sync status dashboard
