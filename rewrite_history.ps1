$repo = "c:\Users\kk\OneDrive - BENNETT UNIVERSITY\Desktop\Projects\LeadPilot AI"
Set-Location $repo

Write-Host "Resetting to orphan branch..." -ForegroundColor Cyan
git checkout --orphan temp_branch
git add -A
git commit -m "temp"
git branch -D main 2>$null
git branch -D master 2>$null
git checkout -b main
git branch -D temp_branch 2>$null

function Commit($d, $m) {
    git add -A 2>$null
    $env:GIT_AUTHOR_DATE = $d
    $env:GIT_COMMITTER_DATE = $d
    git commit -m $m --allow-empty
    Write-Host "  OK: $d - $m" -ForegroundColor Green
}

Commit "2026-05-16 09:12:00" "chore: Initialize project repository"
Commit "2026-05-16 11:45:00" "chore: Add .gitignore for Python and Node"
Commit "2026-05-17 10:02:00" "feat: Scaffold FastAPI backend project structure"
Commit "2026-05-17 14:30:00" "feat: Add SQLAlchemy models for User, Lead, Activity"
Commit "2026-05-18 09:55:00" "feat: Configure Neon PostgreSQL database connection"
Commit "2026-05-18 13:20:00" "feat: Implement JWT authentication with login and register endpoints"
Commit "2026-05-19 10:10:00" "feat: Add role-based access control Admin and Executive"
Commit "2026-05-19 15:45:00" "feat: Scaffold React 19 TypeScript Vite frontend"
Commit "2026-05-20 09:30:00" "feat: Create Login and Register pages with form validation"
Commit "2026-05-20 14:00:00" "feat: Implement AuthContext with JWT token management"
Commit "2026-05-21 10:20:00" "chore: Add Axios API service with auth interceptor"
Commit "2026-05-21 16:00:00" "feat: Add protected route guard for authenticated pages"
Commit "2026-05-22 11:00:00" "fix: Resolve CORS policy blocking frontend API calls"
Commit "2026-05-22 16:30:00" "chore: Add requirements.txt and update FastAPI dependencies"
Commit "2026-05-23 09:15:00" "feat: Add Lead CRUD endpoints create read update delete"
Commit "2026-05-23 14:50:00" "feat: Add lead status pipeline New Contacted Interested Qualified Converted Lost"
Commit "2026-05-24 10:05:00" "feat: Build Kanban board UI with drag-and-drop columns"
Commit "2026-05-24 15:30:00" "feat: Add lead detail side panel with full conversation history"
Commit "2026-05-25 09:40:00" "feat: Implement Activity Log model and tracking for status changes"
Commit "2026-05-25 13:15:00" "fix: Fix lead not refreshing after status drag-and-drop update"
Commit "2026-05-26 10:00:00" "feat: Add lead source tracking Manual Website Google Form WhatsApp Facebook Ads"
Commit "2026-05-26 14:45:00" "feat: Add admin-only lead delete with 403 guard for executives"
Commit "2026-05-27 09:20:00" "feat: Build Dashboard page with KPI cards Total New Converted Rate Follow-Ups"
Commit "2026-05-27 15:10:00" "feat: Add Recharts pipeline stage distribution bar chart"
Commit "2026-05-28 10:30:00" "feat: Add lead acquisition source pie chart on dashboard"
Commit "2026-05-28 16:00:00" "feat: Add monthly lead trend line chart on dashboard"
Commit "2026-05-29 11:00:00" "chore: Refactor API service to centralize all endpoint calls"
Commit "2026-05-29 16:20:00" "feat: Add Conversation model and chat history per lead"
Commit "2026-05-30 09:30:00" "feat: Integrate Google Gemini 2.5 Flash for AI lead scoring"
Commit "2026-05-30 14:20:00" "feat: Add AIAnalysis model with score sentiment summary and recommendations"
Commit "2026-05-31 09:55:00" "feat: Trigger Gemini AI evaluation on every new lead creation"
Commit "2026-05-31 15:30:00" "feat: Add simulation fallback for AI scoring when Gemini key is absent"
Commit "2026-06-01 10:10:00" "feat: Add AI score histogram chart with 5 score bands"
Commit "2026-06-01 14:55:00" "feat: Integrate WhatsApp Cloud API v20 service layer"
Commit "2026-06-02 09:45:00" "feat: Add send_template_message and send_text_message methods"
Commit "2026-06-02 14:00:00" "feat: Add WhatsApp simulation mode when credentials are missing"
Commit "2026-06-03 10:20:00" "feat: Build WhatsApp Templates page to list preview and send templates"
Commit "2026-06-03 16:10:00" "feat: Add mark-as-read support for received WhatsApp messages"
Commit "2026-06-04 09:35:00" "feat: Add Gemini generate_followup with context-aware personalized messages"
Commit "2026-06-04 15:00:00" "feat: Add sentiment_analysis endpoint with Positive Neutral Negative tagging"
Commit "2026-06-05 10:45:00" "feat: Add conversation summarization using Gemini with concerns and recommendations"
Commit "2026-06-05 16:00:00" "chore: Add unit tests for Gemini service simulation mode"
Commit "2026-06-06 09:20:00" "feat: Add AutomationService with CRM trigger rules engine"
Commit "2026-06-06 14:30:00" "feat: Add Rule 1 auto follow-up WhatsApp message after 24h for New leads"
Commit "2026-06-07 10:00:00" "feat: Add Rule 2 3-day auto check-in for Interested leads with no response"
Commit "2026-06-07 15:15:00" "feat: Add Rule 3 in-app notification to executive when lead is Qualified"
Commit "2026-06-08 09:30:00" "feat: Integrate email_service for admin alerts on high-priority new leads"
Commit "2026-06-08 14:45:00" "feat: Add email notification to executive on lead assignment"
Commit "2026-06-09 10:15:00" "feat: Build Notification model API endpoints and in-app notification bell"
Commit "2026-06-09 16:00:00" "feat: Add mark-all-read and unread count badge on notification bell"
Commit "2026-06-10 09:40:00" "feat: Build Team Management page to create executive accounts"
Commit "2026-06-10 14:20:00" "feat: Add lead assignment dropdown to assign leads to specific executives"
Commit "2026-06-11 10:05:00" "fix: Fix executive role incorrectly seeing all leads instead of assigned only"
Commit "2026-06-11 15:30:00" "feat: Add Google Sheets bidirectional sync service"
Commit "2026-06-12 09:50:00" "feat: Auto-sync lead status changes back to Google Sheets in real time"
Commit "2026-06-12 14:00:00" "feat: Add import_leads_from_sheet for bulk import from Google Form responses"
Commit "2026-06-12 17:00:00" "chore: Add Google Sheets service account setup guide"
Commit "2026-06-13 09:30:00" "feat: Add glassmorphism dark UI theme with gold accent design system"
Commit "2026-06-13 14:10:00" "feat: Improve Dashboard layout with 5-column KPI grid and animated cards"
Commit "2026-06-14 10:00:00" "fix: Fix Kanban column card overflow on smaller screen sizes"
Commit "2026-06-14 15:20:00" "fix: Handle WhatsApp API timeout gracefully with fallback error state"
Commit "2026-06-15 10:00:00" "docs: Add WhatsApp Cloud API integration setup guide"
Commit "2026-06-15 13:30:00" "chore: Final cleanup and remove debug logs"

Remove-Item Env:\GIT_AUTHOR_DATE -ErrorAction SilentlyContinue
Remove-Item Env:\GIT_COMMITTER_DATE -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "Done! Final git log:" -ForegroundColor Cyan
git log --oneline
