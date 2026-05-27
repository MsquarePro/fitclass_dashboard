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
"[project]/src/features/auth/constants.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/lib/auth/env.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z>");
;
const envSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    // Public — also available client-side, validated here for server use.
    NEXT_PUBLIC_SUPABASE_URL: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].url('NEXT_PUBLIC_SUPABASE_URL must be a valid URL (https://<project>.supabase.co)'),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'NEXT_PUBLIC_SUPABASE_ANON_KEY is required'),
    // Server-only secrets.
    SUPABASE_SERVICE_ROLE_KEY: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(1, 'SUPABASE_SERVICE_ROLE_KEY is required (server-only, bypasses RLS)'),
    JWT_SECRET: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().min(32, 'JWT_SECRET must be at least 32 characters of high-entropy randomness')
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
"[project]/src/lib/auth/jwt.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jsonwebtoken/index.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/env.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [app-rsc] (ecmascript)");
;
;
;
const ALGORITHM = 'HS256';
const baseSignOptions = {
    algorithm: ALGORITHM,
    expiresIn: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JWT_EXPIRES_IN"],
    issuer: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JWT_ISSUER"],
    audience: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JWT_AUDIENCE"]
};
const baseVerifyOptions = {
    algorithms: [
        ALGORITHM
    ],
    issuer: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JWT_ISSUER"],
    audience: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["JWT_AUDIENCE"]
};
function isUserRole(value) {
    return typeof value === 'string' && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ROLES"].includes(value);
}
function signJwt(claims) {
    const { JWT_SECRET } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getServerEnv"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].sign({
        email: claims.email,
        role: claims.role
    }, JWT_SECRET, {
        ...baseSignOptions,
        subject: claims.sub
    });
}
function verifyJwt(token) {
    const { JWT_SECRET } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getServerEnv"])();
    try {
        const decoded = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].verify(token, JWT_SECRET, baseVerifyOptions);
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
        const error = err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].TokenExpiredError ? 'Token expired' : err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jsonwebtoken$2f$index$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].JsonWebTokenError ? 'Invalid token' : 'Token verification failed';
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
"[project]/src/lib/db/supabase.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ws$2f$wrapper$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/ws/wrapper.mjs [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ws$2f$lib$2f$websocket$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__WebSocket$3e$__ = __turbopack_context__.i("[project]/node_modules/ws/lib/websocket.js [app-rsc] (ecmascript) <export default as WebSocket>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/env.ts [app-rsc] (ecmascript)");
;
;
;
const wsTransport = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ws$2f$lib$2f$websocket$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__WebSocket$3e$__["WebSocket"];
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
    const env = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$env$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getServerEnv"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(toProjectOrigin(env.NEXT_PUBLIC_SUPABASE_URL), env.SUPABASE_SERVICE_ROLE_KEY, {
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
"[project]/src/lib/db/errors.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/src/features/users/queries.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/supabase.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/errors.ts [app-rsc] (ecmascript)");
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
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(USERS_TABLE).select('*').eq('email', normalised).maybeSingle();
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return data ? asUser(data) : null;
}
async function getUserById(id) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(USERS_TABLE).select('*').eq('id', id).maybeSingle();
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return data ? asUser(data) : null;
}
async function listUsers() {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(USERS_TABLE).select('*').order('created_at', {
        ascending: false
    });
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return asUsers(data);
}
async function countActiveAdmins() {
    const { count, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(USERS_TABLE).select('id', {
        count: 'exact',
        head: true
    }).eq('role', 'admin').eq('is_active', true);
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return count ?? 0;
}
}),
"[project]/src/features/users/serializers.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/src/lib/auth/session.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/auth/constants.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$jwt$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/jwt.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/users/queries.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$serializers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/users/serializers.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
async function getSessionToken() {
    const store = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    return store.get(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$auth$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AUTH_COOKIE_NAME"])?.value ?? null;
}
async function getSessionFromRequest() {
    const token = await getSessionToken();
    if (!token) return null;
    const verified = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$jwt$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["verifyJwt"])(token);
    if (!verified.valid) return null;
    const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$queries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getUserById"])(verified.payload.sub);
    if (!user || !user.is_active) return null;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$users$2f$serializers$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toSessionUser"])(user);
}
async function requireSession() {
    const session = await getSessionFromRequest();
    if (!session) {
        return {
            ok: false,
            response: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NextResponse"].json({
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
"[project]/components/auth/LoginForm.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/auth/LoginForm.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/auth/LoginForm.tsx <module evaluation>", "default");
}),
"[project]/components/auth/LoginForm.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/auth/LoginForm.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/auth/LoginForm.tsx", "default");
}),
"[project]/components/auth/LoginForm.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$LoginForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/auth/LoginForm.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$LoginForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/auth/LoginForm.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$LoginForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/login/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * /login — public sign-in page.
 *
 *  - Server component: reads the session BEFORE rendering and 302s away if
 *    the user is already authenticated, so no flash of the login UI is ever
 *    shown to a signed-in user.
 *  - `callbackUrl` is sanitised to a same-origin path (must start with `/`)
 *    to prevent open-redirect abuse.
 *  - The actual form (state, submit, error UI) is the client component
 *    `<LoginForm />`.
 */ __turbopack_context__.s([
    "default",
    ()=>LoginPage,
    "dynamic",
    ()=>dynamic,
    "metadata",
    ()=>metadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$LoginForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/auth/LoginForm.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
const metadata = {
    title: 'Sign in · FitClass CRM',
    description: 'Secure access to the FitClass lead management CRM'
};
const dynamic = 'force-dynamic';
async function LoginPage({ searchParams }) {
    const [session, params] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSessionFromRequest"])(),
        searchParams
    ]);
    const safeCallback = params.callbackUrl && params.callbackUrl.startsWith('/') ? params.callbackUrl : '/';
    if (session) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])(safeCallback);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid h-full w-full overflow-y-auto bg-white lg:grid-cols-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "relative hidden flex-col justify-between overflow-hidden bg-[#0b1f3a] p-12 lg:flex",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#0b6cbf] opacity-30 blur-3xl",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/app/login/page.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#1e88e5] opacity-20 blur-3xl",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/app/login/page.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            src: "/fitclass-logo-white.webp",
                            alt: "FitClass",
                            width: 220,
                            height: 50,
                            priority: true,
                            className: "h-11 w-auto object-contain"
                        }, void 0, false, {
                            fileName: "[project]/app/login/page.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/login/page.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative max-w-md",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-3xl font-bold leading-tight text-white",
                                children: "Centralised lead management for every FitClass branch."
                            }, void 0, false, {
                                fileName: "[project]/app/login/page.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-4 text-sm leading-relaxed text-slate-300",
                                children: "Meta & Website leads, real-time status syncing, branch transfers — secured behind your FitClass account."
                            }, void 0, false, {
                                fileName: "[project]/app/login/page.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/login/page.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "relative text-xs text-slate-400",
                        children: [
                            "© ",
                            new Date().getFullYear(),
                            " FitClass · Internal CRM"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/login/page.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/login/page.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "flex items-center justify-center px-6 py-12 sm:px-12",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-10 flex justify-center lg:hidden",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl bg-[#0b1f3a] px-6 py-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    src: "/fitclass-logo-white.webp",
                                    alt: "FitClass",
                                    width: 180,
                                    height: 42,
                                    priority: true,
                                    className: "h-9 w-auto object-contain"
                                }, void 0, false, {
                                    fileName: "[project]/app/login/page.tsx",
                                    lineNumber: 88,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/login/page.tsx",
                                lineNumber: 87,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/login/page.tsx",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                            className: "mb-8 text-center lg:text-left",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-2xl font-bold tracking-tight text-slate-900",
                                    children: "Welcome back"
                                }, void 0, false, {
                                    fileName: "[project]/app/login/page.tsx",
                                    lineNumber: 100,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2 text-sm text-slate-500",
                                    children: "Sign in to access the FitClass leads dashboard."
                                }, void 0, false, {
                                    fileName: "[project]/app/login/page.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/login/page.tsx",
                            lineNumber: 99,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$auth$2f$LoginForm$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            callbackUrl: safeCallback
                        }, void 0, false, {
                            fileName: "[project]/app/login/page.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-8 text-center text-xs leading-relaxed text-slate-400 lg:text-left",
                            children: "Access is restricted to authorised FitClass accounts. By signing in you agree to FitClass internal usage policies."
                        }, void 0, false, {
                            fileName: "[project]/app/login/page.tsx",
                            lineNumber: 110,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/login/page.tsx",
                    lineNumber: 85,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/login/page.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/login/page.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/login/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/login/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__11za-3.._.js.map