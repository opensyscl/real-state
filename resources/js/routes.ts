import api from "./routes/api/index.ts";
import connectedAccounts from "./routes/connected-accounts/index.ts";
import currentUser from "./routes/current-user/index.ts";
import currentUserPhoto from "./routes/current-user-photo/index.ts";
import currentWorkspace from "./routes/current-workspace/index.ts";
import { dashboard, home, login, logout, register } from "./routes/index.ts";
import language from "./routes/language/index.ts";
import oauth from "./routes/oauth/index.ts";
import otherBrowserSessions from "./routes/other-browser-sessions/index.ts";
import password from "./routes/password/index.ts";
import policy from "./routes/policy/index.ts";
import settings from "./routes/settings/index.ts";
import terms from "./routes/terms/index.ts";
import twoFactor from "./routes/two-factor/index.ts";
import userPassword from "./routes/user-password/index.ts";
import userProfileInformation from "./routes/user-profile-information/index.ts";
import verification from "./routes/verification/index.ts";
import workspaceInvitations from "./routes/workspace-invitations/index.ts";
import workspaceMembers from "./routes/workspace-members/index.ts";
import workspaces from "./routes/workspaces/index.ts";

export const routes = {
    api,
    connectedAccounts,
    currentUser,
    currentUserPhoto,
    currentWorkspace,
    dashboard,
    home,
    language,
    login,
    logout,
    oauth,
    otherBrowserSessions,
    password,
    policy,
    register,
    settings,
    terms,
    twoFactor,
    userPassword,
    userProfileInformation,
    verification,
    workspaceInvitations,
    workspaceMembers,
    workspaces,
};
