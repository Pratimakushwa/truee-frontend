

// import {
//   useEffect,
//   useRef,
//   useState,
// } from 'react';

// import {
//   ImagePlus,
//   Loader2,
//   Plus,
//   Save,
//   Sparkles,
//   Trash2,
//   RefreshCw,
// } from 'lucide-react';

// import api from '../../utils/axiosInstance';

// import {
//   DecorationLayer,
// } from '../../components/FestivalDecorations';

// const defaultAnimation = () => ({
//   enabled: false,
//   type: 'snow',
//   target: 'hero',
//   density: 35,
//   speed: 1,
//   showOnMobile: true,
//   santa: false,
//   santaImageUrl: '',
// });
// const empty = () => ({
//   campaignName: '',
//   festivalName: '',
//   startDate: '',
//   endDate: '',
//   isActive: false,
//   decorations: [],
//   animation: defaultAnimation(),
// });

// const positions = [
//   'top-left',
//   'top-center',
//   'top-right',
//   'bottom-left',
//   'bottom-center',
//   'bottom-right',
// ];

// const field =
//   'mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 outline-none focus:border-[#C8A253] focus:ring-2 focus:ring-[#C8A253]/15';

// const button =
//   'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold transition hover:bg-slate-50 disabled:opacity-50';

// const errorMessage = (error) =>
//   error.response?.data?.message ||
//   error.message ||
//   'Request failed.';

// function localDate(value) {
//   if (!value) return '';

//   const date = new Date(value);

//   if (!Number.isFinite(date.getTime())) {
//     return '';
//   }

//   return new Date(
//     date.getTime() -
//       date.getTimezoneOffset() * 60000
//   )
//     .toISOString()
//     .slice(0, 16);
// }

// function stateLabel(theme) {
//   if (!theme.isActive) return 'OFF';

//   if (
//     theme.endDate &&
//     new Date(theme.endDate) <= new Date()
//   ) {
//     return 'Expired';
//   }

//   if (
//     theme.startDate &&
//     new Date(theme.startDate) > new Date()
//   ) {
//     return 'Scheduled';
//   }

//   return 'Live';
// }

// function notifyStorefront() {
//   window.dispatchEvent(
//     new Event('truee-theme-updated')
//   );

//   try {
//     localStorage.setItem(
//       'truee-theme-updated',
//       String(Date.now())
//     );
//   } catch {
//     // Storage can be disabled.
//   }
// }

// export default function AdminThemeManager() {
//   const [form, setForm] = useState(empty);
//   const [editingId, setEditingId] = useState(null);
//   const [themes, setThemes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [busy, setBusy] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [notice, setNotice] = useState(null);
//   const [previewTarget, setPreviewTarget] = useState('hero');
//   const [loadError, setLoadError] = useState('');

//   const formRef = useRef(null);
//   const busyRef = useRef(false);
//   const uploadRef = useRef(false);
//   const requestRef = useRef(0);

//   const disabled = busy || uploading;

//   async function load() {
//     const requestId = ++requestRef.current;

//     setLoading(true);
//     setLoadError('');

//     try {
//       const { data } = await api.get('/theme/manage');

//       if (
//         !data?.success ||
//         !Array.isArray(data.data)
//       ) {
//         throw new Error(
//           'Campaign list could not be loaded.'
//         );
//       }

//       if (requestId === requestRef.current) {
//         setThemes(data.data);
//       }
//     } catch (error) {
//       if (requestId === requestRef.current) {
//         setLoadError(errorMessage(error));
//       }
//     } finally {
//       if (requestId === requestRef.current) {
//         setLoading(false);
//       }
//     }
//   }

//   useEffect(() => {
//     void load();

//     return () => {
//       requestRef.current += 1;
//     };
//   }, []);

//   function update(key, value) {
//     setForm((previous) => ({
//       ...previous,
//       [key]: value,
//     }));
//   }

//   function updateAnimation(key, value) {
//     setForm((previous) => ({
//       ...previous,

//       animation: {
//         ...previous.animation,
//         [key]: value,
//       },
//     }));
//   }

//   function reset() {
//     setEditingId(null);
//     setForm(empty());
//     setNotice(null);
//   }

//   function edit(theme) {
//     setEditingId(theme._id);
//     setNotice(null);

//     setForm({
//       campaignName: theme.campaignName || '',
//       festivalName: theme.festivalName || '',
//       startDate: localDate(theme.startDate),
//       endDate: localDate(theme.endDate),
//       isActive: theme.isActive === true,

//       animation: {
//         ...defaultAnimation(),
//         ...theme.animation,
//       },

//       decorations: (theme.decorations || []).map(
//         (item) => ({
//           imageUrl: item.imageUrl,
//           target: item.target,
//           position: item.position,
//           width: item.width ?? 140,
//           mobileWidth: item.mobileWidth ?? 64,
//           opacity: item.opacity ?? 100,
//           showOnMobile: item.showOnMobile !== false,
//         })
//       ),
//     });

//     formRef.current?.scrollIntoView({
//       behavior: 'smooth',
//       block: 'start',
//     });
//   }

// async function upload(event, destination = 'decoration') {
//   const image = event.target.files?.[0];
//   event.target.value = '';

//   if (!image || uploadRef.current || busyRef.current) return;

//   if (
//     destination !== 'santa' &&
//     form.decorations.length >= 8
//   ) {
//     setNotice({
//       error: true,
//       text: 'Maximum 8 images per campaign.',
//     });
//     return;
//   }

//   const allowedTypes = [
//     'image/png',
//     'image/jpeg',
//     'image/webp',
//     'image/gif',
//     'image/svg+xml',
//   ];

//   const svgFile = /\.svg$/i.test(image.name);

//   if (
//     (!allowedTypes.includes(image.type) && !svgFile) ||
//     image.size > 5 * 1024 * 1024
//   ) {
//     setNotice({
//       error: true,
//       text: 'Choose an SVG, PNG, JPG, WebP or GIF up to 5 MB.',
//     });
//     return;
//   }

//   uploadRef.current = true;
//   setUploading(true);
//   setNotice(null);

//   try {
//     const body = new FormData();
//     body.append('image', image);

//     const { data } = await api.post('/theme/upload', body, {
//       headers: {
//         'Content-Type': 'multipart/form-data',
//       },
//     });

//     if (!data?.success || !data.imageUrl) {
//       throw new Error('Image upload failed.');
//     }

//     if (destination === 'santa') {
//       setForm((previous) => ({
//         ...previous,
//         animation: {
//           ...previous.animation,
//           santa: true,
//           santaImageUrl: data.imageUrl,
//         },
//       }));
//     } else {
//       setForm((previous) => ({
//         ...previous,
//         decorations: [
//           ...previous.decorations,
//           {
//             imageUrl: data.imageUrl,
//             target: previewTarget,
//             position: 'bottom-right',
//             width: 140,
//             mobileWidth: 64,
//             opacity: 100,
//             showOnMobile: true,
//           },
//         ],
//       }));
//     }

//     setNotice({
//       error: false,
//       text:
//         destination === 'santa'
//           ? 'Moving Santa uploaded. Save campaign to apply.'
//           : 'Image uploaded. Save campaign to apply.',
//     });
//   } catch (error) {
//     setNotice({
//       error: true,
//       text: errorMessage(error),
//     });
//   } finally {
//     uploadRef.current = false;
//     setUploading(false);
//   }
// }

//   function changeImage(index, key, value) {
//     setForm((previous) => ({
//       ...previous,

//       decorations:
//         previous.decorations.map(
//           (item, i) =>
//             i === index
//               ? {
//                   ...item,
//                   [key]: value,
//                 }
//               : item
//         ),
//     }));
//   }

//   async function save(event) {
//     event.preventDefault();

//     if (
//       busyRef.current ||
//       uploadRef.current
//     ) {
//       return;
//     }

//     if (
//       !form.campaignName.trim() ||
//       !form.festivalName.trim()
//     ) {
//       setNotice({
//         error: true,

//         text:
//           'Enter the campaign name and festival name.',
//       });

//       return;
//     }

//     if (
//       form.startDate &&
//       form.endDate &&
//       new Date(form.startDate) >=
//         new Date(form.endDate)
//     ) {
//       setNotice({
//         error: true,

//         text:
//           'End time must be after start time.',
//       });

//       return;
//     }

//     busyRef.current = true;

//     setBusy(true);
//     setNotice(null);

//     try {
//       const payload = {
//         ...form,

//         campaignName:
//           form.campaignName.trim(),

//         festivalName:
//           form.festivalName.trim(),

//         startDate: form.startDate
//           ? new Date(
//               form.startDate
//             ).toISOString()
//           : null,

//         endDate: form.endDate
//           ? new Date(
//               form.endDate
//             ).toISOString()
//           : null,
//       };

//       const { data } = editingId
//         ? await api.put(
//             `/theme/${editingId}`,
//             payload
//           )
//         : await api.post(
//             '/theme/create',
//             payload
//           );

//       if (
//         !data?.success ||
//         !data.data?._id
//       ) {
//         throw new Error(
//           'Campaign save was not confirmed.'
//         );
//       }

//       setEditingId(data.data._id);

//       notifyStorefront();

//       setNotice({
//         error: false,

//         text: form.isActive
//           ? 'Saved. Decorations appear while this campaign is active and within its dates.'
//           : 'Saved as OFF. Decorations are hidden on the website.',
//       });

//       await load();
//     } catch (error) {
//       setNotice({
//         error: true,
//         text: errorMessage(error),
//       });
//     } finally {
//       busyRef.current = false;
//       setBusy(false);
//     }
//   }

//   async function toggle(theme) {
//     if (
//       busyRef.current ||
//       uploadRef.current
//     ) {
//       return;
//     }

//     busyRef.current = true;

//     setBusy(true);

//     try {
//       const { data } = await api.patch(
//         `/theme/${theme._id}/status`,
//         {
//           isActive: !theme.isActive,
//         }
//       );

//       if (!data?.success) {
//         throw new Error(
//           'Status was not saved.'
//         );
//       }

//       if (editingId === theme._id) {
//         update(
//           'isActive',
//           data.data.isActive
//         );
//       } else if (
//         data.data.isActive &&
//         editingId
//       ) {
//         update('isActive', false);
//       }

//       notifyStorefront();

//       setNotice({
//         error: false,

//         text: data.data.isActive
//           ? 'Campaign enabled. Only one campaign can be enabled at a time.'
//           : 'Campaign switched OFF.',
//       });

//       await load();
//     } catch (error) {
//       setNotice({
//         error: true,
//         text: errorMessage(error),
//       });
//     } finally {
//       busyRef.current = false;
//       setBusy(false);
//     }
//   }

//   return (
//     <div className="mx-auto max-w-7xl space-y-6 text-slate-900">
//       <title>
//         Festival Decorations | TRUEE Admin
//       </title>

//       <meta
//         name="robots"
//         content="noindex,nofollow"
//       />

//       <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//         <div>
//           <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A67D2D]">
//             TRUEE · Seasonal studio
//           </p>

//           <h1 className="mt-2 text-3xl font-semibold tracking-tight">
//             Festival Decorations
//           </h1>

//           <p className="mt-2 text-sm text-slate-500">
//             Manage festival colours, images
//             and animations from here.
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={reset}
//           disabled={disabled}
//           className={button}
//         >
//           <Plus size={17} />
//           New campaign
//         </button>
//       </header>

//       <div className="flex gap-3 rounded-2xl border border-[#EADFC4] bg-[#FCFAF3] p-4 text-sm leading-6 text-[#7F652F]">
//         <Sparkles
//           size={20}
//           className="mt-0.5 shrink-0"
//         />

//         <p>
//           ON + Save applies the festival look.
//           OFF restores the original website.
//           Dates are optional. Enabling one
//           campaign switches other campaigns OFF.
//         </p>
//       </div>

//       {notice && (
//         <div
//           role={
//             notice.error
//               ? 'alert'
//               : 'status'
//           }
//           className={`rounded-xl border p-4 text-sm ${
//             notice.error
//               ? 'border-red-200 bg-red-50 text-red-700'
//               : 'border-emerald-200 bg-emerald-50 text-emerald-800'
//           }`}
//         >
//           {notice.text}
//         </div>
//       )}

//       <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
//         <form
//           ref={formRef}
//           onSubmit={save}
//           className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
//         >
//           <div className="mb-6 flex items-center justify-between gap-3">
//             <h2 className="text-lg font-semibold">
//               {editingId
//                 ? 'Edit campaign'
//                 : 'Create campaign'}
//             </h2>

//             <span
//               className={`rounded-full px-3 py-1 text-xs font-semibold ${
//                 form.isActive
//                   ? 'bg-emerald-50 text-emerald-700'
//                   : 'bg-slate-100 text-slate-500'
//               }`}
//             >
//               {form.isActive
//                 ? 'ON after save'
//                 : 'OFF'}
//             </span>
//           </div>

//           <fieldset
//             disabled={disabled}
//             className="min-w-0 space-y-5 disabled:opacity-70"
//           >
//             <label className="block text-sm font-medium">
//               Campaign name

//               <input
//                 required
//                 maxLength={120}
//                 value={form.campaignName}
//                 onChange={(event) =>
//                   update(
//                     'campaignName',
//                     event.target.value
//                   )
//                 }
//                 className={field}
//               />
//             </label>

//             <label className="block text-sm font-medium">
//               Festival / occasion

//               <input
//                 required
//                 maxLength={80}
//                 value={form.festivalName}
//                 onChange={(event) =>
//                   update(
//                     'festivalName',
//                     event.target.value
//                   )
//                 }
//                 className={field}
//               />
//             </label>

//             <div className="grid gap-4 sm:grid-cols-2">
//               <label className="block text-sm font-medium">
//                 Start date & time · optional

//                 <input
//                   type="datetime-local"
//                   value={form.startDate}
//                   onChange={(event) =>
//                     update(
//                       'startDate',
//                       event.target.value
//                     )
//                   }
//                   className={field}
//                 />
//               </label>

//               <label className="block text-sm font-medium">
//                 End date & time · optional

//                 <input
//                   type="datetime-local"
//                   value={form.endDate}
//                   onChange={(event) =>
//                     update(
//                       'endDate',
//                       event.target.value
//                     )
//                   }
//                   className={field}
//                 />
//               </label>
//             </div>

//             <p className="text-xs text-slate-500">
//               Times use your computer&apos;s
//               local time zone.
//             </p>

//             <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
//               <span>
//                 <span className="block text-sm font-semibold">
//                   Activate campaign
//                 </span>

//                 <span className="mt-1 block text-xs text-slate-500">
//                   Save to apply this setting.
//                 </span>
//               </span>

//               <input
//                 type="checkbox"
//                 checked={form.isActive}
//                 onChange={(event) =>
//                   update(
//                     'isActive',
//                     event.target.checked
//                   )
//                 }
//                 className="h-5 w-5 accent-[#A67D2D]"
//               />
//             </label>

//             <section
//               aria-label="Code animation settings"
//               className="space-y-4 rounded-2xl border border-[#EADFC4] bg-[#FCFAF4] p-4"
//             >
//               <div>
//                 <h3 className="text-sm font-semibold">
//                   Code animation
//                 </h3>

//                 <p className="mt-1 text-xs leading-5 text-slate-500">
//                   Add snowfall, sparkles or confetti.
//                 </p>
//               </div>

//               <label className="flex items-center justify-between gap-3 text-sm font-medium">
//                 Enable animation

//                 <input
//                   aria-label="Enable animation"
//                   type="checkbox"
//                   checked={form.animation.enabled}
//                   onChange={(event) =>
//                     updateAnimation(
//                       'enabled',
//                       event.target.checked
//                     )
//                   }
//                   className="h-5 w-5 accent-[#A67D2D]"
//                 />
//               </label>

//               <div className="grid gap-3 sm:grid-cols-2">
//                 <label className="text-xs font-medium">
//                   Animation

//                   <select
//                     aria-label="Animation type"
//                     className={field}
//                     value={form.animation.type}
//                     onChange={(event) =>
//                       updateAnimation(
//                         'type',
//                         event.target.value
//                       )
//                     }
//                   >
//                     <option value="snow">
//                       Christmas · Snowfall
//                     </option>

//                     <option value="sparkles">
//                       Diwali · Gold sparkles
//                     </option>

//                     <option value="confetti">
//                       Celebration · Confetti
//                     </option>
//                   </select>
//                 </label>

//                 <label className="text-xs font-medium">
//                   Show animation in

//                   <select
//                     aria-label="Animation location"
//                     className={field}
//                     value={form.animation.target}
//                     onChange={(event) =>
//                       updateAnimation(
//                         'target',
//                         event.target.value
//                       )
//                     }
//                   >
//                     <option value="hero">
//                       Hero
//                     </option>

//                     <option value="header">
//                       Header
//                     </option>

//                     <option value="both">
//                       Hero + Header
//                     </option>
//                   </select>
//                 </label>
//               </div>

//               <label className="block text-xs font-medium">
//                 Particle count ·{' '}
//                 {form.animation.density}

//                 <input
//                   aria-label="Particle count"
//                   type="range"
//                   min={10}
//                   max={80}
//                   step={1}
//                   value={form.animation.density}
//                   onChange={(event) =>
//                     updateAnimation(
//                       'density',
//                       Number(event.target.value)
//                     )
//                   }
//                   className="mt-3 w-full accent-[#A67D2D]"
//                 />
//               </label>

//               <label className="block text-xs font-medium">
//                 Speed · {form.animation.speed}×

//                 <input
//                   aria-label="Animation speed"
//                   type="range"
//                   min={0.5}
//                   max={2}
//                   step={0.1}
//                   value={form.animation.speed}
//                   onChange={(event) =>
//                     updateAnimation(
//                       'speed',
//                       Number(event.target.value)
//                     )
//                   }
//                   className="mt-3 w-full accent-[#A67D2D]"
//                 />
//               </label>

//               <label className="flex items-center gap-2 text-xs text-slate-600">
//                 <input
//                   aria-label="Animation on mobile"
//                   type="checkbox"
//                   checked={
//                     form.animation.showOnMobile
//                   }
//                   onChange={(event) =>
//                     updateAnimation(
//                       'showOnMobile',
//                       event.target.checked
//                     )
//                   }
//                   className="accent-[#A67D2D]"
//                 />

//                 Show animation on mobile
//               </label>

//               {form.animation.type === 'snow' && (
//                 <label className="flex items-center gap-2 text-xs text-slate-600">
//                   <input
//                     aria-label="Moving Santa sleigh"
//                     type="checkbox"
//                     checked={form.animation.santa}
//                     onChange={(event) =>
//                       updateAnimation(
//                         'santa',
//                         event.target.checked
//                       )
//                     }
//                     className="accent-[#A67D2D]"
//                   />

//                   Built-in moving Santa
//                 </label>
//               )}

//               {/* <p className="text-xs leading-5 text-slate-500">
//                 Apna Santa SVG upload kar rahe
//                 ho toh Built-in moving Santa
//                 OFF rakho.
//               </p> */}
//             </section>
//             {form.animation.type === 'snow' && form.animation.santa && (
//   <div className="space-y-3 rounded-xl border border-[#EADFC4] bg-white p-4">
//     <p className="text-sm font-semibold">
//       Moving Santa ki SVG / image
//     </p>

//     <p className="text-xs leading-5 text-slate-500">
//       Yahan apni Santa wali SVG upload karo.
//       Ye sirf chalne wale Santa ki image badlegi.
//     </p>

//     {form.animation.santaImageUrl && (
//       <div className="flex items-center justify-between gap-3">
//         <img
//           src={form.animation.santaImageUrl}
//           alt="Moving Santa preview"
//           className="h-20 w-32 rounded-lg bg-slate-50 object-contain p-2"
//         />

//         <button
//           type="button"
//           disabled={disabled}
//           onClick={() =>
//             updateAnimation('santaImageUrl', '')
//           }
//           className="text-xs font-semibold text-red-600"
//         >
//           Remove moving image
//         </button>
//       </div>
//     )}

//     <label
//       className={`flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#DCCEAA] p-4 text-sm font-semibold text-[#967025] ${
//         disabled
//           ? 'opacity-50'
//           : 'cursor-pointer hover:bg-[#FCFAF4]'
//       }`}
//     >
//       {uploading ? (
//         <Loader2 size={18} className="animate-spin" />
//       ) : (
//         <ImagePlus size={18} />
//       )}

//       {form.animation.santaImageUrl
//         ? 'Change moving Santa image'
//         : 'Upload moving Santa SVG / image'}

//       <input
//         aria-label="Upload moving Santa image"
//         type="file"
//         accept=".svg,image/svg+xml,image/png,image/jpeg,image/webp,image/gif"
//         disabled={disabled}
//         onChange={(event) => upload(event, 'santa')}
//         className="sr-only"
//       />
//     </label>

//     <p className="text-xs leading-5 text-slate-500">
//       Maximum 5 MB. Upload ke baad Save campaign dabao.
//       Khaali chhodne par navbar wali image use hogi.
//     </p>
//   </div>
// )}

//             <div className="border-t border-slate-100 pt-5">
//               <div className="mb-4 flex items-center justify-between gap-2">
//                 <h3 className="text-sm font-semibold">
//                   Decoration images
//                 </h3>

//                 <span className="text-xs text-slate-400">
//                   {form.decorations.length} / 8
//                 </span>
//               </div>

//               <label
//                 className={`flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#DCCEAA] bg-[#FCFAF4] p-6 text-sm font-semibold text-[#967025] ${
//                   disabled ||
//                   form.decorations.length >= 8
//                     ? 'opacity-50'
//                     : 'cursor-pointer hover:bg-[#F6F0E1]'
//                 }`}
//               >
//                 {uploading ? (
//                   <Loader2
//                     size={20}
//                     className="animate-spin"
//                   />
//                 ) : (
//                   <ImagePlus size={20} />
//                 )}

//                 {uploading
//                   ? 'Uploading image...'
//                   : 'Upload decoration image'}

//                 <input
//                   aria-label="Upload decoration image"
//                   type="file"
//                   accept=".svg,image/svg+xml,image/png,image/jpeg,image/webp,image/gif"
//                   onChange={upload}
//                   disabled={
//                     disabled ||
//                     form.decorations.length >= 8
//                   }
//                   className="sr-only"
//                 />
//               </label>

//               <p className="mt-2 text-xs leading-5 text-slate-500">
//                 SVG, PNG, JPG, WebP or GIF ·
//                 up to 5 MB. Your Snowman and
//                 Santa SVGs are supported and
//                 saved as WebP. Other SVG
//                 formats can be exported as
//                 transparent PNG/WebP.
//               </p>
//             </div>

//             {form.decorations.map(
//               (item, index) => (
//                 <div
//                   key={`${item.imageUrl}:${index}`}
//                   className="space-y-4 rounded-2xl border border-slate-200 p-4"
//                 >
//                   <div className="flex items-center gap-3">
//                     <img
//                       src={item.imageUrl}
//                       alt={`Decoration ${index + 1}`}
//                       className="h-16 w-16 rounded-xl bg-slate-100 object-contain p-1"
//                     />

//                     <p className="flex-1 text-sm font-semibold">
//                       Decoration {index + 1}
//                     </p>

//                     <button
//                       type="button"
//                       aria-label={`Remove decoration ${index + 1}`}
//                       onClick={() =>
//                         update(
//                           'decorations',
//                           form.decorations.filter(
//                             (_, i) => i !== index
//                           )
//                         )
//                       }
//                       className="rounded-lg p-2 text-red-500 hover:bg-red-50"
//                     >
//                       <Trash2 size={17} />
//                     </button>
//                   </div>

//                   <div className="grid gap-3 sm:grid-cols-2">
//                     <label className="text-xs font-medium">
//                       Show in

//                       <select
//                         className={field}
//                         value={item.target}
//                         onChange={(event) =>
//                           changeImage(
//                             index,
//                             'target',
//                             event.target.value
//                           )
//                         }
//                       >
//                         <option value="hero">
//                           Hero section
//                         </option>

//                         <option value="header">
//                           Header
//                         </option>
//                       </select>
//                     </label>

//                     <label className="text-xs font-medium">
//                       Position

//                       <select
//                         className={field}
//                         value={item.position}
//                         onChange={(event) =>
//                           changeImage(
//                             index,
//                             'position',
//                             event.target.value
//                           )
//                         }
//                       >
//                         {positions.map(
//                           (position) => (
//                             <option
//                               key={position}
//                               value={position}
//                             >
//                               {position.replace('-', ' ')}
//                             </option>
//                           )
//                         )}
//                       </select>
//                     </label>

//                     <label className="text-xs font-medium">
//                       Desktop width (px)

//                       <input
//                         className={field}
//                         type="number"
//                         required
//                         min={24}
//                         max={500}
//                         value={item.width}
//                         onChange={(event) =>
//                           changeImage(
//                             index,
//                             'width',
//                             event.target.value === ''
//                               ? ''
//                               : Number(
//                                   event.target.value
//                                 )
//                           )
//                         }
//                       />
//                     </label>

//                     <label className="text-xs font-medium">
//                       Mobile width (px)

//                       <input
//                         className={field}
//                         type="number"
//                         required
//                         min={24}
//                         max={200}
//                         value={item.mobileWidth}
//                         onChange={(event) =>
//                           changeImage(
//                             index,
//                             'mobileWidth',
//                             event.target.value === ''
//                               ? ''
//                               : Number(
//                                   event.target.value
//                                 )
//                           )
//                         }
//                       />
//                     </label>
//                   </div>

//                   <label className="block text-xs font-medium">
//                     Opacity · {item.opacity}%

//                     <input
//                       aria-label={`Decoration ${index + 1} opacity`}
//                       type="range"
//                       min={10}
//                       max={100}
//                       value={item.opacity}
//                       onChange={(event) =>
//                         changeImage(
//                           index,
//                           'opacity',
//                           Number(event.target.value)
//                         )
//                       }
//                       className="mt-3 w-full accent-[#A67D2D]"
//                     />
//                   </label>

//                   <label className="flex items-center gap-2 text-xs text-slate-600">
//                     <input
//                       type="checkbox"
//                       checked={item.showOnMobile}
//                       onChange={(event) =>
//                         changeImage(
//                           index,
//                           'showOnMobile',
//                           event.target.checked
//                         )
//                       }
//                       className="accent-[#A67D2D]"
//                     />

//                     Show on mobile
//                   </label>
//                 </div>
//               )
//             )}
//           </fieldset>

//           <button
//             disabled={disabled}
//             type="submit"
//             className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C8A253] px-5 py-3.5 text-sm font-semibold text-slate-950 hover:bg-[#B99243] disabled:opacity-50"
//           >
//             {busy ? (
//               <Loader2
//                 size={17}
//                 className="animate-spin"
//               />
//             ) : (
//               <Save size={17} />
//             )}

//             {busy
//               ? 'Saving...'
//               : 'Save campaign'}
//           </button>
//         </form>

//         <aside className="space-y-4 xl:sticky xl:top-8">
//           <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//             <div className="flex flex-wrap items-center justify-between gap-3">
//               <h2 className="text-lg font-semibold">
//                 Decoration preview
//               </h2>

//               <span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700">
//                 Preview only
//               </span>
//             </div>

//             <div className="my-5 flex gap-2">
//               {['hero', 'header'].map(
//                 (target) => (
//                   <button
//                     disabled={disabled}
//                     type="button"
//                     key={target}
//                     onClick={() =>
//                       setPreviewTarget(target)
//                     }
//                     className={`${button} ${
//                       previewTarget === target
//                         ? 'bg-[#FCFAEF] text-[#967025]'
//                         : 'text-slate-500'
//                     }`}
//                   >
//                     {target === 'hero'
//                       ? 'Hero'
//                       : 'Header'}
//                   </button>
//                 )
//               )}
//             </div>

//             <div
//               className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#102A25] to-[#081310] text-white ${
//                 previewTarget === 'hero'
//                   ? 'h-80'
//                   : 'h-[75px]'
//               }`}
//             >
//               <div className="relative z-10 flex h-full flex-col justify-center px-6">
//                 <p className="text-xs uppercase tracking-[0.3em] text-[#DDC58D]">
//                   TRUEE
//                 </p>

//                 {previewTarget === 'hero' && (
//                   <>
//                     <h3 className="mt-3 max-w-56 text-2xl font-semibold">
//                       {form.campaignName ||
//                         'Your Hero section'}
//                     </h3>

//                     <p className="mt-3 text-xs text-white/60">
//                       {form.festivalName ||
//                         'Festival decoration preview'}
//                     </p>
//                   </>
//                 )}
//               </div>

//            <DecorationLayer
//   decorations={form.decorations}
//   animation={form.animation}
//   festivalName={form.festivalName}
//   target={previewTarget}
// />
//             </div>

//             <p className="mt-4 text-xs leading-6 text-slate-500">
//               Preview shows image placement.
//               Check the homepage after saving
//               to see the full festive header
//               and Hero colours.
//             </p>

//             <a
//               href="/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="mt-4 inline-block text-sm font-semibold text-[#967025] underline underline-offset-4"
//             >
//               Open website
//             </a>
//           </div>
//         </aside>
//       </div>

//       <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//         <div className="mb-5 flex items-center justify-between">
//           <div>
//             <h2 className="text-lg font-semibold">
//               Saved campaigns
//             </h2>

//             <p className="mt-1 text-xs text-slate-500">
//               Showing up to 100 latest campaigns.
//             </p>
//           </div>

//           <button
//             type="button"
//             disabled={disabled || loading}
//             onClick={load}
//             className={button}
//           >
//             <RefreshCw
//               size={16}
//               className={
//                 loading ? 'animate-spin' : ''
//               }
//             />

//             Refresh
//           </button>
//         </div>

//         {loading ? (
//           <p
//             role="status"
//             className="py-8 text-sm text-slate-500"
//           >
//             Loading campaigns...
//           </p>
//         ) : loadError ? (
//           <p
//             role="alert"
//             className="py-6 text-sm text-red-600"
//           >
//             {loadError}
//           </p>
//         ) : !themes.length ? (
//           <p className="py-8 text-sm text-slate-500">
//             No campaigns yet.
//           </p>
//         ) : (
//           <div className="divide-y divide-slate-100">
//             {themes.map((theme) => (
//               <div
//                 key={theme._id}
//                 className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
//               >
//                 <div>
//                   <p className="text-sm font-semibold">
//                     {theme.campaignName}

//                     <span
//                       className={`ml-2 rounded-full px-2 py-1 text-[10px] ${
//                         stateLabel(theme) === 'Live'
//                           ? 'bg-emerald-50 text-emerald-700'
//                           : 'bg-slate-100 text-slate-600'
//                       }`}
//                     >
//                       {stateLabel(theme)}
//                     </span>
//                   </p>

//                   <p className="mt-2 text-xs text-slate-500">
//                     {theme.festivalName}
//                     {' · '}
//                     {(theme.decorations || []).length}
//                     {' images'}
//                   </p>
//                 </div>

//                 <div className="flex gap-2">
//                   <button
//                     type="button"
//                     disabled={disabled}
//                     onClick={() => edit(theme)}
//                     className={button}
//                   >
//                     Edit
//                   </button>

//                   <button
//                     type="button"
//                     disabled={disabled}
//                     onClick={() => toggle(theme)}
//                     className={`${button} ${
//                       theme.isActive
//                         ? 'text-red-600'
//                         : 'text-emerald-700'
//                     }`}
//                   >
//                     {theme.isActive
//                       ? 'Switch OFF'
//                       : 'Switch ON'}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }

import {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  ImagePlus,
  Loader2,
  Plus,
  Save,
  Sparkles,
  Trash2,
  RefreshCw,
} from 'lucide-react';

import api from '../../utils/axiosInstance';

import {
  DecorationLayer,
} from '../../components/FestivalDecorations';

const defaultAnimation = () => ({
  enabled: false,
  type: 'snow',
  target: 'hero',
  density: 30,
  speed: 1,
  fallDurationSeconds: 12,
  particleSize: 4,
  opacity: 0.6,
  color: '#D4AF37',
  showOnMobile: true,
  santa: false,
  santaImageUrl: '',
});
const defaultHero = () => ({
  mode: 'original',
  desktopImageUrl: '',
  mobileImageUrl: '',
  alt: '',
  linkUrl: '',
  ctaLabel: '',
});
const empty = () => ({
  campaignName: '',
  festivalName: '',
  startDate: '',
  endDate: '',
  isActive: false,
  decorations: [],
  hero: defaultHero(),
  animation: defaultAnimation(),
});

const positions = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

const field =
  'mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 outline-none focus:border-[#C8A253] focus:ring-2 focus:ring-[#C8A253]/15';

const button =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold transition hover:bg-slate-50 disabled:opacity-50';

const errorMessage = (error) => {
  const status = error.response?.status;
  const detail = error.response?.data?.message || error.response?.data?.error;
  if (status === 413) return 'Upload too large for the server/proxy. Try a smaller image or increase its upload limit.';
  if (status === 401 || status === 403) return 'Sign in with your Super Admin account and try again.';
  return (typeof detail === 'string' && detail) ||
    (status ? `Request failed (HTTP ${status}).` : error.message) || 'Request failed.';
};

const MAX_BANNER_BYTES = 25 * 1024 * 1024;

// Decode common browser-supported images locally, preserving the aspect ratio.
// Files the browser cannot decode (e.g. some TIFF/HEIC images) are sent to Sharp.
async function prepareBanner(file) {
  let url;
  try {
    const source = /\.svg$/i.test(file.name)
      ? new Blob([file], { type: 'image/svg+xml' })
      : file;
    url = URL.createObjectURL(source);
    const img = new Image();
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    if (!img.naturalWidth || !img.naturalHeight) return file;
    const scale = Math.min(1, 3840 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.88));
    if (!blob || !blob.size || !['image/webp', 'image/png'].includes(blob.type)) return file;
    return new File([blob], blob.type === 'image/webp' ? 'banner.webp' : 'banner.png', { type: blob.type });
  } catch {
    return file;
  } finally {
    if (url) URL.revokeObjectURL(url);
  }
}

function localDate(value) {
  if (!value) return '';
  const ms = new Date(value).getTime();
  return Number.isFinite(ms)
    ? new Date(ms + 330 * 60_000).toISOString().slice(0, 16)
    : '';
}

function dateFromIST(value) {
  return value ? new Date(`${value.length === 16 ? value + ':00' : value}+05:30`) : null;
}

function validLink(value) {
  if (!value) return true;
  if (/^\/(?![\/\\])/.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch { return false; }
}

function stateLabel(theme) {
  if (!theme.isActive) return 'OFF';

  if (
    theme.endDate &&
    new Date(theme.endDate) <= new Date()
  ) {
    return 'Expired';
  }

  if (
    theme.startDate &&
    new Date(theme.startDate) > new Date()
  ) {
    return 'Scheduled';
  }

  return 'Live';
}

function notifyStorefront() {
  window.dispatchEvent(
    new Event('truee-theme-updated')
  );

  try {
    localStorage.setItem(
      'truee-theme-updated',
      String(Date.now())
    );
  } catch {
    // Storage can be disabled.
  }
}

export default function AdminThemeManager() {
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [themes, setThemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState(null);
  const [bannerStatus, setBannerStatus] = useState({});
  const [listNotice, setListNotice] = useState(null);
  const [previewTarget, setPreviewTarget] = useState('hero');
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [loadError, setLoadError] = useState('');

  const formRef = useRef(null);
  const busyRef = useRef(false);
  const uploadRef = useRef(false);
  const requestRef = useRef(0);

  const disabled = busy || uploading;

  async function load() {
    const requestId = ++requestRef.current;

    setLoading(true);
    setLoadError('');

    try {
      const { data } = await api.get('/theme/manage');

      if (
        !data?.success ||
        !Array.isArray(data.data)
      ) {
        throw new Error(
          'Campaign list could not be loaded.'
        );
      }

      if (requestId === requestRef.current) {
        setThemes(data.data);
      }
    } catch (error) {
      if (requestId === requestRef.current) {
        setLoadError(errorMessage(error));
      }
    } finally {
      if (requestId === requestRef.current) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    void load();

    return () => {
      requestRef.current += 1;
    };
  }, []);

  function update(key, value) {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function updateAnimation(key, value) {
    setForm((previous) => ({
      ...previous,

      animation: {
        ...previous.animation,
        [key]: value,
        ...(key === 'density' ? { particleCount: value } : {}),
      },
    }));
  }

  function updateHero(key, value) {
    setForm(previous => ({ ...previous, hero: { ...previous.hero, [key]: value } }));
  }

  function reset() {
    setEditingId(null);
    setForm(empty());
    setBannerStatus({});
    setNotice(null);
  }

  function edit(theme) {
    setEditingId(theme._id);
    setBannerStatus({});
    setNotice(null);

    setForm({
      campaignName: theme.campaignName || '',
      festivalName: theme.festivalName || '',
      startDate: localDate(theme.startDate),
      endDate: localDate(theme.endDate),
      isActive: theme.isActive === true,
      hero: { ...defaultHero(), ...theme.hero },

      animation: {
        ...defaultAnimation(),
        ...theme.animation,
        density: theme.animation?.particleCount ?? theme.animation?.density ?? 30,
      },

      decorations: (theme.decorations || []).map(
        (item) => ({
          imageUrl: item.imageUrl,
          enabled: item.enabled !== false,
          target: item.target,
          position: item.position,
          width: item.width ?? 140,
          mobileWidth: item.mobileWidth ?? 64,
          opacity: item.opacity ?? 100,
          showOnMobile: item.showOnMobile !== false,
        })
      ),
    });

    formRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

async function upload(event, destination = 'decoration') {
  const image = event.target.files?.[0];
  event.target.value = '';

  if (!image || uploadRef.current || busyRef.current) return;

  if (
    destination === 'decoration' &&
    form.decorations.length >= 8
  ) {
    setNotice({
      error: true,
      text: 'Maximum 8 images per campaign.',
    });
    return;
  }

  const isHero = ['desktop', 'mobile'].includes(destination);
  const allowedTypes = [
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'image/svg+xml',
  ];

  const svgFile = /\.svg$/i.test(image.name);
  const report = (error, text) => {
    setNotice({ error, text });
    if (isHero) setBannerStatus(previous => ({
      ...previous, [destination]: { error, text, pending: false },
    }));
  };

  if (isHero ? (!image.size || image.size > MAX_BANNER_BYTES) :
      ((!allowedTypes.includes(image.type) && !svgFile) || image.size > 5 * 1024 * 1024)) {
    report(true, isHero ? 'Choose a nonempty image up to 25 MB.' : 'Choose an SVG, PNG, JPG, WebP or GIF up to 5 MB.');
    return;
  }

  uploadRef.current = true;
  setUploading(true);
  setNotice(null);
  if (isHero) setBannerStatus(previous => ({
    ...previous, [destination]: { pending: true, text: 'Preparing image…' },
  }));

  try {
    const body = new FormData();
    const prepared = isHero ? await prepareBanner(image) : image;
    body.append('image', prepared);
    if (isHero) setBannerStatus(previous => ({
      ...previous, [destination]: { pending: true, text: 'Uploading banner…' },
    }));

    const { data } = await api.post(
      isHero ? '/theme/upload-banner' : '/theme/upload',
      body,
      { headers: { 'Content-Type': undefined }, timeout: 120000 }
    );

    if (!data?.success || !data.imageUrl) {
      throw new Error('Image upload failed.');
    }

    if (isHero) {
      setForm(previous => ({
        ...previous,
        hero: { ...previous.hero, [destination === 'desktop' ? 'desktopImageUrl' : 'mobileImageUrl']: data.imageUrl },
      }));
    } else if (destination === 'santa') {
      setForm((previous) => ({
        ...previous,
        animation: {
          ...previous.animation,
          santa: true,
          santaImageUrl: data.imageUrl,
        },
      }));
    } else {
      setForm((previous) => ({
        ...previous,
        decorations: [
          ...previous.decorations,
          {
            imageUrl: data.imageUrl,
            enabled: true,
            target: previewTarget,
            position: 'bottom-right',
            width: 140,
            mobileWidth: 64,
            opacity: 100,
            showOnMobile: true,
          },
        ],
      }));
    }

    report(false, isHero ? 'Banner uploaded. Save campaign to apply.' :
      destination === 'santa' ? 'Moving Santa uploaded. Save campaign to apply.' :
      'Image uploaded. Save campaign to apply.');
  } catch (error) {
    report(true, errorMessage(error));
  } finally {
    uploadRef.current = false;
    setUploading(false);
  }
}

  function changeImage(index, key, value) {
    setForm((previous) => ({
      ...previous,

      decorations:
        previous.decorations.map(
          (item, i) =>
            i === index
              ? {
                  ...item,
                  [key]: value,
                }
              : item
        ),
    }));
  }

  async function save(event) {
    event.preventDefault();

    if (
      busyRef.current ||
      uploadRef.current
    ) {
      return;
    }

    if (
      !form.campaignName.trim() ||
      !form.festivalName.trim()
    ) {
      setNotice({
        error: true,

        text:
          'Enter the campaign name and festival name.',
      });

      return;
    }

    if (
      form.startDate &&
      form.endDate &&
      dateFromIST(form.startDate) >= dateFromIST(form.endDate)
    ) {
      setNotice({
        error: true,

        text:
          'End time must be after start time.',
      });

      return;
    }

    if (form.hero.mode !== 'original' && !form.hero.desktopImageUrl) {
      setNotice({ error: true, text: 'Upload a desktop festival hero banner.' });
      return;
    }
    if (!validLink(form.hero.linkUrl)) {
      setNotice({ error: true, text: 'Use a relative website path or HTTPS link.' });
      return;
    }
    busyRef.current = true;
    setBusy(true);
    setNotice(null);

    try {
      const payload = {
        ...form,

        campaignName:
          form.campaignName.trim(),

        festivalName:
          form.festivalName.trim(),

        startDate: dateFromIST(form.startDate)?.toISOString() ?? null,
        endDate: dateFromIST(form.endDate)?.toISOString() ?? null,
        animation: { ...form.animation, particleCount: form.animation.density },
        hero: {
          ...form.hero,
          alt: form.hero.alt.trim(),
          linkUrl: form.hero.linkUrl.trim(),
          ctaLabel: form.hero.ctaLabel.trim(),
        },
      };

      const { data } = editingId
        ? await api.put(
            `/theme/${editingId}`,
            payload
          )
        : await api.post(
            '/theme/create',
            payload
          );

      if (
        !data?.success ||
        !data.data?._id
      ) {
        throw new Error(
          'Campaign save was not confirmed.'
        );
      }

      setEditingId(data.data._id);
      notifyStorefront();

      if (Object.keys(payload.hero).some(key => (data.data.hero?.[key] ?? '') !== payload.hero[key]) ||
          (payload.animation.type === 'sparkles' &&
           ['fallDurationSeconds', 'particleSize', 'opacity', 'color'].some(key => data.data.animation?.[key] !== payload.animation[key]))) {
        setNotice({ error: true, text: 'Campaign saved, but the API did not confirm the new banner or sparkle settings. Update the backend schema/controller before publishing.' });
        await load();
        return;
      }

      setNotice({
        error: false,

        text: form.isActive
          ? 'Saved. Decorations appear while this campaign is active and within its dates.'
          : 'Saved as OFF. Decorations are hidden on the website.',
      });

      await load();
    } catch (error) {
      setNotice({
        error: true,
        text: errorMessage(error),
      });
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  async function toggle(theme) {
    if (
      busyRef.current ||
      uploadRef.current
    ) {
      return;
    }

    busyRef.current = true;

    setBusy(true);

    try {
      const { data } = await api.patch(
        `/theme/${theme._id}/status`,
        {
          isActive: !theme.isActive,
        }
      );

      if (!data?.success) {
        throw new Error(
          'Status was not saved.'
        );
      }

      if (editingId === theme._id) {
        update(
          'isActive',
          data.data.isActive
        );
      } else if (
        data.data.isActive &&
        editingId
      ) {
        update('isActive', false);
      }

      notifyStorefront();

      setNotice({
        error: false,

        text: data.data.isActive
          ? 'Campaign enabled. Only one campaign can be enabled at a time.'
          : 'Campaign switched OFF.',
      });

      await load();
    } catch (error) {
      setNotice({
        error: true,
        text: errorMessage(error),
      });
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  async function deleteCampaign(theme) {
    if (busyRef.current || uploadRef.current) return;
    setListNotice(null);
    if (theme.isActive) {
      setListNotice({ error: true, text: 'Switch this campaign OFF before deleting it.' });
      return;
    }
    if (!window.confirm(`Delete "${theme.campaignName}"? This permanently removes the saved campaign. Original homepage slides and uploaded images are kept.`)) return;
    busyRef.current = true;
    setBusy(true);
    try {
      const { data } = await api.delete(`/theme/${theme._id}`);
      if (!data?.success) throw new Error('Delete was not confirmed.');
      if (editingId === theme._id) reset();
      setThemes(previous => previous.filter(item => item._id !== theme._id));
      notifyStorefront();
      setListNotice({ error: false, text: 'Campaign deleted. Original homepage and images are unchanged.' });
      await load();
    } catch (error) {
      setListNotice({ error: true, text: errorMessage(error) });
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 text-slate-900">
      <title>
        Festival Decorations | TRUEE Admin
      </title>

      <meta
        name="robots"
        content="noindex,nofollow"
      />

      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A67D2D]">
            TRUEE · Seasonal studio
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Festival Decorations
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage festival colours, images
            and animations from here.
          </p>
        </div>

        <button
          type="button"
          onClick={reset}
          disabled={disabled}
          className={button}
        >
          <Plus size={17} />
          New campaign
        </button>
      </header>

      <div className="flex gap-3 rounded-2xl border border-[#EADFC4] bg-[#FCFAF3] p-4 text-sm leading-6 text-[#7F652F]">
        <Sparkles
          size={20}
          className="mt-0.5 shrink-0"
        />

        <p>
          ON + Save applies the festival look.
          OFF restores the original website.
          Dates are optional. Enabling one
          campaign switches other campaigns OFF.
        </p>
      </div>

      {notice && (
        <div
          role={
            notice.error
              ? 'alert'
              : 'status'
          }
          className={`rounded-xl border p-4 text-sm ${
            notice.error
              ? 'border-red-200 bg-red-50 text-red-700'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <form
          ref={formRef}
          onSubmit={save}
          className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="mb-6 flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">
              {editingId
                ? 'Edit campaign'
                : 'Create campaign'}
            </h2>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                form.isActive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-slate-100 text-slate-500'
              }`}
            >
              {form.isActive
                ? 'ON after save'
                : 'OFF'}
            </span>
          </div>

          <fieldset
            disabled={disabled}
            className="min-w-0 space-y-5 disabled:opacity-70"
          >
            <label className="block text-sm font-medium">
              Campaign name

              <input
                required
                maxLength={120}
                value={form.campaignName}
                onChange={(event) =>
                  update(
                    'campaignName',
                    event.target.value
                  )
                }
                className={field}
              />
            </label>

            <label className="block text-sm font-medium">
              Festival / occasion

              <input
                required
                maxLength={80}
                value={form.festivalName}
                onChange={(event) =>
                  update(
                    'festivalName',
                    event.target.value
                  )
                }
                className={field}
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Start date & time · optional

                <input
                  type="datetime-local"
                  value={form.startDate}
                  onChange={(event) =>
                    update(
                      'startDate',
                      event.target.value
                    )
                  }
                  className={field}
                />
              </label>

              <label className="block text-sm font-medium">
                End date & time · optional

                <input
                  type="datetime-local"
                  value={form.endDate}
                  onChange={(event) =>
                    update(
                      'endDate',
                      event.target.value
                    )
                  }
                  className={field}
                />
              </label>
            </div>

            <p className="text-xs text-slate-500">
              Times use India Standard Time (IST, UTC+05:30).
            </p>

            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <span>
                <span className="block text-sm font-semibold">
                  Activate campaign
                </span>

                <span className="mt-1 block text-xs text-slate-500">
                  Save to apply this setting.
                </span>
              </span>

              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(event) =>
                  update(
                    'isActive',
                    event.target.checked
                  )
                }
                className="h-5 w-5 accent-[#A67D2D]"
              />
            </label>

            <section aria-label="Hero banner settings" className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="text-sm font-semibold">Hero banner</h3>
              <p className="text-xs text-slate-500">Original navbar styling is preserved. Original slides are never deleted.</p>
              <label className="block text-xs font-medium">
                Display mode
                <select className={field} value={form.hero.mode} onChange={e => updateHero('mode', e.target.value)}>
                  <option value="original">Keep original slider</option>
                  <option value="replace">Replace with one festival banner</option>
                  <option value="append">Add festival banner to original slider</option>
                </select>
              </label>
              {form.hero.mode !== 'original' && (
                <>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {['desktop', 'mobile'].map(device => {
                      const key = device === 'desktop' ? 'desktopImageUrl' : 'mobileImageUrl';
                      return (
                        <div key={device} className="space-y-2 rounded-xl border border-slate-200 p-3">
                          <p className="text-xs font-semibold">{device === 'desktop' ? 'Desktop banner (required)' : 'Mobile banner (optional)'}</p>
                          {form.hero[key] && <img src={form.hero[key]} alt={device + ' banner preview'} className="max-h-36 w-full rounded-lg object-contain" />}
                          <label className="block cursor-pointer rounded-lg border border-dashed border-slate-300 p-3 text-center text-xs font-semibold">
                            {bannerStatus[device]?.pending ? 'Uploading...' : 'Upload or replace'}
                            <input type="file" accept="image/*,.avif,.heic,.heif,.tif,.tiff,.bmp,.svg" className="sr-only" disabled={disabled} onChange={e => upload(e, device)} />
                          </label>
                          {form.hero[key] && <button type="button" className="text-xs text-red-600" disabled={disabled} onClick={() => { updateHero(key, ''); setBannerStatus(previous => ({ ...previous, [device]: null })); }}>Remove</button>}
                          <p className="text-[11px] text-slate-500">{device === 'desktop' ? 'Recommended 1920 × 703 px' : 'Recommended 1080 × 1350 px'} · Max 25 MB · Any dimensions</p>
                          {bannerStatus[device] && <p role={bannerStatus[device].error ? 'alert' : 'status'} className={`break-words text-xs ${bannerStatus[device].error ? 'text-red-600' : bannerStatus[device].pending ? 'text-slate-500' : 'text-emerald-700'}`}>{bannerStatus[device].text}</p>}
                        </div>
                      );
                    })}
                  </div>
                  <label className="block text-xs font-medium">Image alt text<input className={field} value={form.hero.alt} onChange={e => updateHero('alt', e.target.value)} placeholder="New Year campaign at TRUEE" /></label>
                  <label className="block text-xs font-medium">Optional redirect URL<input className={field} value={form.hero.linkUrl} onChange={e => updateHero('linkUrl', e.target.value)} placeholder="/products" /></label>
                  <label className="block text-xs font-medium">Optional CTA label<input className={field} value={form.hero.ctaLabel} onChange={e => updateHero('ctaLabel', e.target.value)} placeholder="Explore now" /></label>
                </>
              )}
            </section>
            <section
              aria-label="Code animation settings"
              className="space-y-4 rounded-2xl border border-[#EADFC4] bg-[#FCFAF4] p-4"
            >
              <div>
                <h3 className="text-sm font-semibold">
                  Code animation
                </h3>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Add snowfall, sparkles or confetti.
                </p>
              </div>

              <label className="flex items-center justify-between gap-3 text-sm font-medium">
                Enable animation

                <input
                  aria-label="Enable animation"
                  type="checkbox"
                  checked={form.animation.enabled}
                  onChange={(event) =>
                    updateAnimation(
                      'enabled',
                      event.target.checked
                    )
                  }
                  className="h-5 w-5 accent-[#A67D2D]"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-medium">
                  Animation

                  <select
                    aria-label="Animation type"
                    className={field}
                    value={form.animation.type}
                    onChange={(event) =>
                      updateAnimation(
                        'type',
                        event.target.value
                      )
                    }
                  >
                    <option value="snow">
                      Christmas · Snowfall
                    </option>

                    <option value="sparkles">
                      New Year / Diwali · Falling sparkles
                    </option>

                    <option value="confetti">
                      Celebration · Confetti
                    </option>
                  </select>
                </label>

                <label className="text-xs font-medium">
                  Show animation in

                  <select
                    aria-label="Animation location"
                    className={field}
                    value={form.animation.target}
                    onChange={(event) =>
                      updateAnimation(
                        'target',
                        event.target.value
                      )
                    }
                  >
                    <option value="hero">
                      Hero
                    </option>

                    <option value="header">
                      Header
                    </option>

                    <option value="both">
                      Hero + Header
                    </option>
                  </select>
                </label>
              </div>

              <label className="block text-xs font-medium">
                Particle count ·{' '}
                {form.animation.density}

                <input
                  aria-label="Particle count"
                  type="range"
                  min={5}
                  max={100}
                  step={1}
                  value={form.animation.density}
                  onChange={(event) =>
                    updateAnimation(
                      'density',
                      Number(event.target.value)
                    )
                  }
                  className="mt-3 w-full accent-[#A67D2D]"
                />
              </label>

              {form.animation.type === 'sparkles' ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-medium">Falling duration · {form.animation.fallDurationSeconds}s
                    <input type="range" min={3} max={25} step={1} value={form.animation.fallDurationSeconds}
                      onChange={e => updateAnimation('fallDurationSeconds', Number(e.target.value))}
                      className="mt-3 w-full accent-[#A67D2D]" />
                    <span className="text-[11px] text-slate-500">Higher duration = slower fall</span>
                  </label>
                  <label className="block text-xs font-medium">Size · {form.animation.particleSize}px
                    <input type="range" min={1} max={10} step={1} value={form.animation.particleSize}
                      onChange={e => updateAnimation('particleSize', Number(e.target.value))}
                      className="mt-3 w-full accent-[#A67D2D]" />
                  </label>
                  <label className="block text-xs font-medium">Opacity · {Math.round(form.animation.opacity * 100)}%
                    <input type="range" min={0} max={1} step={0.05} value={form.animation.opacity}
                      onChange={e => updateAnimation('opacity', Number(e.target.value))}
                      className="mt-3 w-full accent-[#A67D2D]" />
                  </label>
                  <label className="block text-xs font-medium">Sparkles colour
                    <input type="color" value={form.animation.color} onChange={e => updateAnimation('color', e.target.value)}
                      className="mt-2 block h-10 w-full cursor-pointer rounded-lg border border-slate-200 bg-white p-1" />
                  </label>
                </div>
              ) : (
              <label className="block text-xs font-medium">
                Speed · {form.animation.speed}×

                <input
                  aria-label="Animation speed"
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.1}
                  value={form.animation.speed}
                  onChange={(event) =>
                    updateAnimation(
                      'speed',
                      Number(event.target.value)
                    )
                  }
                  className="mt-3 w-full accent-[#A67D2D]"
                />
              </label>

              )}
              <label className="flex items-center gap-2 text-xs text-slate-600">
                <input
                  aria-label="Animation on mobile"
                  type="checkbox"
                  checked={
                    form.animation.showOnMobile
                  }
                  onChange={(event) =>
                    updateAnimation(
                      'showOnMobile',
                      event.target.checked
                    )
                  }
                  className="accent-[#A67D2D]"
                />

                Show animation on mobile
              </label>

              {form.animation.type === 'snow' && (
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input
                    aria-label="Moving Santa sleigh"
                    type="checkbox"
                    checked={form.animation.santa}
                    onChange={(event) =>
                      updateAnimation(
                        'santa',
                        event.target.checked
                      )
                    }
                    className="accent-[#A67D2D]"
                  />

                  Built-in moving Santa
                </label>
              )}

              {/* <p className="text-xs leading-5 text-slate-500">
                Apna Santa SVG upload kar rahe
                ho toh Built-in moving Santa
                OFF rakho.
              </p> */}
            </section>
            {form.animation.type === 'snow' && form.animation.santa && (
  <div className="space-y-3 rounded-xl border border-[#EADFC4] bg-white p-4">
    <p className="text-sm font-semibold">
      Moving Santa ki SVG / image
    </p>

    <p className="text-xs leading-5 text-slate-500">
      Yahan apni Santa wali SVG upload karo.
      Ye sirf chalne wale Santa ki image badlegi.
    </p>

    {form.animation.santaImageUrl && (
      <div className="flex items-center justify-between gap-3">
        <img
          src={form.animation.santaImageUrl}
          alt="Moving Santa preview"
          className="h-20 w-32 rounded-lg bg-slate-50 object-contain p-2"
        />

        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            updateAnimation('santaImageUrl', '')
          }
          className="text-xs font-semibold text-red-600"
        >
          Remove moving image
        </button>
      </div>
    )}

    <label
      className={`flex items-center justify-center gap-2 rounded-xl border border-dashed border-[#DCCEAA] p-4 text-sm font-semibold text-[#967025] ${
        disabled
          ? 'opacity-50'
          : 'cursor-pointer hover:bg-[#FCFAF4]'
      }`}
    >
      {uploading ? (
        <Loader2 size={18} className="animate-spin" />
      ) : (
        <ImagePlus size={18} />
      )}

      {form.animation.santaImageUrl
        ? 'Change moving Santa image'
        : 'Upload moving Santa SVG / image'}

      <input
        aria-label="Upload moving Santa image"
        type="file"
        accept=".svg,image/svg+xml,image/png,image/jpeg,image/webp,image/gif"
        disabled={disabled}
        onChange={(event) => upload(event, 'santa')}
        className="sr-only"
      />
    </label>

    <p className="text-xs leading-5 text-slate-500">
      Maximum 5 MB. Upload ke baad Save campaign dabao.
      Khaali chhodne par navbar wali image use hogi.
    </p>
  </div>
)}

            <div className="border-t border-slate-100 pt-5">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">
                  Decoration images
                </h3>

                <span className="text-xs text-slate-400">
                  {form.decorations.length} / 8
                </span>
              </div>

              <label
                className={`flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#DCCEAA] bg-[#FCFAF4] p-6 text-sm font-semibold text-[#967025] ${
                  disabled ||
                  form.decorations.length >= 8
                    ? 'opacity-50'
                    : 'cursor-pointer hover:bg-[#F6F0E1]'
                }`}
              >
                {uploading ? (
                  <Loader2
                    size={20}
                    className="animate-spin"
                  />
                ) : (
                  <ImagePlus size={20} />
                )}

                {uploading
                  ? 'Uploading image...'
                  : 'Upload decoration image'}

                <input
                  aria-label="Upload decoration image"
                  type="file"
                  accept=".svg,image/svg+xml,image/png,image/jpeg,image/webp,image/gif"
                  onChange={upload}
                  disabled={
                    disabled ||
                    form.decorations.length >= 8
                  }
                  className="sr-only"
                />
              </label>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                SVG, PNG, JPG, WebP or GIF ·
                up to 5 MB. Your Snowman and
                Santa SVGs are supported and
                saved as WebP. Other SVG
                formats can be exported as
                transparent PNG/WebP.
              </p>
            </div>

            {form.decorations.map(
              (item, index) => (
                <div
                  key={`${item.imageUrl}:${index}`}
                  className="space-y-4 rounded-2xl border border-slate-200 p-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.imageUrl}
                      alt={`Decoration ${index + 1}`}
                      className="h-16 w-16 rounded-xl bg-slate-100 object-contain p-1"
                    />

                    <p className="flex-1 text-sm font-semibold">
                      Decoration {index + 1}
                    </p>

                    <button
                      type="button"
                      aria-label={`Remove decoration ${index + 1}`}
                      onClick={() =>
                        update(
                          'decorations',
                          form.decorations.filter(
                            (_, i) => i !== index
                          )
                        )
                      }
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="text-xs font-medium">
                      Show in

                      <select
                        className={field}
                        value={item.target}
                        onChange={(event) =>
                          changeImage(
                            index,
                            'target',
                            event.target.value
                          )
                        }
                      >
                        <option value="hero">
                          Hero section
                        </option>

                        <option value="header">
                          Header
                        </option>
                      </select>
                    </label>

                    <label className="text-xs font-medium">
                      Position

                      <select
                        className={field}
                        value={item.position}
                        onChange={(event) =>
                          changeImage(
                            index,
                            'position',
                            event.target.value
                          )
                        }
                      >
                        {positions.map(
                          (position) => (
                            <option
                              key={position}
                              value={position}
                            >
                              {position.replace('-', ' ')}
                            </option>
                          )
                        )}
                      </select>
                    </label>

                    <label className="text-xs font-medium">
                      Desktop width (px)

                      <input
                        className={field}
                        type="number"
                        required
                        min={24}
                        max={500}
                        value={item.width}
                        onChange={(event) =>
                          changeImage(
                            index,
                            'width',
                            event.target.value === ''
                              ? ''
                              : Number(
                                  event.target.value
                                )
                          )
                        }
                      />
                    </label>

                    <label className="text-xs font-medium">
                      Mobile width (px)

                      <input
                        className={field}
                        type="number"
                        required
                        min={24}
                        max={200}
                        value={item.mobileWidth}
                        onChange={(event) =>
                          changeImage(
                            index,
                            'mobileWidth',
                            event.target.value === ''
                              ? ''
                              : Number(
                                  event.target.value
                                )
                          )
                        }
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-medium">
                    Opacity · {item.opacity}%

                    <input
                      aria-label={`Decoration ${index + 1} opacity`}
                      type="range"
                      min={10}
                      max={100}
                      value={item.opacity}
                      onChange={(event) =>
                        changeImage(
                          index,
                          'opacity',
                          Number(event.target.value)
                        )
                      }
                      className="mt-3 w-full accent-[#A67D2D]"
                    />
                  </label>

                  <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
                    <input type="checkbox" checked={item.enabled !== false}
                      onChange={e => changeImage(index, 'enabled', e.target.checked)}
                      className="accent-[#A67D2D]" />
                    Enable this decoration
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-600">
                    <input
                      type="checkbox"
                      checked={item.showOnMobile}
                      onChange={(event) =>
                        changeImage(
                          index,
                          'showOnMobile',
                          event.target.checked
                        )
                      }
                      className="accent-[#A67D2D]"
                    />

                    Show on mobile
                  </label>
                </div>
              )
            )}
          </fieldset>

          <button
            disabled={disabled}
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C8A253] px-5 py-3.5 text-sm font-semibold text-slate-950 hover:bg-[#B99243] disabled:opacity-50"
          >
            {busy ? (
              <Loader2
                size={17}
                className="animate-spin"
              />
            ) : (
              <Save size={17} />
            )}

            {busy
              ? 'Saving...'
              : 'Save campaign'}
          </button>
        </form>

        <aside className="space-y-4 xl:sticky xl:top-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">
                Decoration preview
              </h2>

              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-700">
                Preview only
              </span>
            </div>

            <div className="my-5 flex gap-2">
              {['hero', 'header'].map(
                (target) => (
                  <button
                    disabled={disabled}
                    type="button"
                    key={target}
                    onClick={() =>
                      setPreviewTarget(target)
                    }
                    className={`${button} ${
                      previewTarget === target
                        ? 'bg-[#FCFAEF] text-[#967025]'
                        : 'text-slate-500'
                    }`}
                  >
                    {target === 'hero'
                      ? 'Hero'
                      : 'Header'}
                  </button>
                )
              )}
            </div>

            {previewTarget === 'hero' && (
              <div className="mb-3 flex gap-2">
                {['desktop', 'mobile'].map(device => (
                  <button key={device} type="button" className={`${button} ${previewDevice === device ? 'bg-amber-50' : ''}`}
                    onClick={() => setPreviewDevice(device)}>{device === 'desktop' ? 'Desktop' : 'Mobile'}</button>
                ))}
              </div>
            )}
            <div className={`relative mx-auto overflow-hidden rounded-2xl bg-slate-800 text-white ${previewTarget === 'header' ? 'h-[75px]' : previewDevice === 'mobile' ? 'aspect-[4/5] max-w-[260px]' : 'aspect-[1920/703]'}`}>
              {previewTarget === 'hero' && form.hero.mode !== 'original' && form.hero.desktopImageUrl ? (
                <img src={previewDevice === 'mobile' && form.hero.mobileImageUrl ? form.hero.mobileImageUrl : form.hero.desktopImageUrl}
                  alt={form.hero.alt || 'Festival banner preview'} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div className="relative z-10 flex h-full flex-col justify-center px-6">
                  <p className="text-xs uppercase tracking-[0.3em]">TRUEE</p>
                  {previewTarget === 'hero' && <h3 className="mt-3 text-base font-medium">Original hero placeholder</h3>}
                </div>
              )}
           <DecorationLayer
  decorations={form.decorations}
  animation={form.animation}
  festivalName={form.festivalName}
  target={previewTarget}
/>
            </div>

            <p className="mt-4 text-xs leading-6 text-slate-500">
              Preview shows the selected banner and decorations. The live storefront keeps its original navbar styling.
            </p>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-[#967025] underline underline-offset-4"
            >
              Open website
            </a>
          </div>
        </aside>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">
              Saved campaigns
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Showing up to 100 latest campaigns.
            </p>
          </div>

          <button
            type="button"
            disabled={disabled || loading}
            onClick={load}
            className={button}
          >
            <RefreshCw
              size={16}
              className={
                loading ? 'animate-spin' : ''
              }
            />

            Refresh
          </button>
        </div>

        {listNotice && <p role={listNotice.error ? 'alert' : 'status'} className={`mb-4 rounded-xl p-3 text-sm ${listNotice.error ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'}`}>{listNotice.text}</p>}
        {loading ? (
          <p
            role="status" 
            className="py-8 text-sm text-slate-500"
          >
            Loading campaigns...
          </p>
        ) : loadError ? (
          <p
            role="alert"
            className="py-6 text-sm text-red-600"
          >
            {loadError}
          </p>
        ) : !themes.length ? (
          <p className="py-8 text-sm text-slate-500">
            No campaigns yet.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {themes.map((theme) => (
              <div
                key={theme._id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold">
                    {theme.campaignName}

                    <span
                      className={`ml-2 rounded-full px-2 py-1 text-[10px] ${
                        stateLabel(theme) === 'Live'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {stateLabel(theme)}
                    </span>
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    {theme.festivalName}
                    {' · '}
                    {(theme.decorations || []).length}
                    {' images'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => edit(theme)}
                    className={button}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => toggle(theme)}
                    className={`${button} ${
                      theme.isActive
                        ? 'text-red-600'
                        : 'text-emerald-700'
                    }`}
                  >
                    {theme.isActive
                      ? 'Switch OFF'
                      : 'Switch ON'}
                  </button>

                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => deleteCampaign(theme)}
                    className={`${button} border-red-200 text-red-600 hover:bg-red-50`}
                    title={theme.isActive ? 'Switch OFF before deleting' : 'Delete saved campaign'}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}