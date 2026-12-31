# Connecting the backend

Pages get their data from `lib/api/endpoints`. Right now those return sample data.
Set `NEXT_PUBLIC_API_BASE_URL`, then swap a function body for an `apiClient` call
(`lib/api/client.ts`). Keep the return types in `types/` and the pages stay as they are.

| Function                                   | Endpoint                                             |
| ------------------------------------------ | ---------------------------------------------------- |
| `authApi.logIn` / `signUp` / `register`    | `POST /auth/login`, `/auth/signup`, `/auth/register` |
| `newsletterApi.subscribeToNewsletter`      | `POST /newsletter`                                   |
| `leadsApi.submitLead` / `submitInquiry`    | `POST /leads`, `POST /inquiries`                     |
| `dashboardApi.getWorkspace`                | `GET /workspaces/{employer or freelancer}`           |
| `projectsApi.listProjects`, `findProject`  | `GET /projects`, `GET /projects/{slug}`              |
| `freelancersApi.*`                         | `GET /freelancers`, `GET /freelancers/{id}`          |
| `talentApi`, `internshipsApi`, `boardsApi` | `GET /talent`, `/internships`, `/jobs`, `/companies` |

## Before going live

- `/app/*` has no sign-in check yet. Check the session on the server and enforce permissions in the API.
- Dashboard actions (post a job, pay, invite, send a message) only change local state.
- Validate again on the server and rate limit the forms.
- Sanitise the SVG in `layout-renderer` if page content ever comes from an API.
- Cookie sessions need CORS with credentials, `HttpOnly`, `Secure`, `SameSite` and CSRF protection.
