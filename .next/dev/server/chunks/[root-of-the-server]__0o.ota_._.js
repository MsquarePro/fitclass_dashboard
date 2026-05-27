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
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/querystring [external] (querystring, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/http2 [external] (http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http2", () => require("http2"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[project]/lib/config.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Client-safe config — NO spreadsheetIds here.
// Secrets live in lib/dashboard-secrets.ts.
__turbopack_context__.s([
    "DASHBOARDS",
    ()=>DASHBOARDS,
    "SEMANTIC_HEADERS",
    ()=>SEMANTIC_HEADERS
]);
const DASHBOARDS = [
    {
        id: 'meta-leads',
        name: 'Meta Leads'
    },
    {
        id: 'website-leads',
        name: 'Website Leads'
    }
];
const SEMANTIC_HEADERS = {
    status: 'Status',
    comments: 'Remarks',
    transferTo: 'Transfer To',
    fullName: 'Name',
    phone: 'Phone Number',
    date: 'Date',
    email: 'Email Address'
};
}),
"[project]/lib/sheets.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fetchLeads",
    ()=>fetchLeads,
    "fetchSheetHeaders",
    ()=>fetchSheetHeaders,
    "fetchStatusOptions",
    ()=>fetchStatusOptions,
    "fetchTabNames",
    ()=>fetchTabNames,
    "transferLead",
    ()=>transferLead,
    "updateCell",
    ()=>updateCell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$googleapis$2f$build$2f$src$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/googleapis/build/src/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.ts [app-route] (ecmascript)");
;
;
function getAuth() {
    const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
    if (!raw) throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON env variable is not set');
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$googleapis$2f$build$2f$src$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["google"].auth.GoogleAuth({
        credentials: JSON.parse(raw),
        scopes: [
            'https://www.googleapis.com/auth/spreadsheets'
        ]
    });
}
function getSheets() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$googleapis$2f$build$2f$src$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["google"].sheets({
        version: 'v4',
        auth: getAuth()
    });
}
function sheetRange(name, suffix) {
    const escaped = name.replace(/'/g, "\\'");
    return `'${escaped}'!${suffix}`;
}
function columnLetter(index) {
    let letter = '';
    let n = index + 1;
    while(n > 0){
        const rem = (n - 1) % 26;
        letter = String.fromCharCode(65 + rem) + letter;
        n = Math.floor((n - 1) / 26);
    }
    return letter;
}
async function fetchSheetHeaders(spreadsheetId, sheetName) {
    if (!spreadsheetId) throw new Error('spreadsheetId is required');
    const sheets = getSheets();
    const res = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: sheetRange(sheetName, 'A1:ZZ1')
    });
    return (res.data.values?.[0] ?? []).map((v)=>String(v).trim()).filter(Boolean);
}
async function fetchTabNames(spreadsheetId) {
    if (!spreadsheetId) throw new Error('spreadsheetId is required');
    const sheets = getSheets();
    const res = await sheets.spreadsheets.get({
        spreadsheetId,
        fields: 'sheets.properties.title'
    });
    const seen = new Set();
    return (res.data.sheets ?? []).map((s)=>s.properties?.title ?? '').filter((title)=>{
        if (!title || seen.has(title)) return false;
        seen.add(title);
        return true;
    });
}
async function fetchStatusOptions(spreadsheetId, sheetName, statusColIndex// 0-based; caller derives this from headers
) {
    if (!spreadsheetId) throw new Error('spreadsheetId is required');
    const sheets = getSheets();
    const col = columnLetter(statusColIndex);
    const res = await sheets.spreadsheets.get({
        spreadsheetId,
        ranges: [
            sheetRange(sheetName, `${col}2:${col}200`)
        ],
        fields: 'sheets.data.rowData.values.dataValidation',
        includeGridData: true
    });
    const rows = res.data.sheets?.[0]?.data?.[0]?.rowData ?? [];
    for (const row of rows){
        const rule = row.values?.[0]?.dataValidation;
        if (rule?.condition?.type === 'ONE_OF_LIST') {
            const options = (rule.condition.values ?? []).map((v)=>String(v.userEnteredValue ?? '')).filter((v)=>v !== '');
            if (options.length) return options;
        }
    }
    return [];
}
async function fetchLeads(spreadsheetId, sheetName) {
    if (!spreadsheetId) throw new Error('spreadsheetId is required');
    const sheets = getSheets();
    // Fetch headers + all data rows in one call.
    const res = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: sheetRange(sheetName, 'A1:ZZ')
    });
    const allRows = res.data.values ?? [];
    if (allRows.length === 0) return {
        leads: [],
        headers: []
    };
    const headers = allRows[0].map((v)=>String(v).trim());
    const dataRows = allRows.slice(1).filter((row)=>row.some((cell)=>typeof cell === 'string' && cell.trim() !== ''));
    // Build an index: headerName → column position (first match wins).
    const idx = {};
    headers.forEach((h, i)=>{
        if (h && !(h in idx)) idx[h] = i;
    });
    const S = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SEMANTIC_HEADERS"];
    const cell = (row, header)=>(row[idx[header]] ?? '').toString().trim();
    const leads = dataRows.map((row, i)=>{
        const rawCells = headers.map((_, ci)=>(row[ci] ?? '').toString());
        return {
            rowIndex: i + 2,
            rawCells,
            createdTime: cell(row, S.date),
            fullName: cell(row, S.fullName),
            phoneNumber: cell(row, S.phone),
            email: cell(row, S.email),
            Status: cell(row, S.status),
            Comments: cell(row, S.comments),
            transferTo: cell(row, S.transferTo),
            // Legacy fields — populated only when the corresponding header exists
            campaignName: cell(row, 'Campaign') || cell(row, 'Campaign Name'),
            address: cell(row, 'Address') || cell(row, 'Selected Branch'),
            joiningPlan: cell(row, 'Plan Selected') || cell(row, 'Joining Plan'),
            membershipInterest: cell(row, 'Membership Selected') || cell(row, 'Membership Interest'),
            fitnessGoal: cell(row, 'Primary Fitness Goal') || cell(row, 'Fitness Goal'),
            reason: cell(row, 'Reason') || cell(row, 'Enquiry Reason')
        };
    });
    return {
        leads,
        headers
    };
}
async function updateCell(payload) {
    const sheets = getSheets();
    // Resolve which header to look for based on field name.
    const S = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SEMANTIC_HEADERS"];
    const targetHeader = payload.field === 'Status' ? S.status : S.comments;
    // Fetch row 1 to get the column index dynamically.
    const headerRes = await sheets.spreadsheets.values.get({
        spreadsheetId: payload.spreadsheetId,
        range: sheetRange(payload.sheetName, 'A1:ZZ1')
    });
    const headers = (headerRes.data.values?.[0] ?? []).map((v)=>String(v).trim());
    const colIndex = headers.indexOf(targetHeader);
    if (colIndex === -1) throw new Error(`Column "${targetHeader}" not found in sheet "${payload.sheetName}"`);
    const colLetter = columnLetter(colIndex);
    const range = sheetRange(payload.sheetName, `${colLetter}${payload.rowIndex}`);
    await sheets.spreadsheets.values.update({
        spreadsheetId: payload.spreadsheetId,
        range,
        valueInputOption: 'USER_ENTERED',
        requestBody: {
            values: [
                [
                    payload.value
                ]
            ]
        }
    });
}
async function transferLead(payload) {
    const sheets = getSheets();
    const { lead, targetSheetName, sourceSheetName, spreadsheetId } = payload;
    const S = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SEMANTIC_HEADERS"];
    // Fetch both header rows in parallel.
    const [srcHeaderRes, tgtHeaderRes] = await Promise.all([
        sheets.spreadsheets.values.get({
            spreadsheetId,
            range: sheetRange(sourceSheetName, 'A1:ZZ1')
        }),
        sheets.spreadsheets.values.get({
            spreadsheetId,
            range: sheetRange(targetSheetName, 'A1:ZZ1')
        })
    ]);
    const srcHeaders = (srcHeaderRes.data.values?.[0] ?? []).map((v)=>String(v).trim());
    const tgtHeaders = (tgtHeaderRes.data.values?.[0] ?? []).map((v)=>String(v).trim());
    // Build a map of headerName → value from the lead's rawCells.
    const srcValueMap = {};
    srcHeaders.forEach((h, i)=>{
        srcValueMap[h] = lead.rawCells?.[i] ?? '';
    });
    // Build the new row in TARGET column order, leaving unknown columns blank.
    const newRow = tgtHeaders.map((h)=>{
        if (h === S.transferTo) return ''; // clear Transfer To on the copy
        return srcValueMap[h] ?? '';
    });
    // 1. Append to target sheet.
    await sheets.spreadsheets.values.append({
        spreadsheetId,
        range: sheetRange(targetSheetName, 'A1'),
        valueInputOption: 'USER_ENTERED',
        insertDataOption: 'INSERT_ROWS',
        requestBody: {
            values: [
                newRow
            ]
        }
    });
    // 2. Write target name into Transfer To column of source row.
    const transferToIndex = srcHeaders.indexOf(S.transferTo);
    if (transferToIndex !== -1) {
        const colLetter = columnLetter(transferToIndex);
        await sheets.spreadsheets.values.update({
            spreadsheetId,
            range: sheetRange(sourceSheetName, `${colLetter}${lead.rowIndex}`),
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [
                    [
                        targetSheetName
                    ]
                ]
            }
        });
    }
}
}),
"[project]/lib/dashboard-secrets.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getSpreadsheetId",
    ()=>getSpreadsheetId
]);
// SERVER-ONLY — never imported by client components or config.ts.
// Reads env vars at request time inside Node.js where they are always defined.
const SPREADSHEET_IDS = {
    'meta-leads': process.env.GOOGLE_SPREADSHEET_ID_META ?? '',
    'website-leads': process.env.GOOGLE_SPREADSHEET_ID_WEBSITE ?? ''
};
function getSpreadsheetId(dashboardId) {
    const id = SPREADSHEET_IDS[dashboardId];
    if (!id) {
        throw new Error(`No spreadsheet ID configured for dashboard "${dashboardId}". ` + `Check GOOGLE_SPREADSHEET_ID_META / GOOGLE_SPREADSHEET_ID_WEBSITE in .env.local`);
    }
    return id;
}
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
"[project]/src/features/assignments/lead-id.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "makeLeadId",
    ()=>makeLeadId,
    "parseLeadId",
    ()=>parseLeadId
]);
/**
 * Canonical lead identifier shared between Google Sheets (source of truth)
 * and the Supabase tables that reference it.
 *
 * Format: `${dashboardId}::${sheetName}::${rowIndex}`
 *
 * Why a composite, not a UUID:
 *  - Leads live in Sheets, not in Supabase. Supabase rows reference them.
 *  - rowIndex alone collides across branches/dashboards; (dashboardId,
 *    sheetName, rowIndex) is globally unique within the CRM.
 *  - Strings travel through `lead_id text` columns without joins or extra
 *    indirection — fast to filter on, easy to inspect.
 *
 * Fragility note: rowIndex shifts if rows are inserted ABOVE an existing
 * row in Sheets. Today the sync path appends-only, so this is safe in
 * practice. A future "stable lead id" column written back to Sheets would
 * eliminate the risk; this helper is the single place to evolve.
 */ const SEPARATOR = '::';
function makeLeadId(dashboardId, sheetName, rowIndex) {
    return `${dashboardId}${SEPARATOR}${sheetName}${SEPARATOR}${rowIndex}`;
}
function parseLeadId(leadId) {
    const parts = leadId.split(SEPARATOR);
    if (parts.length !== 3) return null;
    const [dashboardId, sheetName, rowStr] = parts;
    const rowIndex = Number.parseInt(rowStr, 10);
    if (!dashboardId || !sheetName || !Number.isFinite(rowIndex)) return null;
    return {
        dashboardId,
        sheetName,
        rowIndex
    };
}
}),
"[project]/src/features/assignments/queries.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAssignmentById",
    ()=>getAssignmentById,
    "getAssignmentsByLeadIds",
    ()=>getAssignmentsByLeadIds,
    "getAssignmentsForBranch",
    ()=>getAssignmentsForBranch,
    "getAssignmentsForBranches",
    ()=>getAssignmentsForBranches,
    "getAssignmentsForUser",
    ()=>getAssignmentsForUser,
    "getDistinctBranchesForUser",
    ()=>getDistinctBranchesForUser,
    "getLeadAssignment",
    ()=>getLeadAssignment,
    "listAllAssignments",
    ()=>listAllAssignments
]);
/**
 * Assignment READ layer. SERVER-ONLY (supabaseAdmin, RLS-bypass).
 *
 * Phase 2U: every SELECT embeds the assignee user via the PostgREST
 * `users!assigned_to(name, email)` syntax — ONE SQL join, no N+1, and
 * the UI never has to fall back to displaying the raw `assigned_to`
 * UUID when an assignee isn't in the caller's candidate list.
 *
 * The batch variant `getAssignmentsByLeadIds` is the workhorse: the leads
 * route fetches rows from Google Sheets, then asks this module for the
 * matching assignments + their assignees in ONE round-trip.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/supabase.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/errors.ts [app-route] (ecmascript)");
;
;
const ASSIGNMENTS_TABLE = 'assignments';
// PostgREST embed expression. Reads as: "select all assignment columns,
// plus a nested object called `assignee` populated from the users table
// via the foreign-key column `assigned_to`, projecting only `name` and
// `email`." Supabase resolves the FK by column-name reference.
const SELECT_WITH_ASSIGNEE = '*, assignee:users!assigned_to(name, email)';
function asJoined(row) {
    return row;
}
function asJoinedMany(rows) {
    return rows ?? [];
}
async function getLeadAssignment(leadId) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(ASSIGNMENTS_TABLE).select(SELECT_WITH_ASSIGNEE).eq('lead_id', leadId).maybeSingle();
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return data ? asJoined(data) : null;
}
async function getAssignmentById(id) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(ASSIGNMENTS_TABLE).select(SELECT_WITH_ASSIGNEE).eq('id', id).maybeSingle();
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return data ? asJoined(data) : null;
}
async function getAssignmentsByLeadIds(leadIds) {
    if (leadIds.length === 0) return new Map();
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(ASSIGNMENTS_TABLE).select(SELECT_WITH_ASSIGNEE).in('lead_id', leadIds);
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    const rows = asJoinedMany(data);
    const map = new Map();
    for (const row of rows)map.set(row.lead_id, row);
    return map;
}
async function getAssignmentsForUser(userId) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(ASSIGNMENTS_TABLE).select(SELECT_WITH_ASSIGNEE).eq('assigned_to', userId).order('assigned_at', {
        ascending: false
    });
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return asJoinedMany(data);
}
async function getDistinctBranchesForUser(userId) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(ASSIGNMENTS_TABLE).select('branch').eq('assigned_to', userId);
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    const rows = data ?? [];
    const set = new Set();
    for (const row of rows)set.add(row.branch);
    return Array.from(set).sort((a, b)=>a.localeCompare(b));
}
async function getAssignmentsForBranch(branch) {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(ASSIGNMENTS_TABLE).select(SELECT_WITH_ASSIGNEE).eq('branch', branch).order('assigned_at', {
        ascending: false
    });
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return asJoinedMany(data);
}
async function getAssignmentsForBranches(branches) {
    if (branches.length === 0) return [];
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(ASSIGNMENTS_TABLE).select(SELECT_WITH_ASSIGNEE).in('branch', branches).order('assigned_at', {
        ascending: false
    });
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return asJoinedMany(data);
}
async function listAllAssignments() {
    const { data, error } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseAdmin"].from(ASSIGNMENTS_TABLE).select(SELECT_WITH_ASSIGNEE).order('assigned_at', {
        ascending: false
    });
    if (error) throw (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fromPostgrestError"])(error);
    return asJoinedMany(data);
}
}),
"[project]/src/features/assignments/serializers.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DB row → app-facing assignment view. Pure projection.
 *
 * Phase 2U: the view now carries denormalised assignee identity
 * (`assignee_name`, `assignee_email`) so the UI never has to fall back to
 * displaying the raw `assigned_to` UUID when the assignee isn't in the
 * caller's candidate list. The denormalised fields come from a single
 * PostgREST `users` embed at query time — see queries.ts. No N+1.
 *
 * The denormalised fields are READ-OPTIMISED, not stored: they're computed
 * fresh on every SELECT, so a user rename is reflected on next fetch.
 */ __turbopack_context__.s([
    "assigneeDisplayLabel",
    ()=>assigneeDisplayLabel,
    "toAssignmentView",
    ()=>toAssignmentView,
    "toAssignmentViews",
    ()=>toAssignmentViews
]);
function toAssignmentView(row) {
    return {
        id: row.id,
        lead_id: row.lead_id,
        branch: row.branch,
        assigned_to: row.assigned_to,
        assigned_by: row.assigned_by,
        assigned_at: row.assigned_at,
        notes: row.notes,
        assignee_name: row.assignee?.name ?? null,
        assignee_email: row.assignee?.email ?? null
    };
}
function toAssignmentViews(rows) {
    return rows.map(toAssignmentView);
}
function assigneeDisplayLabel(a) {
    return a.assignee_name ?? a.assignee_email ?? 'Unknown user';
}
}),
"[project]/app/api/leads/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
/**
 * GET /api/leads — list leads for a (dashboardId, sheetName) pair.
 *
 * Phase 2F enforcement (server-authoritative):
 *  1. Session required (401 if absent).
 *  2. Branch scope: `canAccessLeadBranch` — 403 if the user can't access the
 *     requested branch.
 *  3. Per-row ownership: `canViewLeadData` filters out leads a sales user
 *     doesn't own. Admin/manager see all rows in their allowed branches.
 *  4. Response is enriched with `assignments` (a map of rowIndex →
 *     AssignmentView) so the UI can render the current owner without a
 *     second round-trip.
 *
 * `canViewLeadData` returns false for sales-without-ownership, so a sales
 * user with no assignments in this branch sees an empty list — by design.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sheets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/sheets.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$dashboard$2d$secrets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/dashboard-secrets.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth/session.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/permissions/branches.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$leads$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/permissions/leads.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$assignments$2f$lead$2d$id$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/assignments/lead-id.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$assignments$2f$queries$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/assignments/queries.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$assignments$2f$serializers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/assignments/serializers.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
const dynamic = 'force-dynamic';
async function GET(req) {
    const gate = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireSession"])();
    if (!gate.ok) return gate.response;
    const { session } = gate;
    const dashboardId = req.nextUrl.searchParams.get('dashboardId');
    const sheetName = req.nextUrl.searchParams.get('sheet');
    if (!dashboardId || !sheetName) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'dashboardId and sheet params are required'
        }, {
            status: 400
        });
    }
    // Branch-level gate before any I/O.
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$branches$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canAccessLeadBranch"])(session, sheetName)) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Forbidden'
        }, {
            status: 403
        });
    }
    try {
        const spreadsheetId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$dashboard$2d$secrets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getSpreadsheetId"])(dashboardId);
        const { leads, headers } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sheets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchLeads"])(spreadsheetId, sheetName);
        // Batch-fetch assignments for the rows we just pulled.
        const leadIds = leads.map((l)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$assignments$2f$lead$2d$id$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["makeLeadId"])(dashboardId, sheetName, l.rowIndex));
        const assignmentMap = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$assignments$2f$queries$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAssignmentsByLeadIds"])(leadIds);
        // Per-row visibility filter. Admin/manager are passthroughs in-branch;
        // sales is filtered to assigned leads only.
        const visibleLeads = [];
        const assignmentsByRow = {};
        for (const lead of leads){
            const leadId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$assignments$2f$lead$2d$id$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["makeLeadId"])(dashboardId, sheetName, lead.rowIndex);
            const assignment = assignmentMap.get(leadId);
            const allowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$permissions$2f$leads$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["canViewLeadData"])(session, {
                branch: sheetName,
                assignedToUserId: assignment?.assigned_to ?? null
            });
            if (!allowed) continue;
            visibleLeads.push(lead);
            if (assignment) {
                assignmentsByRow[lead.rowIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$assignments$2f$serializers$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["toAssignmentView"])(assignment);
            }
        }
        // Status options are sheet-wide metadata, not per-row, so they don't
        // change with the filter.
        const statusColIndex = headers.indexOf(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SEMANTIC_HEADERS"].status);
        const statusOptions = statusColIndex !== -1 ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$sheets$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fetchStatusOptions"])(spreadsheetId, sheetName, statusColIndex) : [];
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            leads: visibleLeads,
            headers,
            statusOptions,
            assignments: assignmentsByRow
        });
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('[GET /api/leads] dashboardId=%s sheet=%s error=%s', dashboardId, sheetName, message);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: message
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0o.ota_._.js.map