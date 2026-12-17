// // src/pages/Admin/AdminThemeManager.jsx
// import React, { useState } from 'react';
// import axiosInstance from '../../utils/axiosInstance';
// import { Calendar, Tag, Save, PartyPopper, Clock, Sparkles, ChevronDown } from 'lucide-react';

// const FESTIVAL_PREVIEWS = {
//   'Diwali': { bg: '#1A0F00', primary: '#FF9933' },
//   'Christmas': { bg: '#050D0A', primary: '#D32F2F' },
//   'Holi': { bg: '#14081c', primary: '#E1306C' },
//   'Eid': { bg: '#06160C', primary: '#2E7D32' },
//   'Default': { bg: '#0A0A0A', primary: '#C8A253' }
// };

// const FESTIVALS = Object.keys(FESTIVAL_PREVIEWS);

// export default function AdminThemeManager() {
//   const [formData, setFormData] = useState({
//     campaignName: '',
//     festivalName: 'Diwali',
//     startDate: '',
//     endDate: '',
//   });
//   const [status, setStatus] = useState({ type: '', message: '' });
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setStatus({ type: 'loading', message: 'Configuring theme across the platform...' });
    
//     try {
//       const token = localStorage.getItem('token'); 
//       const response = await axiosInstance.post('/theme/create', formData);
      
//       if(response.data.success) {
//         setStatus({ type: 'success', message: '✨ Magic applied! Theme successfully scheduled.' });
//         setFormData({ campaignName: '', festivalName: 'Default', startDate: '', endDate: '' });
//       }
//     } catch (error) {
//       const errorMsg = error.response?.data?.message || 'Failed to connect to the theme engine.';
//       setStatus({ type: 'error', message: errorMsg });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const activePreview = FESTIVAL_PREVIEWS[formData.festivalName] || FESTIVAL_PREVIEWS['Default'];

//   return (
//     <div className="p-6 md:p-10 max-w-4xl mx-auto w-full text-white">
      
//       {/* ── HEADER SECTION ── */}
//       <div className="mb-10 flex items-center justify-between">
//         <div>
//           {/* ⚡ THEME UPDATE: text-[var(--theme-text)] used for heading */}
//           <h1 className="text-3xl md:text-4xl font-serif mb-2 flex items-center gap-3 text-[var(--theme-text)] transition-colors duration-500">
//             <Sparkles className="w-8 h-8" /> Smart Theme Engine
//           </h1>
//           <p className="text-zinc-400 text-sm md:text-base max-w-xl">
//             Schedule upcoming festivals. The system will automatically shift the brand's atmosphere and colors at the exact moment.
//           </p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
//         {/* ── FORM SECTION ── */}
//         <form onSubmit={handleSubmit} className="lg:col-span-2 bg-zinc-950/80 border border-zinc-800 p-6 md:p-8 rounded-2xl shadow-2xl space-y-6 relative overflow-hidden">
          
//           {/* Campaign Title */}
//           <div>
//             <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400 mb-3">
//               {/* ⚡ THEME UPDATE: text-[var(--theme-text)] used for icon */}
//               <Tag className="w-4 h-4 text-[var(--theme-text)] transition-colors" /> Campaign Name
//             </label>
//             <input 
//               type="text" 
//               name="campaignName"
//               value={formData.campaignName}
//               onChange={handleChange}
//               required
//               placeholder="e.g., The Great Diwali Sale 2026"
//               // ⚡ THEME UPDATE: focus:border-[var(--theme-btn)] and focus:ring-theme-btn
//               className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:ring-1 focus:border-[var(--theme-btn)] focus:ring-theme-btn transition-all placeholder:text-zinc-600"
//             />
//           </div>

//           {/* Festival Dropdown */}
//           <div>
//             <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400 mb-3">
//               <PartyPopper className="w-4 h-4 text-[var(--theme-text)] transition-colors" /> Select Theme
//             </label>
//             <div className="relative">
//               <select
//                 name="festivalName"
//                 value={formData.festivalName}
//                 onChange={handleChange}
//                 // ⚡ THEME UPDATE: focus styling
//                 className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 pr-12 text-white focus:outline-none focus:ring-1 focus:border-[var(--theme-btn)] focus:ring-theme-btn appearance-none cursor-pointer transition-all relative z-10"
//               >
//                 {FESTIVALS.map(fest => (
//                   <option key={fest} value={fest} className="bg-zinc-900 text-white">{fest} Edition</option>
//                 ))}
//               </select>
              
//               <div className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 z-0 pointer-events-none">
//                 <ChevronDown className="w-5 h-5" />
//               </div>
//             </div>
//           </div>

//           {/* Date Range */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
//             <div>
//               <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400 mb-3">
//                 <Calendar className="w-4 h-4 text-[var(--theme-text)] transition-colors" /> Start Date & Time
//               </label>
//               <input 
//                 type="datetime-local" 
//                 name="startDate"
//                 value={formData.startDate}
//                 onChange={handleChange}
//                 required
//                 style={{ colorScheme: 'dark' }}
//                 // ⚡ THEME UPDATE: focus styling
//                 className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:ring-1 focus:border-[var(--theme-btn)] focus:ring-theme-btn transition-all cursor-pointer"
//               />
//               <p className="text-[10px] text-zinc-500 mt-2 flex items-center gap-1">
//                 <Clock className="w-3 h-3" /> Click icon inside input to pick time
//               </p>
//             </div>
            
//             <div>
//               <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400 mb-3">
//                 <Calendar className="w-4 h-4 text-[var(--theme-text)] transition-colors" /> End Date & Time
//               </label>
//               <input 
//                 type="datetime-local" 
//                 name="endDate"
//                 value={formData.endDate}
//                 onChange={handleChange}
//                 required
//                 style={{ colorScheme: 'dark' }}
//                 // ⚡ THEME UPDATE: focus styling
//                 className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:ring-1 focus:border-[var(--theme-btn)] focus:ring-theme-btn transition-all cursor-pointer"
//               />
//             </div>
//           </div>

//           {/* Status Message */}
//           {status.message && (
//             <div className={`p-4 rounded-xl text-sm font-medium flex items-center gap-3 ${
//               status.type === 'error' ? 'bg-red-900/30 text-red-400 border border-red-800' : 
//               status.type === 'loading' ? 'bg-blue-900/30 text-blue-400 border border-blue-800' : 
//               'bg-green-900/30 text-green-400 border border-green-800'
//             }`}>
//               {status.message}
//             </div>
//           )}

//           {/* Submit Button */}
//           <button 
//             type="submit"
//             disabled={loading}
//             // ⚡ THEME UPDATE: bg-[var(--theme-btn)] used directly via Tailwind class
//             className="w-full mt-6 bg-[var(--theme-btn)] hover:opacity-90 text-black font-black py-4 rounded-xl text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
//           >
//             {loading ? (
//               <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
//             ) : (
//               <><Save className="w-4 h-4" /> Initialize Automations</>
//             )}
//           </button>
//         </form>

//         {/* ── LIVE PREVIEW WIDGET (No Changes needed here, it uses internal state) ── */}
//         <div className="lg:col-span-1 hidden lg:block">
//           <div className="sticky top-8">
//             <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">Live Theme Preview</h3>
            
//             <div 
//               className="rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl transition-colors duration-700 ease-in-out h-80 flex flex-col"
//               style={{ backgroundColor: activePreview.bg }}
//             >
//               <div className="h-12 border-b border-white/5 flex items-center px-4 justify-between">
//                 <div className="flex gap-1.5">
//                   <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
//                   <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
//                   <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
//                 </div>
//                 <div className="w-16 h-2 rounded bg-white/10"></div>
//               </div>

//               <div className="flex-1 p-6 flex flex-col justify-center items-center text-center">
//                 <PartyPopper 
//                   className="w-12 h-12 mb-4 transition-colors duration-700" 
//                   style={{ color: activePreview.primary }} 
//                 />
//                 <h4 
//                   className="text-xl font-serif mb-2 transition-colors duration-700"
//                   style={{ color: activePreview.primary }}
//                 >
//                   {formData.festivalName} Edition
//                 </h4>
//                 <p className="text-xs text-white/50 max-w-[200px] leading-relaxed">
//                   This is how the background and accent colors will appear across the luxury storefront.
//                 </p>
                
//                 <div 
//                   className="mt-6 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider text-black transition-colors duration-700"
//                   style={{ backgroundColor: activePreview.primary }}
//                 >
//                   Shop Collection
//                 </div>
//               </div>
//             </div>
//             <p className="text-center text-[10px] text-zinc-600 mt-4 uppercase tracking-widest">
//               Automated Hex Generation
//             </p>
//           </div>
//         </div>

//       </div>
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
  density: 35,
  speed: 1,
  showOnMobile: true,
  santa: false,
  santaImageUrl: '',
});
const empty = () => ({
  campaignName: '',
  festivalName: '',
  startDate: '',
  endDate: '',
  isActive: false,
  decorations: [],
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

const errorMessage = (error) =>
  error.response?.data?.message ||
  error.message ||
  'Request failed.';

function localDate(value) {
  if (!value) return '';

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return '';
  }

  return new Date(
    date.getTime() -
      date.getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 16);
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
  const [previewTarget, setPreviewTarget] = useState('hero');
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
      },
    }));
  }

  function reset() {
    setEditingId(null);
    setForm(empty());
    setNotice(null);
  }

  function edit(theme) {
    setEditingId(theme._id);
    setNotice(null);

    setForm({
      campaignName: theme.campaignName || '',
      festivalName: theme.festivalName || '',
      startDate: localDate(theme.startDate),
      endDate: localDate(theme.endDate),
      isActive: theme.isActive === true,

      animation: {
        ...defaultAnimation(),
        ...theme.animation,
      },

      decorations: (theme.decorations || []).map(
        (item) => ({
          imageUrl: item.imageUrl,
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
    destination !== 'santa' &&
    form.decorations.length >= 8
  ) {
    setNotice({
      error: true,
      text: 'Maximum 8 images per campaign.',
    });
    return;
  }

  const allowedTypes = [
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'image/svg+xml',
  ];

  const svgFile = /\.svg$/i.test(image.name);

  if (
    (!allowedTypes.includes(image.type) && !svgFile) ||
    image.size > 5 * 1024 * 1024
  ) {
    setNotice({
      error: true,
      text: 'Choose an SVG, PNG, JPG, WebP or GIF up to 5 MB.',
    });
    return;
  }

  uploadRef.current = true;
  setUploading(true);
  setNotice(null);

  try {
    const body = new FormData();
    body.append('image', image);

    const { data } = await api.post('/theme/upload', body, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    if (!data?.success || !data.imageUrl) {
      throw new Error('Image upload failed.');
    }

    if (destination === 'santa') {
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

    setNotice({
      error: false,
      text:
        destination === 'santa'
          ? 'Moving Santa uploaded. Save campaign to apply.'
          : 'Image uploaded. Save campaign to apply.',
    });
  } catch (error) {
    setNotice({
      error: true,
      text: errorMessage(error),
    });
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
      new Date(form.startDate) >=
        new Date(form.endDate)
    ) {
      setNotice({
        error: true,

        text:
          'End time must be after start time.',
      });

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

        startDate: form.startDate
          ? new Date(
              form.startDate
            ).toISOString()
          : null,

        endDate: form.endDate
          ? new Date(
              form.endDate
            ).toISOString()
          : null,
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
              Times use your computer&apos;s
              local time zone.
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
                      Diwali · Gold sparkles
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
                  min={10}
                  max={80}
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

            <div
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#102A25] to-[#081310] text-white ${
                previewTarget === 'hero'
                  ? 'h-80'
                  : 'h-[75px]'
              }`}
            >
              <div className="relative z-10 flex h-full flex-col justify-center px-6">
                <p className="text-xs uppercase tracking-[0.3em] text-[#DDC58D]">
                  TRUEE
                </p>

                {previewTarget === 'hero' && (
                  <>
                    <h3 className="mt-3 max-w-56 text-2xl font-semibold">
                      {form.campaignName ||
                        'Your Hero section'}
                    </h3>

                    <p className="mt-3 text-xs text-white/60">
                      {form.festivalName ||
                        'Festival decoration preview'}
                    </p>
                  </>
                )}
              </div>

              <DecorationLayer
                decorations={form.decorations}
                animation={form.animation}
                target={previewTarget}
              />
            </div>

            <p className="mt-4 text-xs leading-6 text-slate-500">
              Preview shows image placement.
              Check the homepage after saving
              to see the full festive header
              and Hero colours.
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

                <div className="flex gap-2">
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
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}