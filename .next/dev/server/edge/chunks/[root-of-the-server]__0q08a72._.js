(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push(["chunks/[root-of-the-server]__0q08a72._.js",
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[project]/src/features/auth/constants.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Auth/RBAC constants — single source of truth.
 *
 * Pure, dependency-free, Edge-safe (imported by middleware). No `process.env`
 * reads, no Node APIs — keep it that way so the Edge bundle stays tiny.
 */ /**
 * Canonical role list. ORDER MATTERS: index ascends with privilege, so the
 * RBAC layer can do hierarchical checks (`ROLE_RANK[role] >= ROLE_RANK[min]`)
 * without a separate mapping. Add new roles here and `UserRole` updates
 * automatically via `typeof ROLES[number]`.
 *
 * The two "sales" roles split the field-operator tier:
 *  - sales_executive         → individual contributor handling leads
 *  - senior_sales_executive  → higher-rank IC; may absorb leads from juniors
 *  - manager                 → owns a branch; routes work to sales tier
 *  - admin                   → platform; routes anything anywhere
 *
 * NOTE on the DB enum: PostgreSQL keeps the legacy `'sales'` value in
 * `user_role` because enum values cannot be safely DROP'd. Existing rows
 * are migrated to `'sales_executive'` (see migration 20260522…) and the
 * app stops emitting the legacy name. JWTs minted before the migration
 * carry `role: 'sales'` and will fail `isUserRole(...)` on verify, forcing
 * the user to log in again — by design.
 */ __turbopack_context__.s([
    "AUTH_COOKIE_NAME",
    ()=>AUTH_COOKIE_NAME,
    "AUTH_ROUTES",
    ()=>AUTH_ROUTES,
    "DEFAULT_ROLE",
    ()=>DEFAULT_ROLE,
    "JWT_AUDIENCE",
    ()=>JWT_AUDIENCE,
    "JWT_EXPIRES_IN",
    ()=>JWT_EXPIRES_IN,
    "JWT_ISSUER",
    ()=>JWT_ISSUER,
    "JWT_MAX_AGE_SECONDS",
    ()=>JWT_MAX_AGE_SECONDS,
    "PROTECTED_EXACT_PATHS",
    ()=>PROTECTED_EXACT_PATHS,
    "PROTECTED_PREFIXES",
    ()=>PROTECTED_PREFIXES,
    "PUBLIC_PATHS",
    ()=>PUBLIC_PATHS,
    "ROLE",
    ()=>ROLE,
    "ROLES",
    ()=>ROLES,
    "ROLE_LABELS",
    ()=>ROLE_LABELS,
    "ROLE_RANK",
    ()=>ROLE_RANK,
    "isSalesRole",
    ()=>isSalesRole
]);
const ROLES = [
    'sales_executive',
    'senior_sales_executive',
    'manager',
    'admin'
];
const ROLE = {
    ADMIN: 'admin',
    MANAGER: 'manager',
    SENIOR_SALES_EXECUTIVE: 'senior_sales_executive',
    SALES_EXECUTIVE: 'sales_executive'
};
const ROLE_RANK = {
    sales_executive: 0,
    senior_sales_executive: 1,
    manager: 2,
    admin: 3
};
const ROLE_LABELS = {
    sales_executive: 'Sales Executive',
    senior_sales_executive: 'Senior Sales Executive',
    manager: 'Manager',
    admin: 'Admin'
};
const DEFAULT_ROLE = ROLE.SALES_EXECUTIVE;
function isSalesRole(role) {
    return role === 'sales_executive' || role === 'senior_sales_executive';
}
const JWT_EXPIRES_IN = '7d';
const JWT_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
const JWT_ISSUER = 'fitclass-crm';
const JWT_AUDIENCE = 'fitclass-crm:web';
const AUTH_COOKIE_NAME = 'fc_session';
const AUTH_ROUTES = {
    /** Public sign-in page. */ login: '/login',
    /** Authenticated landing area (all sub-paths protected). */ dashboard: '/dashboard',
    /** Where to send users after logout. */ afterLogout: '/login',
    /** Where to send users after successful login. */ afterLogin: '/dashboard/leads'
};
const PROTECTED_PREFIXES = [
    '/dashboard',
    '/api'
];
const PROTECTED_EXACT_PATHS = [
    '/'
];
const PUBLIC_PATHS = [
    '/login',
    '/api/auth'
];
}),
"[project]/src/lib/auth/jwt-edge.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "verifyJwtEdge",
    ()=>verifyJwtEdge
]);
/**
 * Edge-runtime JWT verification using `jose`.
 *
 * WHY jose (and NOT jsonwebtoken) IN MIDDLEWARE:
 *  - `jsonwebtoken` depends on Node's built-in `crypto` module, which is NOT
 *    available in the Edge runtime that runs middleware/proxy.
 *  - `jose` is a pure WebCrypto implementation. It runs unchanged on Edge,
 *    Workers, Node, Deno, and the browser.
 *
 * The Node side (route handlers, server actions) keeps using
 * `src/lib/auth/jwt.ts` (jsonwebtoken) so we don't pay an extra dependency on
 * the Node server. The Edge side uses this module. Both verify the SAME
 * tokens with the SAME secret, algorithm (HS256), issuer and audience pins,
 * so tokens minted by one side are accepted by the other.
 *
 * Returns a discriminated result — never throws into middleware logic.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$jwt$2f$verify$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jose/dist/webapi/jwt/verify.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$util$2f$errors$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__errors$3e$__ = __turbopack_context__.i("[project]/node_modules/jose/dist/webapi/util/errors.js [middleware-edge] (ecmascript) <export * as errors>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [middleware-edge] (ecmascript)");
;
;
const ALGORITHM = 'HS256';
function isUserRole(v) {
    return typeof v === 'string' && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["ROLES"].includes(v);
}
async function verifyJwtEdge(token) {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return {
            valid: false,
            error: 'Server misconfiguration: JWT_SECRET missing'
        };
    }
    const key = new TextEncoder().encode(secret);
    try {
        const { payload } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$jwt$2f$verify$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["jwtVerify"])(token, key, {
            algorithms: [
                ALGORITHM
            ],
            issuer: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["JWT_ISSUER"],
            audience: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["JWT_AUDIENCE"]
        });
        // Structurally validate our custom claims so callers get a typed JwtPayload.
        const sub = payload.sub;
        const email = payload.email;
        const role = payload.role;
        if (typeof sub !== 'string' || typeof email !== 'string' || !isUserRole(role)) {
            return {
                valid: false,
                error: 'Token claims failed validation'
            };
        }
        const verified = {
            sub,
            email,
            role,
            iat: payload.iat,
            exp: payload.exp
        };
        return {
            valid: true,
            payload: verified
        };
    } catch (err) {
        const error = err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$util$2f$errors$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__errors$3e$__["errors"].JWTExpired ? 'Token expired' : err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$util$2f$errors$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__errors$3e$__["errors"].JWTClaimValidationFailed ? 'Token claims rejected' : err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$util$2f$errors$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__errors$3e$__["errors"].JWSSignatureVerificationFailed ? 'Token signature invalid' : err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$util$2f$errors$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__errors$3e$__["errors"].JOSEError ? 'Token verification failed' : 'Token verification failed';
        return {
            valid: false,
            error
        };
    }
}
}),
"[project]/middleware.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "middleware",
    ()=>middleware
]);
/**
 * Route-protection middleware — final Phase 2G shape.
 *
 * ── Why this file lives at the project ROOT (not src/) ──────────────────────
 * Next.js only executes middleware whose file sits at the SAME level as the
 * router. This project's App Router is at `./app`, so the active middleware
 * MUST be `./middleware.ts`. A `src/middleware.ts` would be silently ignored.
 *
 * ── Edge runtime ────────────────────────────────────────────────────────────
 * Runs on the Edge. The token verifier uses `jose` (WebCrypto) — see
 * `src/lib/auth/jwt-edge.ts` for why we cannot use `jsonwebtoken` here.
 *
 * ── Why the legacy CRM bypass is gone ───────────────────────────────────────
 * Earlier phases kept an allow-list (`LEGACY_CRM_PUBLIC_PATHS`) so the old
 * top-level CRM at `/` and its data APIs (/api/leads, /api/branches,
 * /api/sheets, /api/transfer) stayed reachable during the migration. In
 * Phase 2G those moved into the authenticated dashboard (`/dashboard/leads`)
 * and the APIs gained server-side `requireSession()` + branch / ownership
 * enforcement. The allow-list is therefore deleted entirely. Today every
 * request takes one of three paths:
 *
 *   1. PUBLIC_PATHS                — `/login` and `/api/auth/*` only
 *   2. PROTECTED_PREFIXES          — `/dashboard/*` + `/api/*`
 *                                    (verified here, double-checked Node-side)
 *   3. Everything else (incl. `/`) — passes through; the route handler /
 *                                    page decides what to do (the root page
 *                                    is a session-aware redirect)
 *
 * The matcher excludes Next.js internals and static assets (anything with a
 * file extension or under `_next`).
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/api/server.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/esm/server/web/spec-extension/response.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$jwt$2d$edge$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/jwt-edge.ts [middleware-edge] (ecmascript)");
;
;
;
// Widen the `as const` literal tuple to `readonly string[]` so the in-runtime
// pathname (a plain string) can be checked with `.includes()`.
const exactProtected = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["PROTECTED_EXACT_PATHS"];
function isProtected(pathname) {
    // Permanent public allow-list — keeps the sign-in flow reachable.
    if (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["PUBLIC_PATHS"].some((p)=>pathname === p || pathname.startsWith(`${p}/`))) {
        return false;
    }
    // Exact-match protected paths (notably `/`) — required for routes that
    // cannot safely be expressed as prefixes. `/` would otherwise either be
    // dropped from the gate (because `'/'` as a prefix means "everything") or
    // require special-casing inline.
    if (exactProtected.includes(pathname)) return true;
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["PROTECTED_PREFIXES"].some((prefix)=>pathname === prefix || pathname.startsWith(`${prefix}/`));
}
function unauthenticated(req, hadToken) {
    const { pathname, search, origin } = req.nextUrl;
    // APIs get a clean JSON 401 (not an HTML redirect).
    if (pathname.startsWith('/api')) {
        const res = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Unauthorized'
        }, {
            status: 401
        });
        if (hadToken) res.cookies.delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["AUTH_COOKIE_NAME"]);
        return res;
    }
    // Pages get redirected to /login, preserving the intended target.
    const loginUrl = new URL(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["AUTH_ROUTES"].login, origin);
    loginUrl.searchParams.set('callbackUrl', `${pathname}${search}`);
    const res = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(loginUrl);
    if (hadToken) res.cookies.delete(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["AUTH_COOKIE_NAME"]);
    return res;
}
async function middleware(req) {
    if (!isProtected(req.nextUrl.pathname)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    const token = req.cookies.get(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["AUTH_COOKIE_NAME"])?.value;
    if (!token) {
        return unauthenticated(req, false);
    }
    const verified = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$jwt$2d$edge$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["verifyJwtEdge"])(token);
    if (!verified.valid) {
        return unauthenticated(req, true); // clear the bad cookie on the way out
    }
    // ── Role available, verified, trustworthy at the Edge ─────────────────────
    // The token signature + iss + aud + exp have been checked. `verified.payload.role`
    // can be used for cheap per-prefix gating WITHOUT a DB round-trip.
    //
    // Authoritative role / is_active / branch checks remain Node-side so they
    // see the user's CURRENT state (the JWT is point-in-time). The split is:
    //
    //   - server components / pages → src/lib/permissions/server.ts
    //                                 (requireRole / requireMinimumRole)
    //   - API route handlers        → src/lib/permissions/api.ts
    //                                 (requireRoleApi / requireMinimumRoleApi)
    //   - branch + assignment       → src/lib/permissions/leads.ts
    //                                 (canViewLeadData / canEditLead / ...)
    //
    // When a hot path needs sub-millisecond gate-out (no Node bounce), add an
    // edge rule HERE sourced from a single route map:
    //
    //   import { ROLE_RANK } from '@/src/features/auth/constants';
    //   const EDGE_RBAC: ReadonlyArray<{ prefix: string; minRank: number }> = [
    //     { prefix: '/dashboard/admin', minRank: ROLE_RANK.admin },
    //   ];
    //   const rule = EDGE_RBAC.find(r => pathname.startsWith(r.prefix));
    //   if (rule && ROLE_RANK[verified.payload.role] < rule.minRank) return forbidden(req);
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$spec$2d$extension$2f$response$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
}
const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.[\\w]+$).*)'
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__0q08a72._.js.map