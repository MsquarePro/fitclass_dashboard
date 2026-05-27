module.exports = [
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
"[project]/components/dashboard/UserMenu.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/UserMenu.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/UserMenu.tsx <module evaluation>", "default");
}),
"[project]/components/dashboard/UserMenu.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/UserMenu.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/UserMenu.tsx", "default");
}),
"[project]/components/dashboard/UserMenu.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$UserMenu$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/dashboard/UserMenu.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$UserMenu$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/dashboard/UserMenu.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$UserMenu$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/dashboard/HamburgerButton.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/HamburgerButton.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/HamburgerButton.tsx <module evaluation>", "default");
}),
"[project]/components/dashboard/HamburgerButton.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/HamburgerButton.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/HamburgerButton.tsx", "default");
}),
"[project]/components/dashboard/HamburgerButton.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$HamburgerButton$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/dashboard/HamburgerButton.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$HamburgerButton$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/dashboard/HamburgerButton.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$HamburgerButton$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/dashboard/DashboardNavbar.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DashboardNavbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
/**
 * Sticky top bar for the /dashboard surface: logo + workspace label + user
 * menu. Pure server component — `UserMenu` is the only interactive island.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$UserMenu$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/dashboard/UserMenu.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$HamburgerButton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/dashboard/HamburgerButton.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
function DashboardNavbar({ user }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-30 shrink-0 border-b border-[#E2E8F0] bg-white",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex h-14 items-center gap-2 px-2 sm:gap-4 sm:px-5",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$HamburgerButton$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/components/dashboard/DashboardNavbar.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: "/dashboard/leads",
                    className: "shrink-0",
                    "aria-label": "FitClass dashboard home",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        src: "/fitclass-logo-white.webp",
                        alt: "FitClass",
                        width: 220,
                        height: 50,
                        priority: true,
                        className: "h-9 w-auto object-contain sm:h-10"
                    }, void 0, false, {
                        fileName: "[project]/components/dashboard/DashboardNavbar.tsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/components/dashboard/DashboardNavbar.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hidden h-5 w-px shrink-0 bg-[#E2E8F0] sm:block"
                }, void 0, false, {
                    fileName: "[project]/components/dashboard/DashboardNavbar.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "hidden text-sm font-bold tracking-tight text-[#0F172A] sm:block",
                    children: "Workspace"
                }, void 0, false, {
                    fileName: "[project]/components/dashboard/DashboardNavbar.tsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1"
                }, void 0, false, {
                    fileName: "[project]/components/dashboard/DashboardNavbar.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$UserMenu$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    user: user
                }, void 0, false, {
                    fileName: "[project]/components/dashboard/DashboardNavbar.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/dashboard/DashboardNavbar.tsx",
            lineNumber: 18,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/dashboard/DashboardNavbar.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/dashboard/DashboardSidebar.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/DashboardSidebar.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/DashboardSidebar.tsx <module evaluation>", "default");
}),
"[project]/components/dashboard/DashboardSidebar.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/DashboardSidebar.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/DashboardSidebar.tsx", "default");
}),
"[project]/components/dashboard/DashboardSidebar.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$DashboardSidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/dashboard/DashboardSidebar.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$DashboardSidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/dashboard/DashboardSidebar.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$DashboardSidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/components/dashboard/SidebarController.tsx [app-rsc] (client reference proxy) <module evaluation>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setSidebar",
    ()=>setSidebar,
    "toggleSidebar",
    ()=>toggleSidebar
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/SidebarController.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/SidebarController.tsx <module evaluation>", "default");
const setSidebar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call setSidebar() from the server but setSidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/SidebarController.tsx <module evaluation>", "setSidebar");
const toggleSidebar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call toggleSidebar() from the server but toggleSidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/SidebarController.tsx <module evaluation>", "toggleSidebar");
}),
"[project]/components/dashboard/SidebarController.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "setSidebar",
    ()=>setSidebar,
    "toggleSidebar",
    ()=>toggleSidebar
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/dashboard/SidebarController.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/SidebarController.tsx", "default");
const setSidebar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call setSidebar() from the server but setSidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/SidebarController.tsx", "setSidebar");
const toggleSidebar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call toggleSidebar() from the server but toggleSidebar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/dashboard/SidebarController.tsx", "toggleSidebar");
}),
"[project]/components/dashboard/SidebarController.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$SidebarController$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/components/dashboard/SidebarController.tsx [app-rsc] (client reference proxy) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$SidebarController$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/dashboard/SidebarController.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$SidebarController$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/dashboard/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * /dashboard — protected shell. Every sub-route inherits this layout, so:
 *
 *  1. Authentication is enforced ONCE here (server-side), not in every page.
 *  2. The user object hydrates the navbar + sidebar without each child
 *     re-fetching it.
 *  3. Role-aware nav filtering happens in the sidebar/mobile-nav components
 *     using the session passed down from this layout.
 *
 * Force-dynamic because the session lives in an HTTP-only cookie that must
 * be read per-request; never prerender this tree.
 */ __turbopack_context__.s([
    "default",
    ()=>DashboardLayout,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/session.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$DashboardNavbar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/dashboard/DashboardNavbar.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$DashboardSidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/dashboard/DashboardSidebar.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$SidebarController$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/dashboard/SidebarController.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
const dynamic = 'force-dynamic';
async function DashboardLayout({ children }) {
    const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSessionFromRequest"])();
    if (!session) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])('/login?callbackUrl=%2Fdashboard');
    }
    // ── Padding policy ─────────────────────────────────────────────────────────
    // `<main>` is intentionally PADDING-FREE. Each page owns its own gutter so
    // the shell composes cleanly with two kinds of children:
    //   - "card" pages (users, assignments, …) wrap themselves in `p-4 sm:p-6`
    //   - "full-bleed" pages (leads — AG Grid) render edge-to-edge against the
    //     sidebar / top navbar without negative-margin tricks.
    // This avoids the bug where a full-bleed page used `-m-4 sm:-m-6` to escape
    // the padding: that interacted badly with `overflow-y-auto` + sticky
    // positioning and caused inner sections to visually overlap.
    // Layout policy:
    //   - Mobile/tablet (<lg): natural document scroll inherited from <body>.
    //     The shell stretches via `min-h-screen` so short pages still fill
    //     the viewport, but long pages can scroll past the fold normally.
    //   - Desktop (≥lg): the body is `100dvh + overflow:hidden` (see
    //     globals.css), and the inner row is `flex-1 min-h-0 overflow-hidden`
    //     so the AG Grid owns the only scroll region.
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex min-h-screen w-full flex-col bg-[#F8FAFC] lg:h-full lg:min-h-0 lg:overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$DashboardNavbar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                user: session
            }, void 0, false, {
                fileName: "[project]/app/dashboard/layout.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$SidebarController$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                role: session.role
            }, void 0, false, {
                fileName: "[project]/app/dashboard/layout.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex w-full flex-1 lg:min-h-0 lg:overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$dashboard$2f$DashboardSidebar$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        role: session.role
                    }, void 0, false, {
                        fileName: "[project]/app/dashboard/layout.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "flex w-full min-w-0 flex-1 flex-col lg:overflow-y-auto",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/app/dashboard/layout.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/dashboard/layout.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/dashboard/layout.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/dashboard/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/dashboard/layout.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__05y5~p.._.js.map