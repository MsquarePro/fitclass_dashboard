module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/features/auth/constants.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/lib/auth/env.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getServerEnv",
    ()=>getServerEnv
]);
/**
 * Centralised environment-variable validation.
 *
 * SERVER-ONLY. This module reads server secrets (service role key, JWT secret)
 * and must never be imported into client components or Edge middleware.
 *
 * Why a single validated module:
 *  - One place fails loudly (with a precise message) if config is missing,
 *    instead of `undefined` propagating into crypto/db calls and producing
 *    confusing runtime errors deep in the stack.
 *  - Downstream code consumes a strongly-typed, guaranteed-present object —
 *    no `process.env.X!` non-null assertions, no `any`.
 *  - Validation runs once at module load (first import), then memoised.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z>");
;
const envSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    // Public — also available client-side, validated here for server use.
    NEXT_PUBLIC_SUPABASE_URL: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].url('NEXT_PUBLIC_SUPABASE_URL must be a valid URL (https://<project>.supabase.co)'),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'NEXT_PUBLIC_SUPABASE_ANON_KEY is required'),
    // Server-only secrets.
    SUPABASE_SERVICE_ROLE_KEY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'SUPABASE_SERVICE_ROLE_KEY is required (server-only, bypasses RLS)'),
    JWT_SECRET: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(32, 'JWT_SECRET must be at least 32 characters of high-entropy randomness')
});
let cached = null;
function getServerEnv() {
    if (cached) return cached;
    const parsed = envSchema.safeParse({
        NEXT_PUBLIC_SUPABASE_URL: ("TURBOPACK compile-time value", "https://pslezkwqefwcenskvcjo.supabase.co"),
        NEXT_PUBLIC_SUPABASE_ANON_KEY: ("TURBOPACK compile-time value", "sb_publishable_ah-Gn5blBmOaUqy30VHisg_4m9DraS-"),
        SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
        JWT_SECRET: process.env.JWT_SECRET
    });
    if (!parsed.success) {
        const issues = parsed.error.issues.map((i)=>`  • ${i.path.join('.') || '(root)'}: ${i.message}`).join('\n');
        throw new Error(`[env] Invalid or missing environment variables:\n${issues}\n` + `Copy .env.local.example to .env.local and fill in the values.`);
    }
    cached = parsed.data;
    return cached;
}
}),
"[project]/src/lib/auth/jwt.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "signJwt",
    ()=>signJwt,
    "verifyJwt",
    ()=>verifyJwt
]);
/**
 * JWT signing & verification.
 *
 * SERVER-ONLY (uses Node `crypto` via `jsonwebtoken` + the JWT secret). Do NOT
 * import this from Edge middleware — the Edge runtime lacks the Node crypto
 * `jsonwebtoken` depends on. The middleware deliberately does only a *presence*
 * check; cryptographic verification happens here on the Node server (route
 * handlers / server actions), and a future Edge-native verify (jose) can be
 * added alongside without changing this API.
 *
 * Why JWT (vs server-side session store):
 *  - Stateless: no session table round-trip on every request → scales
 *    horizontally on Vercel with zero shared infra.
 *  - Self-describing: role + identity travel in the signed token, so the
 *    future RBAC middleware can authorise from the token alone.
 *  - Revisitable: if revocation is later required, a short-lived access token
 *    + refresh/rotation can be layered on without changing call sites.
 *
 * Security defaults:
 *  - Algorithm pinned to HS256 on BOTH sign and verify (blocks `alg=none`
 *    and algorithm-confusion attacks).
 *  - Issuer + audience claims pinned and checked.
 *  - Expiry always set.
 *  - Verification never throws into business logic — returns a typed result.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jsonwebtoken/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/env.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [app-route] (ecmascript)");
;
;
;
const ALGORITHM = 'HS256';
const baseSignOptions = {
    algorithm: ALGORITHM,
    expiresIn: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["JWT_EXPIRES_IN"],
    issuer: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["JWT_ISSUER"],
    audience: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["JWT_AUDIENCE"]
};
const baseVerifyOptions = {
    algorithms: [
        ALGORITHM
    ],
    issuer: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["JWT_ISSUER"],
    audience: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["JWT_AUDIENCE"]
};
function isUserRole(value) {
    return typeof value === 'string' && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ROLES"].includes(value);
}
function signJwt(claims) {
    const { JWT_SECRET } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getServerEnv"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].sign({
        email: claims.email,
        role: claims.role
    }, JWT_SECRET, {
        ...baseSignOptions,
        subject: claims.sub
    });
}
function verifyJwt(token) {
    const { JWT_SECRET } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getServerEnv"])();
    try {
        const decoded = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].verify(token, JWT_SECRET, baseVerifyOptions);
        if (typeof decoded === 'string') {
            return {
                valid: false,
                error: 'Malformed token payload'
            };
        }
        const d = decoded;
        if (typeof d.sub !== 'string' || typeof d.email !== 'string' || !isUserRole(d.role)) {
            return {
                valid: false,
                error: 'Token claims failed validation'
            };
        }
        return {
            valid: true,
            payload: {
                sub: d.sub,
                email: d.email,
                role: d.role,
                iat: d.iat,
                exp: d.exp
            }
        };
    } catch (err) {
        const error = err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].TokenExpiredError ? 'Token expired' : err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].JsonWebTokenError ? 'Invalid token' : 'Token verification failed';
        return {
            valid: false,
            error
        };
    }
}
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[project]/src/lib/db/supabase.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "supabaseAdmin",
    ()=>supabaseAdmin
]);
/**
 * Server-side Supabase admin client (singleton).
 *
 * SERVER-ONLY. Uses the SERVICE ROLE key, which bypasses every Row Level
 * Security policy and has unrestricted read/write to the entire database.
 * It must NEVER reach the browser bundle:
 *  - it is not prefixed with NEXT_PUBLIC_
 *  - it is only ever imported from server code (route handlers, server
 *    actions, server components) — never from `'use client'` files
 *  - a runtime guard below throws if this module is somehow evaluated in a
 *    browser context (defence in depth)
 *
 * Singleton rationale: `createClient` is cheap but Next.js can re-evaluate
 * modules per request in dev/HMR. Memoising on `globalThis` keeps a single
 * client across hot reloads and avoids leaking connections/listeners.
 *
 * Future scalability:
 *  - When DB tables land, generate types with `supabase gen types typescript`
 *    and parameterise `createClient<Database>` for end-to-end type safety.
 *  - A separate request-scoped anon/SSR client (cookie-aware) can be added
 *    alongside this admin client without changing call sites.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ws$2f$wrapper$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/ws/wrapper.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ws$2f$lib$2f$websocket$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__WebSocket$3e$__ = __turbopack_context__.i("[project]/node_modules/ws/lib/websocket.js [app-route] (ecmascript) <export default as WebSocket>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/env.ts [app-route] (ecmascript)");
;
;
;
const wsTransport = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ws$2f$lib$2f$websocket$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__default__as__WebSocket$3e$__["WebSocket"];
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
// Memoise across dev hot-reloads without polluting the public global type.
const globalForSupabase = globalThis;
/**
 * supabase-js expects the PROJECT ORIGIN (https://<ref>.supabase.co) and
 * appends `/rest/v1`, `/auth/v1`, etc. itself. If the env value includes a
 * path (e.g. someone pasted the full `/rest/v1/` REST URL) or a trailing
 * slash, the client produces a doubled/invalid path and PostgREST rejects it
 * with "Invalid path specified in request URL". Normalising to `.origin`
 * makes the client tolerant of either form.
 */ function toProjectOrigin(rawUrl) {
    return new URL(rawUrl).origin;
}
function createAdminClient() {
    const env = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getServerEnv"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(toProjectOrigin(env.NEXT_PUBLIC_SUPABASE_URL), env.SUPABASE_SERVICE_ROLE_KEY, {
        auth: {
            // No browser session persistence — this is a stateless server client.
            autoRefreshToken: false,
            persistSession: false
        },
        realtime: {
            // Supply Node's `ws` so the eagerly-constructed RealtimeClient has a
            // WebSocket implementation on Node.js 20 (no global WebSocket there).
            // Harmless on Node 22+/browser since we never open a channel.
            transport: wsTransport
        }
    });
}
const supabaseAdmin = globalForSupabase.__supabaseAdmin ?? createAdminClient();
if ("TURBOPACK compile-time truthy", 1) {
    globalForSupabase.__supabaseAdmin = supabaseAdmin;
}
}),
"[project]/src/lib/db/errors.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Standardised database error handling.
 *
 * SERVER-ONLY. Wraps the loosely-typed Supabase/PostgREST error shape into a
 * single typed `DatabaseError` with a stable `kind` discriminant, so callers
 * branch on intent ("unique violation", "not found") instead of pg codes
 * scattered across the codebase. Never leaks raw SQL/driver detail to clients.
 */ __turbopack_context__.s([
    "DatabaseError",
    ()=>DatabaseError,
    "fromPostgrestError",
    ()=>fromPostgrestError,
    "isDatabaseError",
    ()=>isDatabaseError,
    "notFound",
    ()=>notFound
]);
class DatabaseError extends Error {
    kind;
    /** Raw pg SQLSTATE code when available — for server logs only. */ code;
    constructor(kind, message, code = null){
        super(message);
        this.name = 'DatabaseError';
        this.kind = kind;
        this.code = code;
    }
}
function kindFromPgCode(code) {
    switch(code){
        case '23505':
            return 'unique_violation';
        case '23503':
            return 'foreign_key_violation';
        default:
            return 'unknown';
    }
}
function fromPostgrestError(error) {
    const kind = kindFromPgCode(error.code);
    // Keep the human message generic; details stay in server logs via `code`.
    const message = kind === 'unique_violation' ? 'A record with these unique values already exists' : kind === 'foreign_key_violation' ? 'Referenced record does not exist' : error.message || 'Database operation failed';
    return new DatabaseError(kind, message, error.code ?? null);
}
function notFound(entity) {
    return new DatabaseError('not_found', `${entity} not found`);
}
function isDatabaseError(err) {
    return err instanceof DatabaseError;
}
}),
"[project]/src/features/users/queries.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "countActiveAdmins",
    ()=>countActiveAdmins,
    "getUserByEmail",
    ()=>getUserByEmail,
    "getUserById",
    ()=>getUserById,
    "listUsers",
    ()=>listUsers
]);
/**
 * User READ layer.
 *
 * SERVER-ONLY. Every call goes through `supabaseAdmin` (service role) — these
 * tables are RLS deny-by-default, so only the server can read them. Functions
 * return raw `DatabaseUser` rows; callers decide whether to serialise to a
 * safe shape (see serializers.ts). Errors are normalised via DatabaseError so
 * the rest of the app never sees a PostgrestError.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/supabase.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/errors.ts [app-route] (ecmascript)");
;
;
const USERS_TABLE = 'users';
// The shared client is intentionally untyped (no generated Database generic
// yet). We assert the row shape at this single data-access boundary so the
// rest of the app stays fully typed without `any`. When `supabase gen types`
// is introduced, these casts can be removed wholesale.
function asUser(row) {
    return row;
}
function asUsers(rows) {
    return rows ?? [];
}
async function getUserByEmail(email) {
    const normalised = email.trim().toLowerCase();
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(USERS_TABLE).select('*').eq('email', normalised).maybeSingle();
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return data ? asUser(data) : null;
}
async function getUserById(id) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(USERS_TABLE).select('*').eq('id', id).maybeSingle();
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return data ? asUser(data) : null;
}
async function listUsers() {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(USERS_TABLE).select('*').order('created_at', {
        ascending: false
    });
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return asUsers(data);
}
async function countActiveAdmins() {
    const { count, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(USERS_TABLE).select('id', {
        count: 'exact',
        head: true
    }).eq('role', 'admin').eq('is_active', true);
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return count ?? 0;
}
}),
"[project]/src/features/users/serializers.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Row → safe-shape translation.
 *
 * The ONLY sanctioned bridge from a stored `DatabaseUser` (contains
 * password_hash) to an app-facing `SessionUser` (no secrets). Centralising
 * this means a password hash can never accidentally be serialised into a JWT,
 * API response, or log line — call sites physically cannot see the hash field
 * once they go through here.
 */ __turbopack_context__.s([
    "toSessionUser",
    ()=>toSessionUser,
    "toSessionUsers",
    ()=>toSessionUsers
]);
function toSessionUser(row) {
    return {
        id: row.id,
        email: row.email,
        role: row.role,
        name: row.name,
        allowed_branches: row.allowed_branches,
        is_active: row.is_active
    };
}
function toSessionUsers(rows) {
    return rows.map(toSessionUser);
}
}),
"[project]/src/lib/auth/session.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSessionFromRequest",
    ()=>getSessionFromRequest,
    "getSessionToken",
    ()=>getSessionToken,
    "requireSession",
    ()=>requireSession
]);
/**
 * Node-side session helpers for route handlers and server components.
 *
 * Uses the Node JWT verifier (`src/lib/auth/jwt.ts`) — middleware has its own
 * Edge-safe verifier (`jwt-edge.ts`). Both validate the same tokens; they
 * just run on different runtimes.
 *
 * WHY THE USER IS REVALIDATED FROM THE DATABASE:
 *  A JWT carries `role` and `sub` claims that are TRUE AS OF SIGNING. If an
 *  admin disables a user (`is_active = false`) or changes their role between
 *  sign-in and now, the token still says otherwise. Re-reading `users` here
 *  means deactivations/role changes take effect within at most one request
 *  cycle (or instantly for /me) — no token revocation list needed for the
 *  common cases. The DB hit is acceptable for protected endpoints; a lighter
 *  token-only fast-path (`getJwtPayload`) can be layered on later if a hot
 *  path proves the cost matters.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$jwt$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/jwt.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$queries$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/users/queries.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$serializers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/users/serializers.ts [app-route] (ecmascript)");
;
;
;
;
;
;
async function getSessionToken() {
    const store = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    return store.get(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AUTH_COOKIE_NAME"])?.value ?? null;
}
async function getSessionFromRequest() {
    const token = await getSessionToken();
    if (!token) return null;
    const verified = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$jwt$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["verifyJwt"])(token);
    if (!verified.valid) return null;
    const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$queries$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getUserById"])(verified.payload.sub);
    if (!user || !user.is_active) return null;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$serializers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toSessionUser"])(user);
}
async function requireSession() {
    const session = await getSessionFromRequest();
    if (!session) {
        return {
            ok: false,
            response: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Unauthorized'
            }, {
                status: 401
            })
        };
    }
    return {
        ok: true,
        session
    };
}
}),
"[project]/src/lib/permissions/index.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [app-route] (ecmascript)");
;
;
function hasRole(user, role) {
    return !!user && user.role === role;
}
function hasMinimumRole(user, min) {
    if (!user) return false;
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ROLE_RANK"][user.role] >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ROLE_RANK"][min];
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
"[project]/src/lib/permissions/api.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "requireMinimumRoleApi",
    ()=>requireMinimumRoleApi,
    "requireRoleApi",
    ()=>requireRoleApi
]);
/**
 * Authorization gates for ROUTE HANDLERS.
 *
 * Split from `./server.ts` because pages and APIs need different failure
 * behaviour:
 *  - Pages → `redirect()` (next/navigation) so the user lands on /login or
 *    /dashboard with no flash of unauthorised content.
 *  - APIs  → typed JSON responses (`401` / `403`) so `fetch()` callers get a
 *    clean error contract, not an HTML page.
 *
 * Composition pattern:
 *
 *   const gate = await requireRoleApi('admin');
 *   if (!gate.ok) return gate.response;
 *   // gate.session is a verified, role-checked SessionUser
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/session.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/permissions/index.ts [app-route] (ecmascript) <locals>");
;
;
;
function forbidden() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: 'Forbidden'
    }, {
        status: 403
    });
}
async function requireRoleApi(role) {
    const gate = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireSession"])();
    if (!gate.ok) return gate;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hasRole"])(gate.session, role)) {
        return {
            ok: false,
            response: forbidden()
        };
    }
    return gate;
}
async function requireMinimumRoleApi(min) {
    const gate = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireSession"])();
    if (!gate.ok) return gate;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["hasMinimumRole"])(gate.session, min)) {
        return {
            ok: false,
            response: forbidden()
        };
    }
    return gate;
}
}),
"[project]/src/lib/permissions/branches.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Branch-scope permission helpers.
 *
 * The CRM uses Google Sheets tab names as branch identifiers (e.g. "Indiranagar",
 * "HSR Layout"). Each non-admin user can be scoped to one or more of these
 * branches via `users.allowed_branches`. Admins are unrestricted.
 *
 * This module is FOUNDATION-ONLY in Phase 2E. The legacy CRM routes do NOT
 * call these helpers yet (they'd break existing sessions whose users have
 * empty allowed_branches lists that the UI interprets as "unrestricted").
 * The wire-in plan is in src/lib/permissions/assignments.ts and at the
 * marked seams inside the legacy route handlers.
 *
 * Empty `allowed_branches` is treated as UNRESTRICTED (legacy compatibility).
 * Once a branch is added to a user's list, exclusion kicks in.
 */ __turbopack_context__.s([
    "BranchAccessError",
    ()=>BranchAccessError,
    "assertBranchAccess",
    ()=>assertBranchAccess,
    "canAccessLeadBranch",
    ()=>canAccessLeadBranch,
    "filterAllowedBranches",
    ()=>filterAllowedBranches
]);
function filterAllowedBranches(user, branches) {
    if (!user) return [];
    if (user.role === 'admin') return [
        ...branches
    ];
    if (user.allowed_branches.length === 0) return [
        ...branches
    ]; // legacy unrestricted
    const allowed = new Set(user.allowed_branches);
    return branches.filter((b)=>allowed.has(b));
}
function canAccessLeadBranch(user, branch) {
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (user.allowed_branches.length === 0) return true; // legacy unrestricted
    return user.allowed_branches.includes(branch);
}
class BranchAccessError extends Error {
    branch;
    constructor(branch){
        super(`Access to branch "${branch}" denied`);
        this.name = 'BranchAccessError';
        this.branch = branch;
    }
}
function assertBranchAccess(user, branch) {
    if (!canAccessLeadBranch(user, branch)) {
        throw new BranchAccessError(branch);
    }
}
}),
"[project]/src/lib/permissions/leads.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Lead-level permissions — the PUBLIC API for everything that asks
 * "can this user do X to this lead?". Builds on the lower-level matrix
 * in `./assignments.ts` and the branch scopes in `./branches.ts`.
 *
 * ── Why backend filtering is MANDATORY ──────────────────────────────────────
 *  Frontend filtering ALONE leaks rows. Anything the server sends can be
 *  inspected: DevTools, curl, a stale cached response, a paginating UI
 *  scrolling past a hidden row. The server is the only place that knows
 *  with certainty what each user is allowed to see — so the server is the
 *  only place that decides what to return.
 *
 * ── Why assignment ownership is enforced server-side ────────────────────────
 *  An assignment is the contract between a sales user and the leads they
 *  are responsible for. If the client decided who saw what, a sales user
 *  could query an arbitrary `assigned_to` filter and exfiltrate the entire
 *  org's pipeline. By gating on the SERVER with the verified `session.id`
 *  there is no such surface.
 *
 * Each helper is pure and synchronous — feed it the SessionUser and the
 * lead's contextual facts (branch + current assignee id) and it returns
 * a boolean. No I/O, safe to call inside `.filter(...)` over a large list.
 */ __turbopack_context__.s([
    "canAssignLeadWithinBranch",
    ()=>canAssignLeadWithinBranch,
    "canEditLead",
    ()=>canEditLead,
    "canTransferLead",
    ()=>canTransferLead,
    "canViewLeadData",
    ()=>canViewLeadData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/permissions/branches.ts [app-route] (ecmascript)");
;
function isOwner(user, lead) {
    return !!lead.assignedToUserId && lead.assignedToUserId === user.id;
}
function canViewLeadData(user, lead) {
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessLeadBranch"])(user, lead.branch)) return false;
    if (user.role === 'manager' || user.role === 'senior_sales_executive') {
        return true;
    }
    if (user.role === 'sales_executive') return isOwner(user, lead);
    return false;
}
function canEditLead(user, lead) {
    return canViewLeadData(user, lead);
}
function canTransferLead(user, lead, targetBranch) {
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (user.role !== 'manager') return false;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessLeadBranch"])(user, lead.branch) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessLeadBranch"])(user, targetBranch);
}
function canAssignLeadWithinBranch(user, lead) {
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (user.role === 'manager' || user.role === 'senior_sales_executive') {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessLeadBranch"])(user, lead.branch);
    }
    return false;
}
}),
"[project]/src/lib/permissions/assignments.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Assignment-based lead permissions.
 *
 * Composes role + branch scope + ownership. Foundation only — Phase 2E does
 * NOT wire these into the legacy CRM data routes. The matrix is:
 *
 *                 view                       modify                     assign
 *   admin         all                        all                        all
 *   manager       in-branch                  in-branch                  in-branch
 *   sales         in-branch AND owner        in-branch AND owner        ✗
 *
 * "owner" means `assignment.assigned_to === user.id`. Unassigned leads are
 * visible/modifiable by admin and by managers in the branch — sales sees
 * only what is explicitly theirs.
 *
 * `LeadContext` is intentionally minimal — pass whatever you have. The
 * Sheets engine doesn't know about assignments today; once /api/leads joins
 * the assignments table (Phase 2E+), populate `assignedToUserId` from there.
 */ __turbopack_context__.s([
    "canAssignLead",
    ()=>canAssignLead,
    "canAssignLeadToBranch",
    ()=>canAssignLeadToBranch,
    "canAssignToUser",
    ()=>canAssignToUser,
    "canModifyLead",
    ()=>canModifyLead,
    "canViewLead",
    ()=>canViewLead
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/permissions/branches.ts [app-route] (ecmascript)");
;
function isOwner(user, lead) {
    return !!lead.assignedToUserId && lead.assignedToUserId === user.id;
}
function canViewLead(user, lead) {
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessLeadBranch"])(user, lead.branch)) return false;
    if (user.role === 'manager' || user.role === 'senior_sales_executive') {
        return true;
    }
    if (user.role === 'sales_executive') return isOwner(user, lead);
    return false;
}
function canModifyLead(user, lead) {
    // Same surface area as view today; split kept so future rules (e.g. a
    // "read-only" role) only change one helper.
    return canViewLead(user, lead);
}
function canAssignLead(user, lead) {
    if (!user) return false;
    // Phase 2W: admin, manager, SSE can all assign — SE cannot. Manager and
    // SSE are scoped to branches they can access; admin is unrestricted.
    if (user.role === 'admin') return true;
    if (user.role === 'manager' || user.role === 'senior_sales_executive') {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessLeadBranch"])(user, lead.branch);
    }
    return false;
}
function canAssignToUser(actorRole, targetRole, actorId, targetUserId) {
    if (targetRole === 'admin') return false;
    if (actorId === targetUserId) return false;
    if (actorRole === 'admin') return true; // any non-admin
    if (actorRole === 'manager') {
        return targetRole === 'senior_sales_executive' || targetRole === 'sales_executive';
    }
    if (actorRole === 'senior_sales_executive') {
        return targetRole === 'sales_executive';
    }
    return false;
}
function canAssignLeadToBranch(assignee, leadBranch) {
    if (assignee.allowed_branches.length === 0) return true;
    return assignee.allowed_branches.includes(leadBranch);
}
}),
"[project]/app/api/users/assignable/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
/**
 * GET /api/users/assignable?branch=<branch>
 *
 * Returns the users the CURRENT actor is allowed to assign a lead to,
 * within the given branch. Powers the inline assignment picker on the
 * leads table — keeping the candidate query close to the row that needs
 * it instead of pre-loading every assignee for every branch.
 *
 * ── Authorization (server-authoritative, matches POST /api/assignments) ────
 *  1. `requireMinimumRoleApi('senior_sales_executive')` — lowest role with
 *     any assign authority. Sales Executives are rejected up front.
 *  2. `canAssignLeadWithinBranch(actor, { branch })` — actor must have
 *     branch authority. Returning the candidate list for a branch the
 *     actor can't act in would be misleading (the eventual POST would
 *     403); return 403 here instead.
 *  3. Per-candidate filter:
 *       a. `u.is_active` — never offer inactive users.
 *       b. `canAssignToUser(actor.role, u.role)` — admin→anyone,
 *          manager→sales tier, SSE→sales_executive only.
 *       c. branch overlap (admin actor skips this) — the target must
 *          share the branch (or be unrestricted) so an assignment is
 *          actually actionable for them.
 *
 *  This is the SAME predicate stack the POST /api/assignments handler
 *  applies before accepting an assignment, so a candidate returned here
 *  is guaranteed to be acceptable to the write API. The UI never trusts
 *  this; the write API re-checks.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$api$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/permissions/api.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$leads$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/permissions/leads.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$assignments$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/permissions/assignments.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$queries$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/users/queries.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$serializers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/users/serializers.ts [app-route] (ecmascript)");
;
;
;
;
;
;
const dynamic = 'force-dynamic';
async function GET(req) {
    const gate = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$api$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireMinimumRoleApi"])('senior_sales_executive');
    if (!gate.ok) return gate.response;
    const actor = gate.session;
    const branch = req.nextUrl.searchParams.get('branch');
    if (!branch) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'branch param is required'
        }, {
            status: 400
        });
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$leads$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAssignLeadWithinBranch"])(actor, {
        branch
    })) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Forbidden'
        }, {
            status: 403
        });
    }
    // ── BRANCH INTEGRITY (Phase 2K) ─────────────────────────────────────────
    // The previous version short-circuited `actor.role === 'admin'` to return
    // every active user regardless of branch scope. That let admins create
    // ghost assignments — a lead in branch "Sec 83" assigned to a user with
    // no "Sec 83" scope, who then couldn't see the lead they "owned".
    //
    // `canAssignLeadToBranch` enforces the rule uniformly (admin included).
    // Empty allowed_branches still means "unrestricted" — so an unrestricted
    // user shows up for every branch. The same predicate runs server-side in
    // POST /api/assignments, so a crafted POST that ignores this filter is
    // rejected with 403 regardless.
    // Picker candidates: same predicate stack the write API enforces, so a
    // candidate returned here is guaranteed acceptable to POST /api/assignments.
    //  - canAssignToUser  → role routing + admin-target ban + self-assign ban
    //  - canAssignLeadToBranch → assignee branch integrity (Phase 2K)
    const rows = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$queries$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listUsers"])()).filter((u)=>u.is_active);
    const candidates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$serializers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toSessionUsers"])(rows).filter((u)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$assignments$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAssignToUser"])(actor.role, u.role, actor.id, u.id) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$assignments$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAssignLeadToBranch"])(u, branch));
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        users: candidates
    }, {
        status: 200
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0d22uw7._.js.map