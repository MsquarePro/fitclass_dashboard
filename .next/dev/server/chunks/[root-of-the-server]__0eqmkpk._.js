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
"[project]/src/lib/validations/auth.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createUserSchema",
    ()=>createUserSchema,
    "loginSchema",
    ()=>loginSchema
]);
/**
 * Zod validation schemas for auth inputs.
 *
 * Single source of truth for "what valid input looks like" — reused by the
 * future login/create-user endpoints AND inferable into TS types so request
 * handlers never hand-roll validation or drift from the type layer.
 *
 * Edge/runtime-agnostic (zod only) — safe to import anywhere.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [app-route] (ecmascript)");
;
;
const loginSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].email('Enter a valid email address').trim().toLowerCase(),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'Password is required').max(128, 'Password is too long')
});
const createUserSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].email('Enter a valid email address').trim().toLowerCase(),
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().trim().min(1, 'Name is required').max(120, 'Name is too long'),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(10, 'Password must be at least 10 characters').max(128, 'Password is too long').regex(/[a-z]/, 'Password must include a lowercase letter').regex(/[A-Z]/, 'Password must include an uppercase letter').regex(/\d/, 'Password must include a number'),
    role: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ROLES"])
});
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
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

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
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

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
"[project]/src/lib/auth/password.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "comparePassword",
    ()=>comparePassword,
    "hashPassword",
    ()=>hashPassword
]);
/**
 * Password hashing & verification.
 *
 * SERVER-ONLY. Never call these from client code — raw passwords must never
 * leave the server boundary, and the hashing cost would block the UI thread.
 *
 * Why hashing (and never plaintext):
 *  - A database leak must not expose usable credentials. Storing plaintext (or
 *    reversible encryption) means one breach compromises every account and,
 *    given password reuse, accounts on other systems too.
 *  - bcrypt is a deliberately *slow*, salted, adaptive hash. The per-hash salt
 *    defeats rainbow tables; the tunable cost factor lets us scale difficulty
 *    as hardware gets faster.
 *
 * Cost factor (salt rounds): 12 is the current sensible default — strong
 * against offline brute force while keeping server login latency acceptable
 * (~tens of ms). Bump it over time as CPUs get faster; existing hashes remain
 * verifiable because the cost is encoded in the hash string itself.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/bcryptjs/index.js [app-route] (ecmascript)");
;
const SALT_ROUNDS = 12;
async function hashPassword(plain) {
    if (!plain) {
        throw new Error('[password] Cannot hash an empty password');
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].hash(plain, SALT_ROUNDS);
}
async function comparePassword(plain, hash) {
    if (!plain || !hash) return false;
    try {
        return await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].compare(plain, hash);
    } catch  {
        return false;
    }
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
"[project]/src/lib/auth/cookies.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearedSessionCookie",
    ()=>clearedSessionCookie,
    "sessionCookieFor",
    ()=>sessionCookieFor
]);
/**
 * Session-cookie options — centralised so every set/clear site uses identical
 * security flags. If a flag changes, change it here and everywhere updates.
 *
 * WHY HTTP-ONLY:
 *  - JavaScript on the page (including any XSS payload) cannot read or
 *    exfiltrate an HTTP-only cookie. The session never lives in
 *    localStorage / sessionStorage / a JS variable — only in this cookie,
 *    which is attached to requests by the browser automatically.
 *
 * WHY SAME-SITE LAX:
 *  - Blocks CSRF on cross-site POST/PUT/DELETE while still letting normal
 *    top-level navigations (links, redirects from the OAuth-style login flow)
 *    carry the cookie. `strict` would break our post-login redirect UX.
 *
 * WHY SECURE ONLY IN PRODUCTION:
 *  - `secure: true` requires HTTPS. Local dev runs on http://localhost where
 *    a secure cookie would never be sent, locking out development. Production
 *    on Vercel is always HTTPS, so we flip it on there.
 *
 * The shape is intentionally a plain object so it works with BOTH
 * `NextResponse.cookies.set(opts)` (route handlers) and
 * `(await cookies()).set(opts)` (server components/actions).
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [app-route] (ecmascript)");
;
;
function sessionCookieFor(token) {
    return {
        name: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AUTH_COOKIE_NAME"],
        value: token,
        httpOnly: true,
        sameSite: 'lax',
        secure: ("TURBOPACK compile-time value", "development") === 'production',
        path: '/',
        maxAge: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["JWT_MAX_AGE_SECONDS"]
    };
}
function clearedSessionCookie() {
    return {
        name: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AUTH_COOKIE_NAME"],
        value: '',
        httpOnly: true,
        sameSite: 'lax',
        secure: ("TURBOPACK compile-time value", "development") === 'production',
        path: '/',
        maxAge: 0
    };
}
}),
"[project]/src/features/activities/mutations.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "logAssignmentCreated",
    ()=>logAssignmentCreated,
    "logAssignmentReassigned",
    ()=>logAssignmentReassigned,
    "logAssignmentRemoved",
    ()=>logAssignmentRemoved,
    "logLeadTransferred",
    ()=>logLeadTransferred,
    "logLoginFailure",
    ()=>logLoginFailure,
    "logLoginSuccess",
    ()=>logLoginSuccess,
    "logLogout",
    ()=>logLogout,
    "logPrivilegeDeniedAttempt",
    ()=>logPrivilegeDeniedAttempt,
    "logRoleChanged",
    ()=>logRoleChanged,
    "logStatusChange",
    ()=>logStatusChange,
    "logUserCreated",
    ()=>logUserCreated,
    "logUserDeactivated",
    ()=>logUserDeactivated,
    "logUserPasswordReset",
    ()=>logUserPasswordReset,
    "logUserReactivated",
    ()=>logUserReactivated,
    "logUserUpdated",
    ()=>logUserUpdated,
    "sanitizeUserForAudit",
    ()=>sanitizeUserForAudit
]);
/**
 * Audit-log writes.
 *
 * ── Why audit logging is an ISOLATED layer ──────────────────────────────────
 * Auditing is observability, not business logic. It must NEVER fail the
 * business operation it is observing. Every public helper here therefore
 * catches its own errors and logs to stderr instead of propagating —
 * "the audit row didn't land" is an operational problem, "we lost a customer
 * because audit was down" is a business catastrophe.
 *
 * ── Non-blocking pattern ────────────────────────────────────────────────────
 * The helpers are `async` and return `Promise<void>`. Callers can `await`
 * them when ordering matters (e.g. log BEFORE returning a response so the
 * row exists when an admin queries it), but can also fire-and-forget with
 * `void log...()` because the helper swallows errors. There is no `throw`
 * path that can ever surface inside a business handler.
 *
 * ── Where rows come from ────────────────────────────────────────────────────
 * Wrappers (`logLoginSuccess`, `logUserCreated`, ...) encode the right shape
 * for each event — handlers shouldn't hand-roll inserts. New event types are
 * added in `./types.ts` first; mutations.ts gains a one-line wrapper.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/supabase.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/errors.ts [app-route] (ecmascript)");
;
;
const ACTIVITIES_TABLE = 'activities';
async function insertActivity(row) {
    const { error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(ACTIVITIES_TABLE).insert(row);
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
}
function safeLog(scope, err) {
    const message = err instanceof Error ? err.message : String(err);
    // Audit-write failures go to server logs only — never propagated to the
    // caller. Operators see this in their log aggregator.
    console.warn(`[activities:${scope}] audit write failed: ${message}`);
}
async function log(action, params = {}) {
    try {
        await insertActivity({
            action_type: action,
            performed_by: params.performedBy ?? null,
            subject_user_id: params.subjectUserId ?? null,
            lead_id: params.leadId ?? null,
            old_value: params.oldValue ?? null,
            new_value: params.newValue ?? null
        });
    } catch (err) {
        safeLog(action, err);
    }
}
function logLoginSuccess(userId) {
    return log('login_success', {
        performedBy: userId,
        subjectUserId: userId
    });
}
function logLoginFailure(attemptedEmail, reason, knownUserId) {
    return log('login_failure', {
        performedBy: knownUserId ?? null,
        subjectUserId: knownUserId ?? null,
        newValue: {
            attempted_email: attemptedEmail.trim().toLowerCase(),
            reason
        }
    });
}
function logLogout(userId) {
    return log('logout', {
        performedBy: userId,
        subjectUserId: userId
    });
}
function sanitizeUserForAudit(user) {
    return {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        allowed_branches: [
            ...user.allowed_branches
        ],
        is_active: user.is_active
    };
}
// The snapshots are JSON-safe by construction (only primitive fields +
// string[]) but TypeScript can't prove that an `interface` satisfies the
// recursive index-signature in JsonValue. Cast at this boundary only.
const asJson = (v)=>v;
function logUserCreated(actorId, target) {
    return log('user_created', {
        performedBy: actorId,
        subjectUserId: target.id,
        newValue: asJson(target)
    });
}
function logUserUpdated(actorId, before, after) {
    return log('user_updated', {
        performedBy: actorId,
        subjectUserId: after.id,
        oldValue: asJson(before),
        newValue: asJson(after)
    });
}
function logUserDeactivated(actorId, targetId) {
    return log('user_deactivated', {
        performedBy: actorId,
        subjectUserId: targetId
    });
}
function logUserReactivated(actorId, targetId) {
    return log('user_reactivated', {
        performedBy: actorId,
        subjectUserId: targetId
    });
}
function logUserPasswordReset(actorId, targetId) {
    return log('user_password_reset', {
        performedBy: actorId,
        subjectUserId: targetId
    });
}
function logRoleChanged(actorId, targetId, oldRole, newRole) {
    return log('role_changed', {
        performedBy: actorId,
        subjectUserId: targetId,
        oldValue: {
            role: oldRole
        },
        newValue: {
            role: newRole
        }
    });
}
function logPrivilegeDeniedAttempt(actorId, attemptedAction, details) {
    return log('privilege_denied_attempt', {
        performedBy: actorId,
        newValue: {
            action: attemptedAction,
            details
        }
    });
}
function logAssignmentCreated(actorId, leadId, details) {
    return log('assignment_created', {
        performedBy: actorId,
        leadId,
        newValue: details
    });
}
function logAssignmentReassigned(actorId, leadId, before, after) {
    return log('assignment_reassigned', {
        performedBy: actorId,
        leadId,
        oldValue: before,
        newValue: after
    });
}
function logAssignmentRemoved(actorId, leadId, details) {
    return log('assignment_removed', {
        performedBy: actorId,
        leadId,
        oldValue: details
    });
}
function logStatusChange(actorId, leadId, before, after) {
    return log('status_change', {
        performedBy: actorId,
        leadId,
        oldValue: before,
        newValue: after
    });
}
function logLeadTransferred(actorId, leadId, fromBranch, toBranch) {
    return log('lead_transferred', {
        performedBy: actorId,
        leadId,
        oldValue: {
            branch: fromBranch
        },
        newValue: {
            branch: toBranch
        }
    });
} // NOTE: the `sheet_assigned` / `sheet_unassigned` action strings remain in
 // ACTIVITY_ACTIONS (see ./types.ts) for HISTORICAL audit-log compatibility —
 // any rows written before the Sheets surface was retired will still parse
 // cleanly. The helpers themselves were removed because nothing in the app
 // emits these events anymore.
}),
"[project]/app/api/auth/login/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
/**
 * POST /api/auth/login
 *
 * Validate credentials, mint a JWT, set the HTTP-only session cookie.
 *
 * Security notes:
 *  - Single generic "Invalid email or password" message for ALL failure modes
 *    (bad JSON, unknown email, wrong password, inactive user). Distinct
 *    messages would leak account enumeration / state.
 *  - bcrypt hash comparison is constant-time; we always run it on a real-ish
 *    candidate to keep timing uniform (returning early on "no user" without a
 *    dummy compare would still be fine here because email enumeration is the
 *    bigger risk and is already addressed by the unified error message).
 *  - The password never appears in the response body or logs.
 *  - Audit hook for "login_success" / "login_failure" will plug in below at
 *    the two marked points once Phase 2D adds activities mutations.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validations$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validations/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$queries$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/users/queries.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$password$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/password.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$jwt$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/jwt.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$serializers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/users/serializers.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$cookies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/auth/cookies.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$activities$2f$mutations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/activities/mutations.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
const dynamic = 'force-dynamic';
const GENERIC_AUTH_ERROR = 'Invalid email or password';
function fail() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: GENERIC_AUTH_ERROR
    }, {
        status: 401
    });
}
async function POST(req) {
    let raw;
    try {
        raw = await req.json();
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Invalid JSON body'
        }, {
            status: 400
        });
    }
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validations$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["loginSchema"].safeParse(raw);
    if (!parsed.success) {
        // Same generic message — don't reveal which field failed validation.
        // Audit helper never throws, so it can't break the response.
        const candidateEmail = typeof raw?.email === 'string' ? raw.email : '';
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$activities$2f$mutations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logLoginFailure"])(candidateEmail, 'invalid_input');
        return fail();
    }
    const { email, password } = parsed.data;
    const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$queries$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getUserByEmail"])(email);
    if (!user) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$activities$2f$mutations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logLoginFailure"])(email, 'unknown_email');
        return fail();
    }
    if (!user.is_active) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$activities$2f$mutations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logLoginFailure"])(email, 'inactive_user', user.id);
        return fail();
    }
    const ok = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$password$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["comparePassword"])(password, user.password_hash);
    if (!ok) {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$activities$2f$mutations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logLoginFailure"])(email, 'bad_password', user.id);
        return fail();
    }
    const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$jwt$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["signJwt"])({
        sub: user.id,
        email: user.email,
        role: user.role
    });
    const session = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$serializers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toSessionUser"])(user);
    const res = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        user: session
    }, {
        status: 200
    });
    res.cookies.set((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$cookies$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["sessionCookieFor"])(token));
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$activities$2f$mutations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["logLoginSuccess"])(user.id);
    return res;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0eqmkpk._.js.map