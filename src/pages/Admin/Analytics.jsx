// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Users,
//   ShieldCheck,
//   UserCheck,
//   UserX,
//   ShoppingBag,
//   Clock,
//   CheckCircle,
//   XCircle,
//   IndianRupee,
//   Package,
//   RefreshCw,
//   AlertCircle,
//   Building2,
//   ArrowRight,
// } from "lucide-react";

// import api from "../../utils/axiosInstance";

// const formatNumber = (value) =>
//   value === null || value === undefined
//     ? "—"
//     : Number(value).toLocaleString("en-IN");

// const formatCurrency = (value) =>
//   value === null || value === undefined
//     ? "—"
//     : `₹${Number(value).toLocaleString("en-IN")}`;

// function StatCard({ label, value, sub, icon: Icon }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//       <div className="flex items-start justify-between gap-3">
//         <p className="text-sm font-medium text-slate-500">
//           {label}
//         </p>

//         <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF5E9] text-[#A67D2D]">
//           <Icon size={20} />
//         </span>
//       </div>

//       <p className="mt-4 break-words text-3xl font-semibold tracking-tight text-slate-900">
//         {value}
//       </p>

//       {sub && (
//         <p className="mt-3 text-xs leading-5 text-slate-500">
//           {sub}
//         </p>
//       )}
//     </div>
//   );
// }

// function Section({ title, description, children }) {
//   return (
//     <section>
//       <h2 className="text-lg font-semibold text-slate-900">
//         {title}
//       </h2>

//       {description && (
//         <p className="mt-1 text-sm leading-6 text-slate-500">
//           {description}
//         </p>
//       )}

//       <div className="mt-4">{children}</div>
//     </section>
//   );
// }

// function ErrorNotice({ message, onRetry }) {
//   return (
//     <div
//       role="alert"
//       className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700"
//     >
//       <AlertCircle size={20} className="shrink-0" />

//       <div>
//         <p className="text-sm leading-6">{message}</p>

//         <button
//           type="button"
//           onClick={onRetry}
//           className="mt-2 text-sm font-semibold underline underline-offset-4"
//         >
//           Try again
//         </button>
//       </div>
//     </div>
//   );
// }

// function LoadingCards({ count = 4 }) {
//   return (
//     <div
//       role="status"
//       aria-label="Loading analytics"
//       className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
//     >
//       {Array.from({ length: count }, (_, index) => (
//         <div
//           key={index}
//           className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
//         >
//           <div className="h-3 w-28 rounded bg-slate-100" />
//           <div className="mt-6 h-8 w-20 rounded bg-slate-100" />
//           <div className="mt-4 h-3 w-32 rounded bg-slate-100" />
//         </div>
//       ))}
//     </div>
//   );
// }

// function getError(err, fallback) {
//   return (
//     err.response?.data?.error ||
//     err.response?.data?.message ||
//     err.message ||
//     fallback
//   );
// }

// function formatDate(value) {
//   if (!value) return "Not available";

//   const date = new Date(value);
//   if (Number.isNaN(date.getTime())) return "Not available";

//   return date.toLocaleDateString("en-IN", {
//     day: "2-digit",
//     month: "long",
//     year: "numeric",
//   });
// }

// export default function Analytics() {
//   const [platform, setPlatform] = useState(null);
//   const [store, setStore] = useState(null);

//   const [platformError, setPlatformError] = useState("");
//   const [storeError, setStoreError] = useState("");

//   const [platformLoading, setPlatformLoading] = useState(true);
//   const [storeLoading, setStoreLoading] = useState(true);

//   const [reload, setReload] = useState(0);

//   useEffect(() => {
//     let cancelled = false;

//     setPlatformLoading(true);
//     setStoreLoading(true);
//     setPlatformError("");
//     setStoreError("");

//     async function loadPlatform() {
//       try {
//         const { data } = await api.get("/Superadmin/analytics");

//         if (!data?.success || !data.data?.users) {
//           throw new Error("Platform analytics ka response sahi nahi mila.");
//         }

//         if (!cancelled) setPlatform(data.data);
//       } catch (err) {
//         if (!cancelled) {
//           setPlatformError(
//             getError(err, "Platform analytics load nahi hui.")
//           );
//         }
//       } finally {
//         if (!cancelled) setPlatformLoading(false);
//       }
//     }

//     async function loadStore() {
//       try {
//         const { data } = await api.get("/admin/dashboard-stats");

//         if (!data?.success || !data.stats) {
//           throw new Error("Store analytics ka response sahi nahi mila.");
//         }

//         if (!cancelled) setStore(data.stats);
//       } catch (err) {
//         if (!cancelled) {
//           setStoreError(
//             getError(err, "Store analytics load nahi hui.")
//           );
//         }
//       } finally {
//         if (!cancelled) setStoreLoading(false);
//       }
//     }

//     // Both requests run independently.
//     // One failing does not hide the other section.
//     void loadPlatform();
//     void loadStore();

//     return () => {
//       cancelled = true;
//     };
//   }, [reload]);

//   const refresh = () => setReload((previous) => previous + 1);
//   const loading = platformLoading || storeLoading;

//   const dailySales = Array.isArray(store?.dailySales)
//     ? store.dailySales
//     : [];

//   const salesTotal = dailySales.reduce(
//     (total, day) => total + Number(day.revenue || 0),
//     0
//   );

//   return (
//     <div className="space-y-8 text-slate-900">
//       <title>Analytics | Truee Super Admin</title>
//       <meta name="robots" content="noindex,nofollow" />

//       <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A67D2D]">
//             Business insights
//           </p>

//           <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
//             Analytics
//           </h1>

//           <p className="mt-2 text-sm leading-6 text-slate-500">
//             An overview of your team, customers and store activity.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={refresh}
//           disabled={loading}
//           className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
//         >
//           <RefreshCw
//             size={16}
//             className={loading ? "animate-spin" : ""}
//           />
//           {loading ? "Loading..." : "Refresh"}
//         </button>
//       </header>

//       <Section
//         title="Team & Customers"
//         description="Registered accounts and their current status."
//       >
//         {platformLoading ? (
//           <LoadingCards count={5} />
//         ) : platformError ? (
//           <ErrorNotice message={platformError} onRetry={refresh} />
//         ) : platform ? (
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
//             <StatCard
//               label="Total Admins"
//               value={formatNumber(platform.users.totalAdmins)}
//               icon={ShieldCheck}
//             />
//             <StatCard
//               label="Active Admins"
//               value={formatNumber(platform.users.activeAdmins)}
//               icon={UserCheck}
//             />
//             <StatCard
//               label="Suspended Admins"
//               value={formatNumber(platform.users.suspendedAdmins)}
//               icon={UserX}
//             />
//             <StatCard
//               label="Total Customers"
//               value={formatNumber(platform.users.totalCustomers)}
//               icon={Users}
//             />
//             <StatCard
//               label="Active Customers"
//               value={formatNumber(platform.users.activeCustomers)}
//               sub="Customer accounts marked active."
//               icon={UserCheck}
//             />
//           </div>
//         ) : null}
//       </Section>

//       <Section
//         title="Orders & Products"
//         description="Current totals across the store."
//       >
//         {storeLoading ? (
//           <LoadingCards count={5} />
//         ) : storeError ? (
//           <ErrorNotice message={storeError} onRetry={refresh} />
//         ) : store ? (
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
//             <StatCard
//               label="Total Orders"
//               value={formatNumber(store.orderCount)}
//               sub="All recorded orders."
//               icon={ShoppingBag}
//             />
//             <StatCard
//               label="Pending Orders"
//               value={formatNumber(store.pendingOrders)}
//               sub="Pending, confirmed, processing or packed."
//               icon={Clock}
//             />
//             <StatCard
//               label="Delivered Orders"
//               value={formatNumber(store.deliveredOrders)}
//               sub="Orders marked Delivered or Completed."
//               icon={CheckCircle}
//             />
//             <StatCard
//               label="Cancelled Orders"
//               value={formatNumber(store.cancelledOrders)}
//               icon={XCircle}
//             />
//             <StatCard
//               label="Total Products"
//               value={formatNumber(store.productCount)}
//               icon={Package}
//             />
//           </div>
//         ) : null}
//       </Section>

//       {!storeLoading && !storeError && store && (
//         <>
//           <Section
//             title="Paid Order Value"
//             description="Value of orders currently marked Paid, grouped by order creation date. These totals do not deduct refunds separately."
//           >
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
//               <StatCard
//                 label="All Time"
//                 value={formatCurrency(store.totalRevenue)}
//                 sub="All orders marked Paid."
//                 icon={IndianRupee}
//               />
//               <StatCard
//                 label="This Month"
//                 value={formatCurrency(store.monthRevenue)}
//                 sub="Paid orders created this month."
//                 icon={IndianRupee}
//               />
//               <StatCard
//                 label="Today"
//                 value={formatCurrency(store.todayRevenue)}
//                 sub="Paid orders created today."
//                 icon={IndianRupee}
//               />
//               <StatCard
//                 label="Yesterday"
//                 value={formatCurrency(store.yesterdayRevenue)}
//                 sub="Paid orders created yesterday."
//                 icon={IndianRupee}
//               />
//             </div>
//           </Section>

//           <Section
//             title="Recent Paid Orders"
//             description="Daily totals returned for the last seven days."
//           >
//             <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
//               <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
//                 <p className="text-sm text-slate-500">
//                   Paid order value in this period
//                 </p>

//                 <p className="text-xl font-semibold text-slate-900">
//                   {formatCurrency(salesTotal)}
//                 </p>
//               </div>

//               {dailySales.length ? (
//                 <div className="overflow-x-auto">
//                   <table className="w-full min-w-[420px] text-left text-sm">
//                     <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
//                       <tr>
//                         <th scope="col" className="px-5 py-4 font-semibold">
//                           Order date
//                         </th>
//                         <th scope="col" className="px-5 py-4 font-semibold">
//                           Paid orders
//                         </th>
//                         <th
//                           scope="col"
//                           className="px-5 py-4 text-right font-semibold"
//                         >
//                           Value
//                         </th>
//                       </tr>
//                     </thead>

//                     <tbody className="divide-y divide-slate-100">
//                       {dailySales.map((day) => (
//                         <tr key={day._id} className="hover:bg-slate-50">
//                           <td className="px-5 py-4 text-slate-600">
//                             {day._id}
//                           </td>
//                           <td className="px-5 py-4 text-slate-600">
//                             {formatNumber(day.orders)}
//                           </td>
//                           <td className="px-5 py-4 text-right font-semibold">
//                             {formatCurrency(day.revenue)}
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               ) : (
//                 <p className="px-5 py-12 text-center text-sm text-slate-500">
//                   No paid orders recorded in this period.
//                 </p>
//               )}
//             </div>
//           </Section>
//         </>
//       )}

//       {!platformLoading && !platformError && platform && (
//         <Section title="Company">
//           <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
//               <div className="flex items-start gap-4">
//                 <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FAF5E9] text-[#A67D2D]">
//                   <Building2 size={23} />
//                 </span>

//                 <div className="min-w-0">
//                   <h3 className="text-lg font-semibold">
//                     {platform.company?.companyName ||
//                       "Company name not added"}
//                   </h3>

//                   <p className="mt-1 text-sm text-[#967025]">
//                     {platform.company?.brandName ||
//                       "Brand name not added"}
//                   </p>

//                   <p className="mt-3 break-all text-sm text-slate-500">
//                     {platform.company?.contactEmail ||
//                       "Contact email not added"}
//                   </p>

//                   {platform.company?.createdAt && (
//                     <p className="mt-2 text-xs text-slate-400">
//                       Registered on{" "}
//                       {formatDate(platform.company.createdAt)}
//                     </p>
//                   )}
//                 </div>
//               </div>

//               <Link
//                 to="/superadmin/company-profile"
//                 className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#967025] hover:underline"
//               >
//                 Company Profile <ArrowRight size={16} />
//               </Link>
//             </div>
//           </div>
//         </Section>
//       )}
//     </div>
//   );
// }
import {
  useEffect,
  useId,
  useMemo,
  useState
} from "react";

import { Link } from "react-router-dom";

import {
  Users,
  ShieldCheck,
  UserCheck,
  UserX,
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  IndianRupee,
  Package,
  RefreshCw,
  AlertCircle,
  Building2,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Activity,
  Globe2,
  Monitor,
  Smartphone,
  CalendarDays,
  Info
} from "lucide-react";

import api from "../../utils/axiosInstance";

const number = value =>
  value == null
    ? "—"
    : Number(value).toLocaleString("en-IN");

const currency = value =>
  value == null ? "—" : `₹${number(value)}`;

const dateLabel = date =>
  date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
  });

const errorMessage = (err, fallback) =>
  err.response?.data?.error ||
  err.response?.data?.message ||
  err.message ||
  fallback;

function Card({ label, value, icon: Icon, sub }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-slate-500">
          {label}
        </p>

        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF5E9] text-[#A67D2D]">
          <Icon size={19} />
        </span>
      </div>

      <p className="mt-4 break-words text-3xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>

      {sub && (
        <p className="mt-3 text-xs leading-5 text-slate-500">
          {sub}
        </p>
      )}
    </div>
  );
}

function Section({ title, description, children }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-slate-900">
        {title}
      </h2>

      {description && (
        <p className="mt-1 text-sm leading-6 text-slate-500">
          {description}
        </p>
      )}

      <div className="mt-4">{children}</div>
    </section>
  );
}

function Panel({ title, sub, children }) {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="p-5 pb-3">
        <h3 className="text-sm font-semibold text-slate-800">
          {title}
        </h3>

        {sub && (
          <p className="mt-1 text-xs leading-5 text-slate-400">
            {sub}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}

function Notice({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700"
    >
      <AlertCircle size={20} className="shrink-0" />

      <div>
        <p className="text-sm">{message}</p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-2 text-sm font-semibold underline"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading analytics"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {[1, 2, 3].map(index => (
        <div
          key={index}
          className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
        >
          <div className="h-3 w-28 rounded bg-slate-100" />
          <div className="mt-6 h-8 w-20 rounded bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

function Trend({ rows, metric }) {
  const id = `gold-${useId().replace(/:/g, "")}`;

  const max =
    metric === "engagement"
      ? 100
      : Math.max(
          1,
          ...rows.map(row => row[metric])
        ) * 1.15;

  const x = index =>
    48 + (index * 696) / Math.max(rows.length - 1, 1);

  const y = value =>
    210 - (value / max) * 184;

  const line = rows
    .map(
      (row, index) =>
        `${index ? "L" : "M"}${x(index)},${y(row[metric])}`
    )
    .join(" ");

  const ticks = [
    ...new Set([
      0,
      Math.floor((rows.length - 1) / 2),
      rows.length - 1
    ])
  ];

  return (
    <svg
      viewBox="0 0 770 250"
      className="block h-auto w-full"
      role="img"
      aria-label={`GA4 ${metric} trend`}
    >
      <defs>
        <linearGradient
          id={id}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#B18B43"
            stopOpacity=".22"
          />
          <stop
            offset="100%"
            stopColor="#B18B43"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>

      {[0, 0.25, 0.5, 0.75, 1].map(t => (
        <g key={t}>
          <line
            x1="48"
            x2="744"
            y1={y(t * max)}
            y2={y(t * max)}
            stroke="#edf0f2"
            strokeDasharray="4 5"
          />

          <text
            x="36"
            y={y(t * max) + 4}
            textAnchor="end"
            fontSize="10"
            fill="#9099a5"
          >
            {Math.round(t * max)}
            {metric === "engagement" ? "%" : ""}
          </text>
        </g>
      ))}

      <path
        d={`${line} L${x(rows.length - 1)},210 L48,210 Z`}
        fill={`url(#${id})`}
      />

      <path
        d={line}
        fill="none"
        stroke="#AD873D"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {rows.map((row, index) => (
        <circle
          key={index}
          cx={x(index)}
          cy={y(row[metric])}
          r="3"
          fill="white"
          stroke="#AD873D"
        >
          <title>
            {dateLabel(row.date)}: {row[metric]}
            {metric === "engagement" ? "%" : ""}
          </title>
        </circle>
      ))}

      {ticks.map(index => (
        <text
          key={index}
          x={x(index)}
          y="238"
          textAnchor={
            index === 0
              ? "start"
              : index === rows.length - 1
                ? "end"
                : "middle"
          }
          fontSize="10"
          fill="#9099a5"
        >
          {dateLabel(rows[index].date)}
        </text>
      ))}
    </svg>
  );
}

function WebsiteOverview({ reload }) {
  const [days, setDays] = useState(28);
  const [metric, setMetric] = useState("users");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const [live, setLive] = useState(null);
  const [liveError, setLiveError] = useState("");
  const [liveLoading, setLiveLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setData(null);
    setError("");

    async function load() {
      try {
        const response = await api.get(
          "/Superadmin/website-analytics",
          {
            params: { days },
            timeout: 60000
          }
        );

        const result = response.data;

        if (
          !result?.success ||
          !result.data?.summary ||
          !result.data?.period
        ) {
          throw new Error(
            "Website report ka response sahi nahi mila."
          );
        }

        if (!cancelled) {
          setData(result.data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            errorMessage(
              err,
              "Website analytics load nahi hui."
            )
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, [days, reload, retry]);

  useEffect(() => {
    let cancelled = false;
    let timer;

    setLive(null);
    setLiveLoading(true);
    setLiveError("");

    async function load() {
      try {
        const response = await api.get(
          "/Superadmin/website-realtime",
          {
            timeout: 60000
          }
        );

        const result = response.data;

        if (
          !result?.success ||
          typeof result.data?.users !== "number"
        ) {
          throw new Error(
            "Realtime report ka response sahi nahi mila."
          );
        }

        if (!cancelled) {
          setLive(result.data);
          setLiveError("");
        }
      } catch (err) {
        if (!cancelled) {
          setLive(null);
          setLiveError(
            errorMessage(
              err,
              "Realtime report unavailable."
            )
          );
        }
      } finally {
        if (!cancelled) {
          setLiveLoading(false);
          timer = setTimeout(load, 60000);
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [reload, retry]);

  const rows = useMemo(
    () =>
      (data?.daily || []).map(row => ({
        ...row,
        date: new Date(`${row.date}T12:00:00`)
      })),
    [data]
  );

  const metrics = [
    [
      "users",
      "Active users",
      data?.summary.users,
      Users
    ],
    [
      "sessions",
      "Sessions",
      data?.summary.sessions,
      Activity
    ],
    [
      "views",
      "Page views",
      data?.summary.views,
      Eye
    ],
    [
      "engagement",
      "Engagement rate",
      data?.summary.engagement,
      Activity
    ]
  ];

  const channels = data?.channels || [];
  const countries = data?.countries || [];
  const devices = data?.devices || [];
  const pages = data?.pages || [];

  const palette = [
    "#AA8439",
    "#D1B579",
    "#6F887D",
    "#8A9CB4",
    "#D4DAE1"
  ];

  const pct = value =>
    `${Number(value || 0).toFixed(1)}%`;

  const empty = loading
    ? "Loading Google Analytics…"
    : error
      ? "Report unavailable."
      : "No data returned for this period.";

  const emptyView = (
    <p className="px-5 py-10 text-center text-xs text-slate-400">
      {empty}
    </p>
  );

  const leadDevice = devices[0];

  let running = 0;

  const stops = devices.map((device, index) => {
    const start = running;
    running += device.percentage;

    return (
      `${palette[index % palette.length]} ` +
      `${start}% ${running}%`
    );
  });

  const deviceBackground =
    stops.length &&
    devices.some(device => device.sessions > 0)
      ? `conic-gradient(${stops.join(", ")})`
      : "#E8EBEF";

  const liveMaximum = Math.max(
    1,
    ...(live?.minutes || []).map(item => item.users)
  );

  const maxCountry = Math.max(
    1,
    ...countries.map(country => country.users)
  );

  const formatPeriodDate = value =>
    dateLabel(new Date(`${value}T12:00:00`));

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67D2D]">
            TRUEE · WEBSITE INSIGHTS
          </p>

          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Understand your audience.
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Discover how people find, explore and return
            to your store.
          </p>
        </div>

        <a
          href="https://analytics.google.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600"
        >
          Open Google Analytics
          <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-[#FAF5E9] p-3 text-[#A67D2D]">
            <Globe2 size={18} />
          </span>

          <div>
            <p className="text-sm font-semibold">
              TRUEE Website
            </p>
            <p className="mt-1 text-xs text-slate-400">
              truee.in
            </p>
          </div>

          <span className="ml-2 rounded-md bg-[#FAF5E9] px-2 py-1 text-[10px] font-semibold text-[#A67D2D]">
            GA4
          </span>
        </div>

        <label className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-600">
          <CalendarDays size={15} />
          <span className="sr-only">
            Website date range
          </span>

          <select
            value={days}
            onChange={event =>
              setDays(Number(event.target.value))
            }
            className="bg-transparent outline-none"
          >
            <option value={7}>Last 7 days</option>
            <option value={28}>Last 28 days</option>
            <option value={90}>Last 90 days</option>
          </select>
        </label>
      </div>

      {error ? (
        <Notice
          message={error}
          onRetry={() => setRetry(value => value + 1)}
        />
      ) : (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[#EBE1CC] bg-[#FBF8F0] p-4 text-xs leading-6 text-[#8B713E]"
        >
          <Info size={17} className="mt-1 shrink-0" />

          <p>
            {loading
              ? "Loading real Google Analytics reports…"
              : `Connected to GA4 property ${data.propertyId}. Report time zone: ${data.period.timeZone}. Today's standard reports may still be processing.`}
          </p>
        </div>
      )}

      {data?.notices?.map(message => (
        <p
          key={message}
          className="rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800"
        >
          {message}
        </p>
      ))}

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {metrics.map(([key, label, value, Icon]) => (
          <button
            type="button"
            key={key}
            onClick={() => setMetric(key)}
            aria-pressed={metric === key}
            className={`min-w-0 rounded-2xl border bg-white p-5 text-left shadow-sm transition focus-visible:outline-2 focus-visible:outline-[#A67D2D] ${
              metric === key
                ? "border-[#B99A59]"
                : "border-slate-200"
            }`}
          >
            <span className="flex items-center justify-between gap-2 text-xs text-slate-500">
              {label}
              <Icon
                size={16}
                className="shrink-0 text-[#A67D2D]"
              />
            </span>

            <strong className="mt-5 block break-words text-2xl font-semibold tracking-tight sm:text-3xl">
              {value == null
                ? "—"
                : key === "engagement"
                  ? pct(value)
                  : number(value)}
            </strong>

            <span className="mt-3 block text-[10px] leading-5 text-slate-400">
              {loading
                ? "Loading…"
                : error
                  ? "Report unavailable"
                  : "Google Analytics · selected period"}
            </span>
          </button>
        ))}
      </div>

      {data &&
        data.summary.users === 0 &&
        data.summary.views === 0 && (
          <p className="rounded-xl border border-slate-200 bg-white p-4 text-xs leading-6 text-slate-500">
            GA4 returned zero activity for this period.
            The connection works; verify that the website
            tracking tag is sending data to this property.
          </p>
        )}

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <Panel
            title="Audience overview"
            sub={
              data
                ? `${formatPeriodDate(
                    data.period.startDate
                  )} – ${formatPeriodDate(
                    data.period.endDate
                  )} · ${
                    metrics.find(
                      item => item[0] === metric
                    )[1]
                  }`
                : "Website activity over time"
            }
          >
            {rows.length ? (
              <div className="px-3 pt-4">
                <Trend rows={rows} metric={metric} />
              </div>
            ) : (
              <div className="flex min-h-60 items-center justify-center">
                {emptyView}
              </div>
            )}

            <p className="mx-5 border-t border-slate-100 py-4 text-[11px] leading-5 text-slate-400">
              Select a card to switch metrics. Period users
              come directly from GA4; a person may appear
              on multiple days.
            </p>
          </Panel>
        </div>

        <section className="rounded-2xl bg-[#203C34] p-6 text-white">
          <p className="flex items-center gap-2 text-[10px] tracking-[0.2em] text-[#BCD0C5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C5B27B]" />
            GA4 REALTIME
          </p>

          <h3 className="mt-5 text-xl leading-8">
            People exploring
            <br />
            your store, right now.
          </h3>

          <p className="mt-5 text-5xl font-medium">
            {live ? number(live.users) : "—"}
          </p>

          <p className="mt-2 text-xs text-[#B6C9BF]">
            Active users in the last 30 minutes
          </p>

          <div
            className="mt-6 flex h-20 items-end gap-1 border-b border-white/10"
            role="img"
            aria-label="GA4 active users per minute over the last 30 minutes"
          >
            {(live?.minutes || []).map(item => (
              <span
                key={item.minutesAgo}
                title={`${item.minutesAgo} minutes ago: ${item.users} users`}
                className="min-w-0 flex-1 rounded-t-sm bg-[#C6B27D]"
                style={{
                  height: `${
                    (item.users / liveMaximum) * 80
                  }px`
                }}
              />
            ))}
          </div>

          <div className="mt-2 flex justify-between text-[10px] text-[#9FB8AA]">
            <span>30 min ago</span>
            <span>Now</span>
          </div>

          <p className="mt-5 border-t border-white/10 pt-4 text-[10px] leading-5 text-[#A8BEB1]">
            {liveError ||
              (liveLoading
                ? "Loading realtime report…"
                : `Updated ${new Date(
                    live.updatedAt
                  ).toLocaleTimeString(
                    "en-IN"
                  )}. Refreshes every minute.`)}
          </p>
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Panel
          title="Where visitors come from"
          sub="Sessions by channel"
        >
          {channels.length ? (
            <div className="p-5 pt-2">
              <div className="mb-5 flex h-3 overflow-hidden rounded-full">
                {channels.map((item, index) => (
                  <span
                    key={item.name}
                    style={{
                      width: `${item.percentage}%`,
                      background:
                        palette[index % palette.length]
                    }}
                  />
                ))}
              </div>

              {channels.map((item, index) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 border-b border-slate-50 py-2.5 text-xs"
                >
                  <span className="flex items-center gap-2 text-slate-500">
                    <i
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{
                        background:
                          palette[index % palette.length]
                      }}
                    />
                    {item.name}
                  </span>

                  <span
                    className="whitespace-nowrap"
                    title={`${number(item.sessions)} sessions`}
                  >
                    {pct(item.percentage)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            emptyView
          )}
        </Panel>

        <Panel
          title="Your global audience"
          sub="Top countries by active users"
        >
          {countries.length ? (
            <div className="space-y-5 p-5 pt-2">
              {countries.map(item => (
                <div key={item.name}>
                  <div className="mb-2 flex justify-between gap-2 text-xs">
                    <span className="text-slate-500">
                      {item.name}
                    </span>

                    <span>{number(item.users)}</span>
                  </div>

                  <div className="h-1 rounded-full bg-slate-100">
                    <div
                      className="h-1 rounded-full bg-[#BD9C5D]"
                      style={{
                        width: `${
                          (item.users / maxCountry) * 100
                        }%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            emptyView
          )}
        </Panel>

        <Panel
          title="How they browse"
          sub="Sessions by device"
        >
          <div className="p-5 pt-2">
            <div
              className="mx-auto mb-5 flex h-36 w-36 items-center justify-center rounded-full"
              style={{
                background: deviceBackground
              }}
            >
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                <Smartphone
                  size={20}
                  className="text-[#A67D2D]"
                />

                <strong className="mt-1 text-2xl">
                  {data
                    ? pct(leadDevice?.percentage || 0)
                    : "—"}
                </strong>

                <span className="text-[10px] capitalize text-slate-400">
                  {leadDevice?.name ||
                    (data
                      ? "No sessions"
                      : "Awaiting data")}
                </span>
              </div>
            </div>

            {devices.length ? (
              devices.map(item => (
                <div
                  key={item.name}
                  className="flex justify-between border-b border-slate-50 py-2 text-xs"
                >
                  <span className="flex items-center gap-2 capitalize text-slate-500">
                    {item.name === "mobile" ? (
                      <Smartphone size={14} />
                    ) : (
                      <Monitor size={14} />
                    )}

                    {item.name}
                  </span>

                  <span
                    title={`${number(item.sessions)} sessions`}
                  >
                    {pct(item.percentage)}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-center text-xs text-slate-400">
                {empty}
              </p>
            )}
          </div>
        </Panel>
      </div>

      <Panel
        title="Pages your audience loves"
        sub="Most viewed page titles and paths"
      >
        {pages.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[440px] text-left text-xs">
              <thead className="border-y border-slate-100 bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-5 py-3">
                    Page / path
                  </th>
                  <th className="px-5 py-3 text-right">
                    Views
                  </th>
                  <th className="px-5 py-3 text-right">
                    Share
                  </th>
                </tr>
              </thead>

              <tbody>
                {pages.map((item, index) => (
                  <tr
                    key={`${item.path}-${index}`}
                    className="border-b border-slate-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-700">
                        {item.title}
                      </p>

                      <p className="mt-1 break-all text-[10px] text-slate-400">
                        {item.path}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-right text-slate-600">
                      {number(item.views)}
                    </td>

                    <td className="px-5 py-4 text-right text-[#A67D2D]">
                      {pct(item.percentage)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          emptyView
        )}
      </Panel>

      <p className="text-[10px] leading-5 text-slate-400">
        {data
          ? `GA4 report updated ${new Date(
              data.updatedAt
            ).toLocaleString("en-IN")}. `
          : ""}
        Website filters apply above. Existing store reports
        below retain their original reporting periods.
      </p>
    </div>
  );
}

export default function Analytics() {
  const [platform, setPlatform] = useState(null);
  const [store, setStore] = useState(null);

  const [platformError, setPlatformError] = useState("");
  const [storeError, setStoreError] = useState("");

  const [platformLoading, setPlatformLoading] =
    useState(true);
  const [storeLoading, setStoreLoading] = useState(true);

  const [reload, setReload] = useState(0);

  useEffect(() => {
    let cancelled = false;

    setPlatformLoading(true);
    setStoreLoading(true);
    setPlatformError("");
    setStoreError("");

    async function loadPlatform() {
      try {
        const { data } = await api.get(
          "/Superadmin/analytics"
        );

        if (!data?.success || !data.data?.users) {
          throw new Error(
            "Platform analytics ka response sahi nahi mila."
          );
        }

        if (!cancelled) setPlatform(data.data);
      } catch (err) {
        if (!cancelled) {
          setPlatformError(
            errorMessage(
              err,
              "Platform analytics load nahi hui."
            )
          );
        }
      } finally {
        if (!cancelled) setPlatformLoading(false);
      }
    }

    async function loadStore() {
      try {
        const { data } = await api.get(
          "/admin/dashboard-stats"
        );

        if (!data?.success || !data.stats) {
          throw new Error(
            "Store analytics ka response sahi nahi mila."
          );
        }

        if (!cancelled) setStore(data.stats);
      } catch (err) {
        if (!cancelled) {
          setStoreError(
            errorMessage(
              err,
              "Store analytics load nahi hui."
            )
          );
        }
      } finally {
        if (!cancelled) setStoreLoading(false);
      }
    }

    void loadPlatform();
    void loadStore();

    return () => {
      cancelled = true;
    };
  }, [reload]);

  const refresh = () =>
    setReload(previous => previous + 1);

  const loading = platformLoading || storeLoading;

  const dailySales = Array.isArray(store?.dailySales)
    ? store.dailySales
    : [];

  const salesTotal = dailySales.reduce(
    (sum, day) => sum + Number(day.revenue || 0),
    0
  );

  return (
    <div className="space-y-9 text-slate-900">
      <title>Analytics | Truee Super Admin</title>
      <meta name="robots" content="noindex,nofollow" />

      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Analytics
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Website audience and business performance.
          </p>
        </div>

        <button
          type="button"
          onClick={refresh}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />

          {loading ? "Loading..." : "Refresh reports"}
        </button>
      </header>

      <WebsiteOverview reload={reload} />

      <div className="border-t border-slate-200 pt-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A67D2D]">
          Business reports
        </p>

        <p className="mt-2 text-sm text-slate-500">
          Your existing team, customer and store data.
        </p>
      </div>

      <Section
        title="Team & Customers"
        description="Registered accounts and their current status."
      >
        {platformLoading ? (
          <Loading />
        ) : platformError ? (
          <Notice
            message={platformError}
            onRetry={refresh}
          />
        ) : platform ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              [
                "Total Admins",
                platform.users.totalAdmins,
                ShieldCheck
              ],
              [
                "Active Admins",
                platform.users.activeAdmins,
                UserCheck
              ],
              [
                "Suspended Admins",
                platform.users.suspendedAdmins,
                UserX
              ],
              [
                "Total Customers",
                platform.users.totalCustomers,
                Users
              ],
              [
                "Active Customers",
                platform.users.activeCustomers,
                UserCheck
              ]
            ].map(([label, value, Icon]) => (
              <Card
                key={label}
                label={label}
                value={number(value)}
                icon={Icon}
              />
            ))}
          </div>
        ) : null}
      </Section>

      <Section
        title="Orders & Products"
        description="Current totals across the store."
      >
        {storeLoading ? (
          <Loading />
        ) : storeError ? (
          <Notice
            message={storeError}
            onRetry={refresh}
          />
        ) : store ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              [
                "Total Orders",
                store.orderCount,
                ShoppingBag,
                "All recorded orders."
              ],
              [
                "Pending Orders",
                store.pendingOrders,
                Clock,
                "Pending, confirmed, processing or packed."
              ],
              [
                "Delivered Orders",
                store.deliveredOrders,
                CheckCircle,
                "Orders marked Delivered or Completed."
              ],
              [
                "Cancelled Orders",
                store.cancelledOrders,
                XCircle
              ],
              [
                "Total Products",
                store.productCount,
                Package
              ]
            ].map(([label, value, Icon, sub]) => (
              <Card
                key={label}
                label={label}
                value={number(value)}
                icon={Icon}
                sub={sub}
              />
            ))}
          </div>
        ) : null}
      </Section>

      {!storeLoading && !storeError && store && (
        <>
          <Section
            title="Paid Order Value"
            description="Value of orders currently marked Paid, grouped by order creation date. Refunds are not deducted separately."
          >
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                [
                  "All Time",
                  store.totalRevenue,
                  "All orders marked Paid."
                ],
                [
                  "This Month",
                  store.monthRevenue,
                  "Paid orders created this month."
                ],
                [
                  "Today",
                  store.todayRevenue,
                  "Paid orders created today."
                ],
                [
                  "Yesterday",
                  store.yesterdayRevenue,
                  "Paid orders created yesterday."
                ]
              ].map(([label, value, sub]) => (
                <Card
                  key={label}
                  label={label}
                  value={currency(value)}
                  icon={IndianRupee}
                  sub={sub}
                />
              ))}
            </div>
          </Section>

          <Section
            title="Recent Paid Orders"
            description="Daily totals returned for the last seven days."
          >
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap justify-between gap-3 border-b border-slate-100 p-5">
                <p className="text-sm text-slate-500">
                  Paid order value in this period
                </p>

                <p className="text-xl font-semibold">
                  {currency(salesTotal)}
                </p>
              </div>

              {dailySales.length ? (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[420px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th
                          scope="col"
                          className="px-5 py-4"
                        >
                          Order date
                        </th>
                        <th
                          scope="col"
                          className="px-5 py-4"
                        >
                          Paid orders
                        </th>
                        <th
                          scope="col"
                          className="px-5 py-4 text-right"
                        >
                          Value
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {dailySales.map(day => (
                        <tr key={day._id}>
                          <td className="px-5 py-4 text-slate-600">
                            {day._id}
                          </td>

                          <td className="px-5 py-4 text-slate-600">
                            {number(day.orders)}
                          </td>

                          <td className="px-5 py-4 text-right font-semibold">
                            {currency(day.revenue)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="px-5 py-12 text-center text-sm text-slate-500">
                  No paid orders recorded in this period.
                </p>
              )}
            </div>
          </Section>
        </>
      )}

      {!platformLoading &&
        !platformError &&
        platform && (
          <Section title="Company">
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row">
              <div className="flex items-start gap-4">
                <span className="rounded-xl bg-[#FAF5E9] p-3 text-[#A67D2D]">
                  <Building2 size={23} />
                </span>

                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">
                    {platform.company?.companyName ||
                      "Company name not added"}
                  </h3>

                  <p className="mt-1 text-sm text-[#967025]">
                    {platform.company?.brandName ||
                      "Brand name not added"}
                  </p>

                  <p className="mt-3 break-all text-sm text-slate-500">
                    {platform.company?.contactEmail ||
                      "Contact email not added"}
                  </p>

                  {platform.company?.createdAt && (
                    <p className="mt-2 text-xs text-slate-400">
                      Registered on{" "}
                      {Number.isNaN(
                        new Date(
                          platform.company.createdAt
                        ).getTime()
                      )
                        ? "Not available"
                        : new Date(
                            platform.company.createdAt
                          ).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric"
                          })}
                    </p>
                  )}
                </div>
              </div>

              <Link
                to="/superadmin/company-profile"
                className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-[#967025]"
              >
                Company Profile
                <ArrowRight size={16} />
              </Link>
            </div>
          </Section>
        )}
    </div>
  );
}