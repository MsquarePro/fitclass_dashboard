module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/favicon.ico (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.0x3dzn~oxb6tn.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 256,
    height: 256
};
}),
"[project]/src/lib/permissions/index.ts [app-rsc] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

/**
 * Pure RBAC predicates — runtime-agnostic (server, client, Edge, tests).
 *
 * THIS FILE IS THE *POLICY*, NOT THE *ENFORCEMENT*. These functions answer
 * "is this allowed?" — they DO NOT redirect, throw, or return HTTP responses.
 * Enforcement happens at two places:
 *   - server pages/layouts → src/lib/permissions/server.ts (requireRole...)
 *   - API route handlers   → src/lib/auth/session.ts (requireSession) +
 *                            these predicates + your own NextResponse
 *
 * WHY FRONTEND-ONLY RBAC IS INSECURE:
 *   Anything we hide in the browser is still reachable by typing the URL,
 *   editing JS in DevTools, or calling the API directly with curl. The UI
 *   uses these predicates to hide buttons the user can't act on (UX);
 *   the SERVER must re-check before performing the action (security).
 *
 * No I/O, no async — every predicate is sync and side-effect-free so it can
 * be called inside render and tight loops without thought.
 */ __turbopack_context__.s([
    "canAccessBranch",
    ()=>canAccessBranch,
    "canAssignLeads",
    ()=>canAssignLeads,
    "canCreateUser",
    ()=>canCreateUser,
    "canManageUsers",
    ()=>canManageUsers,
    "canManageUsersView",
    ()=>canManageUsersView,
    "canViewAnalytics",
    ()=>canViewAnalytics,
    "canViewUser",
    ()=>canViewUser,
    "hasMinimumRole",
    ()=>hasMinimumRole,
    "hasRole",
    ()=>hasRole,
    "ownsBranch",
    ()=>ownsBranch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [app-rsc] (ecmascript)");
;
;
function hasRole(user, role) {
    return !!user && user.role === role;
}
function hasMinimumRole(user, min) {
    if (!user) return false;
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ROLE_RANK"][user.role] >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ROLE_RANK"][min];
}
function canManageUsers(user) {
    return hasMinimumRole(user, 'manager');
}
function canManageUsersView(user) {
    return hasMinimumRole(user, 'senior_sales_executive');
}
function canCreateUser(actorRole, targetRole) {
    if (actorRole === 'admin') return true; // admin → any role, including admin
    if (targetRole === 'admin') return false; // non-admins cannot mint admins
    if (actorRole === 'manager') return true; // manager → any non-admin
    return false; // SSE + SE have no user-creation authority
}
function canViewUser(actor, target) {
    if (!actor) return false;
    if (actor.role === 'admin') return true;
    if (target.id === actor.id) return true; // always see self
    if (target.role === 'admin') return false; // non-admins never see admins
    const overlaps = target.allowed_branches.length > 0 && target.allowed_branches.some((b)=>actor.allowed_branches.includes(b));
    if (!overlaps) return false;
    if (actor.role === 'manager') {
        // target.role is already narrowed to non-admin above.
        return true;
    }
    if (actor.role === 'senior_sales_executive') {
        return target.role === 'sales_executive';
    }
    return false;
}
function canAssignLeads(user) {
    return hasMinimumRole(user, 'manager');
}
function canAccessBranch(user, branch) {
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (user.allowed_branches.length === 0) return true; // legacy unrestricted
    return user.allowed_branches.includes(branch);
}
function ownsBranch(user, branch) {
    return user.allowed_branches.includes(branch);
}
function canViewAnalytics(user) {
    return hasRole(user, 'admin');
}
}),
"[project]/src/lib/permissions/server.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "requireMinimumRole",
    ()=>requireMinimumRole,
    "requireRole",
    ()=>requireRole,
    "requireSessionPage",
    ()=>requireSessionPage
]);
/**
 * Server-side authorization guards for App-Router pages & layouts.
 *
 * These compose the session helpers (src/lib/auth/session.ts) with the pure
 * predicates (./index.ts) and apply the FAILURE BEHAVIOUR that's right for
 * server-rendered pages — `redirect()` from next/navigation, which throws an
 * internal "interrupt" so the caller never executes the rest of its render.
 *
 * For API route handlers, do NOT use these — they would 302 a fetch caller
 * to HTML. Pair `requireSession()` from session.ts with the predicates from
 * `./index.ts` and return your own NextResponse.json({error}, {status: 403}).
 *
 * WHY SERVER-SIDE ENFORCEMENT IS MANDATORY:
 *   Frontend `<Protected>` wrappers only hide UI — they're bypassable. The
 *   server is the only place that can guarantee an unauthorised user cannot
 *   read data or perform an action, because the server runs before any
 *   HTML / data leaves the building.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/permissions/index.ts [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [app-rsc] (ecmascript)");
;
;
;
;
async function requireSessionPage(callbackUrl) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSessionFromRequest"])();
    if (!session) {
        const target = callbackUrl ? `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AUTH_ROUTES"].login}?callbackUrl=${encodeURIComponent(callbackUrl)}` : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AUTH_ROUTES"].login;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(target);
    }
    return session;
}
async function requireRole(role) {
    const session = await requireSessionPage();
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hasRole"])(session, role)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AUTH_ROUTES"].dashboard);
    }
    return session;
}
async function requireMinimumRole(min) {
    const session = await requireSessionPage();
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hasMinimumRole"])(session, min)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AUTH_ROUTES"].dashboard);
    }
    return session;
}
}),
"[project]/components/dashboard/LeadDashboardShell.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/LeadDashboardShell.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/LeadDashboardShell.tsx <module evaluation>", "default");
}),
"[project]/components/dashboard/LeadDashboardShell.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/LeadDashboardShell.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/LeadDashboardShell.tsx", "default");
}),
"[project]/components/dashboard/LeadDashboardShell.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$LeadDashboardShell$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/dashboard/LeadDashboardShell.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$LeadDashboardShell$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/dashboard/LeadDashboardShell.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$LeadDashboardShell$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/dashboard/leads/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LeadsPage,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
/**
 * /dashboard/leads — the unified, role-aware leads surface.
 *
 *  - The dashboard layout already enforces authentication, so this page
 *    inherits the gate; `requireSessionPage()` is a defensive double-check
 *    so a direct render never bypasses auth (no client-only rendering
 *    decision can leak data).
 *  - Branch + assignment enforcement happens INSIDE the API routes that
 *    `LeadDashboardShell` calls — frontend is just a renderer.
 *  - Force-dynamic so navigation back to this route always re-checks the
 *    cookie (never serves a stale-cached HTML version to a different user).
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/permissions/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$LeadDashboardShell$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/dashboard/LeadDashboardShell.tsx [app-rsc] (ecmascript)");
;
;
;
const dynamic = 'force-dynamic';
async function LeadsPage() {
    // Capture the verified actor so the shell can pass it into the inline
    // assignment selector (drives "can I assign?" + filtered candidate fetch).
    const actor = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireSessionPage"])('/dashboard/leads');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$LeadDashboardShell$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        actor: actor
    }, void 0, false, {
        fileName: "[project]/app/dashboard/leads/page.tsx",
        lineNumber: 22,
        columnNumber: 10
    }, this);
}
}),
"[project]/app/dashboard/leads/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/dashboard/leads/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0792c_p._.js.map