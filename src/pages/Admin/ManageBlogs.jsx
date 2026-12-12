// import { useEffect, useState } from "react";
// import axiosInstance from "../../utils/axiosInstance";
// import BlogImageUpload from "../../components/BlogImageUpload";

// const emptyForm = {
//   title: "",
//   slug: "",
//   excerpt: "",
//   content: "",
//   category: "Education & Technology",
//   authorName: "Truee",
//   coverImage: "",
//   coverImageAlt: "",
//   logoImage: "",
//   logoAlt: "",
//   seoTitle: "",
//   seoDescription: "",
//   status: "draft",
//   showOnHome: false,
// };

// const makeSlug = (value) =>
//   String(value || "")
//     .toLowerCase()
//     .trim()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "");

// const getError = (error) => {
//   const data = error.response?.data;

//   return (
//     data?.message ||
//     data?.error ||
//     error.message ||
//     "Request failed. Please try again."
//   );
// };

// function Field({ label, multiline = false, ...props }) {
//   const className =
//     "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 " +
//     "text-sm text-gray-900 outline-none focus:border-[#C8A253] " +
//     "focus:ring-2 focus:ring-[#C8A253]/15 disabled:opacity-60";

//   return (
//     <label className="block">
//       <span className="mb-2 block text-sm font-medium text-gray-700">
//         {label}
//       </span>

//       {multiline ? (
//         <textarea {...props} className={className} />
//       ) : (
//         <input {...props} className={className} />
//       )}
//     </label>
//   );
// }

// export default function ManageBlogs() {
//   const [blogs, setBlogs] = useState([]);
//   const [form, setForm] = useState({ ...emptyForm });
//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [busy, setBusy] = useState(false);
//   const [notice, setNotice] = useState(null);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     let cancelled = false;

//     const loadBlogs = async () => {
//       try {
//         const { data } = await axiosInstance.get(
//           "/blogs/manage/all"
//         );

//         if (!data?.success) {
//           throw new Error("Unable to load blogs.");
//         }

//         if (!cancelled) {
//           setBlogs(Array.isArray(data.blogs) ? data.blogs : []);
//         }
//       } catch (error) {
//         if (!cancelled) {
//           setNotice({
//             type: "error",
//             text: getError(error),
//           });
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     };

//     loadBlogs();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const resetForm = () => {
//     setForm({ ...emptyForm });
//     setEditingId(null);
//   };

//   const handleChange = (event) => {
//     const { name, value, type, checked } = event.target;

//     setForm((previous) => ({
//       ...previous,
//       [name]: type === "checkbox" ? checked : value,
//     }));
//   };

//   const editBlog = (blog) => {
//     const nextForm = { ...emptyForm };

//     Object.keys(emptyForm).forEach((key) => {
//       nextForm[key] = blog[key] ?? emptyForm[key];
//     });

//     setForm(nextForm);
//     setEditingId(blog._id);
//     setNotice(null);

//     document.getElementById("blog-editor")?.scrollIntoView({
//       behavior: "smooth",
//       block: "start",
//     });
//   };

//   const handleSave = async (event) => {
//     event.preventDefault();

//     if (busy) return;

//     setNotice(null);

//     const payload = {
//       ...form,
//       title: form.title.trim(),
//       slug: makeSlug(form.slug || form.title),
//       excerpt: form.excerpt.trim(),
//       content: form.content.trim(),
//       coverImage: form.coverImage.trim(),
//       coverImageAlt: form.coverImageAlt.trim(),
//       logoImage: form.logoImage.trim(),
//       logoAlt: form.logoAlt.trim(),
//       seoTitle: form.seoTitle.trim(),
//       seoDescription: form.seoDescription.trim(),
//     };

//     if (
//       !payload.title ||
//       !payload.slug ||
//       !payload.excerpt ||
//       !payload.content
//     ) {
//       setNotice({
//         type: "error",
//         text: "Title, valid slug, short description aur full article bharo.",
//       });
//       return;
//     }

//     if (
//       payload.status === "published" &&
//       (!payload.coverImage || !payload.coverImageAlt)
//     ) {
//       setNotice({
//         type: "error",
//         text: "Publish karne ke liye cover image aur uska alt text bharo.",
//       });
//       return;
//     }

//     if (
//       payload.status === "published" &&
//       payload.logoImage &&
//       !payload.logoAlt
//     ) {
//       setNotice({
//         type: "error",
//         text: "Logo ka alt text bhi bharo.",
//       });
//       return;
//     }

//     setBusy(true);

//     try {
//       const { data } = editingId
//         ? await axiosInstance.put(
//             `/blogs/manage/${editingId}`,
//             payload
//           )
//         : await axiosInstance.post(
//             "/blogs/manage",
//             payload
//           );

//       if (!data?.success || !data.blog?._id) {
//         throw new Error("Unable to save blog.");
//       }

//       setBlogs((previous) => [
//         data.blog,
//         ...previous.filter(
//           (blog) => blog._id !== data.blog._id
//         ),
//       ]);

//       resetForm();

//       setNotice({
//         type: "success",
//         text:
//           data.blog.status === "published"
//             ? "Blog Published status mein save ho gaya."
//             : "Blog Draft mein save ho gaya.",
//       });
//     } catch (error) {
//       setNotice({
//         type: "error",
//         text: getError(error),
//       });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const deleteBlog = async (blog) => {
//     if (busy) return;

//     const confirmed = window.confirm(
//       `"${blog.title}" permanently delete karna hai?`
//     );

//     if (!confirmed) return;

//     setBusy(true);
//     setNotice(null);

//     try {
//       const { data } = await axiosInstance.delete(
//         `/blogs/manage/${blog._id}`
//       );

//       if (!data?.success) {
//         throw new Error("Unable to delete blog.");
//       }

//       setBlogs((previous) =>
//         previous.filter((item) => item._id !== blog._id)
//       );

//       if (editingId === blog._id) {
//         resetForm();
//       }

//       setNotice({
//         type: "success",
//         text: "Blog delete ho gaya.",
//       });
//     } catch (error) {
//       setNotice({
//         type: "error",
//         text: getError(error),
//       });
//     } finally {
//       setBusy(false);
//     }
//   };

//   const filteredBlogs = blogs.filter((blog) =>
//     `${blog.title} ${blog.category} ${blog.status}`
//       .toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   const seoTitle =
//     form.seoTitle.trim() ||
//     `${form.title.trim() || "Article Title"} | Truee`;

//   const seoDescription =
//     form.seoDescription.trim() || form.excerpt.trim();

//   const slugPreview = makeSlug(form.slug || form.title);

//   return (
//     <div className="rounded-2xl bg-[#faf9f6] p-4 text-gray-900 sm:p-6">
//       <title>Manage Blogs | Truee</title>
//       <meta name="robots" content="noindex, nofollow" />

//       <div className="mb-6">
//         <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a17d35]">
//           Truee Journal
//         </p>

//         <h1 className="mt-2 text-3xl font-serif">
//           Blog Management
//         </h1>

//         <p className="mt-2 text-sm text-gray-500">
//           Articles, images aur SEO details yahan manage karo.
//         </p>
//       </div>

//       {notice && (
//         <div
//           role={notice.type === "error" ? "alert" : "status"}
//           className={`mb-6 rounded-xl border px-4 py-3 text-sm ${
//             notice.type === "error"
//               ? "border-red-200 bg-red-50 text-red-700"
//               : "border-green-200 bg-green-50 text-green-800"
//           }`}
//         >
//           {notice.text}
//         </div>
//       )}

//       <section
//         id="blog-editor"
//         className="scroll-mt-6 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7"
//       >
//         <div className="mb-6 flex items-center justify-between gap-4">
//           <h2 className="text-xl font-serif">
//             {editingId ? "Edit Blog" : "Add New Blog"}
//           </h2>

//           {editingId && (
//             <button
//               type="button"
//               onClick={resetForm}
//               disabled={busy}
//               className="text-sm underline disabled:opacity-50"
//             >
//               Cancel Edit
//             </button>
//           )}
//         </div>

//         <form onSubmit={handleSave}>
//           <fieldset
//             disabled={busy}
//             className="min-w-0 space-y-5"
//           >
//             <Field
//               label="Blog Title *"
//               name="title"
//               value={form.title}
//               onChange={handleChange}
//               required
//               maxLength={200}
//               placeholder="AI Gurukl: AI Learning for School Students"
//             />

//             <Field
//               label="Slug — URL ka aakhri hissa"
//               name="slug"
//               value={form.slug}
//               onChange={handleChange}
//               maxLength={200}
//               placeholder="ai-gurukl-school-learning"
//             />

//             <p className="text-xs text-gray-500">
//               Khali chhodne par title se slug banega.
//               Published article ka slug badalne se purana
//               link badal jayega.
//             </p>

//             <div className="grid gap-5 md:grid-cols-2">
//               <Field
//                 label="Category"
//                 name="category"
//                 value={form.category}
//                 onChange={handleChange}
//                 maxLength={100}
//               />

//               <Field
//                 label="Author Name"
//                 name="authorName"
//                 value={form.authorName}
//                 onChange={handleChange}
//                 maxLength={100}
//               />
//             </div>

//             <Field
//               label="Short Description — card par dikhegi *"
//               name="excerpt"
//               value={form.excerpt}
//               onChange={handleChange}
//               multiline
//               rows={3}
//               required
//               maxLength={500}
//             />

//             <Field
//               label="Full Article *"
//               name="content"
//               value={form.content}
//               onChange={handleChange}
//               multiline
//               rows={14}
//               required
//               maxLength={100000}
//               placeholder="Article plain text mein likho. Paragraph ke beech ek khali line chhodo."
//             />

//             <div className="border-t border-gray-100 pt-6">
//               <h3 className="mb-4 text-lg font-serif">
//                 Cover Image & Logo
//               </h3>

//               <div className="grid gap-6 md:grid-cols-2">
//                 <div className="min-w-0 space-y-4">
//                   <Field
//                     label="Cover Image URL / Path"
//                     name="coverImage"
//                     value={form.coverImage}
//                     onChange={handleChange}
//                     placeholder="Upload karne par yahan link bhar jayega"
//                     required={form.status === "published"}
//                   />

//                   <Field
//                     label="Cover Image Alt Text"
//                     name="coverImageAlt"
//                     value={form.coverImageAlt}
//                     onChange={handleChange}
//                     maxLength={250}
//                     placeholder="Image mein kya dikh raha hai?"
//                     required={form.status === "published"}
//                   />

//                   <BlogImageUpload
//                     key={`cover-${editingId || "new"}`}
//                     value={form.coverImage}
//                     alt={form.coverImageAlt}
//                     label="Choose Cover Image"
//                     disabled={busy}
//                     onUploaded={(url) =>
//                       setForm((previous) => ({
//                         ...previous,
//                         coverImage: url,
//                       }))
//                     }
//                   />
//                 </div>

//                 <div className="min-w-0 space-y-4">
//                   <Field
//                     label="Logo URL / Path"
//                     name="logoImage"
//                     value={form.logoImage}
//                     onChange={handleChange}
//                     placeholder="Upload karne par yahan link bhar jayega"
//                   />

//                   <Field
//                     label="Logo Alt Text"
//                     name="logoAlt"
//                     value={form.logoAlt}
//                     onChange={handleChange}
//                     maxLength={150}
//                     placeholder="AI Gurukl logo"
//                     required={
//                       form.status === "published" &&
//                       Boolean(form.logoImage.trim())
//                     }
//                   />

//                   <BlogImageUpload
//                     key={`logo-${editingId || "new"}`}
//                     value={form.logoImage}
//                     alt={form.logoAlt}
//                     label="Choose Logo"
//                     disabled={busy}
//                     onUploaded={(url) =>
//                       setForm((previous) => ({
//                         ...previous,
//                         logoImage: url,
//                       }))
//                     }
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="border-t border-gray-100 pt-6">
//               <h3 className="mb-4 text-lg font-serif">
//                 SEO Settings
//               </h3>

//               <div className="space-y-4">
//                 <Field
//                   label={`SEO Title (${form.seoTitle.length}/100)`}
//                   name="seoTitle"
//                   value={form.seoTitle}
//                   onChange={handleChange}
//                   maxLength={100}
//                   placeholder="AI Gurukl: AI Learning for Schools | Truee"
//                 />

//                 <Field
//                   label={`SEO Description (${form.seoDescription.length}/300)`}
//                   name="seoDescription"
//                   value={form.seoDescription}
//                   onChange={handleChange}
//                   multiline
//                   rows={3}
//                   maxLength={300}
//                   placeholder="Article ka clear aur short summary likho."
//                 />
//               </div>

//               <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-5">
//                 <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
//                   Search Preview — example
//                 </p>

//                 <p className="break-all text-xs text-green-800">
//                   https://truee.in/blog/
//                   {slugPreview || "article-slug"}
//                 </p>

//                 <p className="mt-2 break-words text-xl text-blue-800">
//                   {seoTitle}
//                 </p>

//                 <p className="mt-2 break-words text-sm text-gray-600">
//                   {seoDescription ||
//                     "SEO description yahan dikhegi."}
//                 </p>

//                 <p className="mt-4 text-xs text-gray-400">
//                   Ye form ka preview hai. Google apna title
//                   ya description bhi dikha sakta hai.
//                 </p>
//               </div>
//             </div>

//             <div className="flex flex-wrap items-center gap-6 border-t border-gray-100 pt-6">
//               <label className="block text-sm font-medium">
//                 Status

//                 <select
//                   name="status"
//                   value={form.status}
//                   onChange={handleChange}
//                   className="ml-3 rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900"
//                 >
//                   <option value="draft">Draft</option>
//                   <option value="published">Published</option>
//                 </select>
//               </label>

//               <label className="flex items-center gap-2 text-sm">
//                 <input
//                   type="checkbox"
//                   name="showOnHome"
//                   checked={form.showOnHome}
//                   onChange={handleChange}
//                   className="h-4 w-4 accent-[#C8A253]"
//                 />

//                 Show on Homepage
//               </label>
//             </div>

//             <button
//               type="submit"
//               className="rounded-xl bg-[#C8A253] px-7 py-3 text-sm font-bold text-black transition hover:bg-[#b89244] disabled:opacity-50"
//             >
//               {busy
//                 ? "Saving..."
//                 : editingId
//                   ? "Save Changes"
//                   : "Save Blog"}
//             </button>
//           </fieldset>
//         </form>
//       </section>

//       <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
//         <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
//           <h2 className="text-xl font-serif">
//             Saved Blogs ({blogs.length})
//           </h2>

//           <input
//             type="search"
//             value={search}
//             onChange={(event) =>
//               setSearch(event.target.value)
//             }
//             placeholder="Search blogs..."
//             aria-label="Search saved blogs"
//             className="rounded-xl border border-gray-200 px-4 py-2 text-sm outline-none focus:border-[#C8A253]"
//           />
//         </div>

//         {loading ? (
//           <p role="status" className="py-6 text-gray-500">
//             Loading blogs...
//           </p>
//         ) : filteredBlogs.length === 0 ? (
//           <p className="py-6 text-gray-500">
//             {blogs.length
//               ? "Search se koi blog nahi mila."
//               : "Abhi koi blog save nahi hai. Upar form bharo."}
//           </p>
//         ) : (
//           <div className="divide-y divide-gray-100">
//             {filteredBlogs.map((blog) => (
//               <div
//                 key={blog._id}
//                 className="flex flex-wrap items-center justify-between gap-4 py-5"
//               >
//                 <div className="min-w-0">
//                   <h3 className="break-words font-semibold">
//                     {blog.title}
//                   </h3>

//                   <p className="mt-1 break-all text-xs text-gray-500">
//                     /blog/{blog.slug}
//                   </p>

//                   <div className="mt-2 flex flex-wrap gap-2">
//                     <span
//                       className={`rounded-full px-3 py-1 text-xs ${
//                         blog.status === "published"
//                           ? "bg-green-50 text-green-700"
//                           : "bg-amber-50 text-amber-800"
//                       }`}
//                     >
//                       {blog.status === "published"
//                         ? "Published"
//                         : "Draft"}
//                     </span>

//                     {blog.showOnHome && (
//                       <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
//                         Homepage selected
//                       </span>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex gap-3">
//                   <button
//                     type="button"
//                     disabled={busy}
//                     onClick={() => editBlog(blog)}
//                     className="rounded-lg border border-gray-200 px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-50"
//                   >
//                     Edit
//                   </button>

//                   <button
//                     type="button"
//                     disabled={busy}
//                     onClick={() => deleteBlog(blog)}
//                     className="rounded-lg border border-red-200 px-4 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
//                   >
//                     Delete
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

import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowDown,
  BookOpen,
  Check,
  CheckCircle,
  FileText,
  Globe2,
  Image as ImageIcon,
  LayoutGrid,
  PenLine,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  X
} from "lucide-react";

import axiosInstance from "../../utils/axiosInstance";
import BlogImageUpload from "../../components/BlogImageUpload";

const emptyForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  category: "",
  authorName: "",
  coverImage: "",
  coverImageAlt: "",
  logoImage: "",
  logoAlt: "",
  seoTitle: "",
  seoDescription: "",
  status: "draft",
  showOnHome: false
};

const makeSlug = value =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getError = error => {
  const data = error.response?.data;

  return (
    data?.message ||
    data?.error ||
    error.message ||
    "Request failed. Please try again."
  );
};

function Field({
  label,
  multiline = false,
  help,
  count,
  className = "",
  ...props
}) {
  const inputClass =
    "w-full rounded-xl border border-[#E6E7E9] bg-[#FCFCFD] px-4 py-3 " +
    "text-sm text-slate-800 outline-none transition focus:border-[#B49759] " +
    "focus:bg-white focus:ring-4 focus:ring-[#C8A253]/10 disabled:opacity-60";

  return (
    <label className={`block min-w-0 ${className}`}>
      <span className="mb-2 flex items-center justify-between gap-3 text-xs font-semibold text-slate-600">
        <span>{label}</span>

        {count != null && (
          <span className="text-[10px] font-normal text-slate-400">
            {count}
          </span>
        )}
      </span>

      {multiline ? (
        <textarea
          {...props}
          className={`${inputClass} resize-y leading-7`}
        />
      ) : (
        <input {...props} className={inputClass} />
      )}

      {help && (
        <span className="mt-2 block text-[11px] leading-5 text-slate-400">
          {help}
        </span>
      )}
    </label>
  );
}

function EditorSection({
  id,
  number,
  title,
  description,
  icon: Icon,
  children
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-[#E8E9EC] bg-white shadow-sm"
    >
      <div className="flex items-start gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EEE5D2] bg-[#FAF7EF] text-[#AA8741]">
          <Icon size={18} />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#AD925C]">
            SECTION {number}
          </p>

          <h3 className="mt-1 text-base font-semibold tracking-tight text-slate-800">
            {title}
          </h3>

          <p className="mt-1 text-xs leading-5 text-slate-400">
            {description}
          </p>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {children}
      </div>
    </section>
  );
}

function BlogCover({ src, title }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return src && !failed ? (
    <img
      src={src}
      alt={title || "Article cover"}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
    />
  ) : (
    <div className="flex h-full items-center justify-center bg-[#F4F2EC]">
      <BookOpen
        size={30}
        strokeWidth={1.2}
        className="text-[#B8A47B]"
      />
    </div>
  );
}

const formatBlogDate = value => {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
};

export default function ManageBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    let cancelled = false;

    const loadBlogs = async () => {
      try {
        const { data } = await axiosInstance.get(
          "/blogs/manage/all"
        );

        if (!data?.success) {
          throw new Error("Unable to load blogs.");
        }

        if (!cancelled) {
          setBlogs(
            Array.isArray(data.blogs) ? data.blogs : []
          );
        }
      } catch (error) {
        if (!cancelled) {
          setNotice({
            type: "error",
            text: getError(error)
          });
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadBlogs();

    return () => {
      cancelled = true;
    };
  }, []);

  const resetForm = () => {
    setForm({ ...emptyForm });
    setEditingId(null);
  };

  const handleChange = event => {
    const { name, value, type, checked } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const editBlog = blog => {
    const nextForm = { ...emptyForm };

    Object.keys(emptyForm).forEach(key => {
      nextForm[key] = blog[key] ?? emptyForm[key];
    });

    setForm(nextForm);
    setEditingId(blog._id);
    setNotice(null);

    document.getElementById("blog-editor")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  const handleSave = async event => {
    event.preventDefault();

    if (busy) return;

    setNotice(null);

    const payload = {
      ...form,
      title: form.title.trim(),
      slug: makeSlug(form.slug || form.title),
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      coverImage: form.coverImage.trim(),
      coverImageAlt: form.coverImageAlt.trim(),
      logoImage: form.logoImage.trim(),
      logoAlt: form.logoAlt.trim(),
      seoTitle: form.seoTitle.trim(),
      seoDescription: form.seoDescription.trim()
    };

    if (
      !payload.title ||
      !payload.slug ||
      !payload.excerpt ||
      !payload.content
    ) {
      setNotice({
        type: "error",
        text: "Title, valid slug, short description aur full article bharo."
      });
      return;
    }

    if (
      payload.status === "published" &&
      (!payload.coverImage || !payload.coverImageAlt)
    ) {
      setNotice({
        type: "error",
        text: "Publish karne ke liye cover image aur uska alt text bharo."
      });
      return;
    }

    if (
      payload.status === "published" &&
      payload.logoImage &&
      !payload.logoAlt
    ) {
      setNotice({
        type: "error",
        text: "Logo ka alt text bhi bharo."
      });
      return;
    }

    setBusy(true);

    try {
      const { data } = editingId
        ? await axiosInstance.put(
            `/blogs/manage/${editingId}`,
            payload
          )
        : await axiosInstance.post(
            "/blogs/manage",
            payload
          );

      if (!data?.success || !data.blog?._id) {
        throw new Error("Unable to save blog.");
      }

      setBlogs(previous => [
        data.blog,
        ...previous.filter(
          blog => blog._id !== data.blog._id
        )
      ]);

      resetForm();

      setNotice({
        type: "success",
        text:
          data.blog.status === "published"
            ? "Blog Published status mein save ho gaya."
            : "Blog Draft mein save ho gaya."
      });
    } catch (error) {
      setNotice({
        type: "error",
        text: getError(error)
      });
    } finally {
      setBusy(false);
    }
  };

  const deleteBlog = async blog => {
    if (busy) return;

    const confirmed = window.confirm(
      `"${blog.title}" permanently delete karna hai?`
    );

    if (!confirmed) return;

    setBusy(true);
    setNotice(null);

    try {
      const { data } = await axiosInstance.delete(
        `/blogs/manage/${blog._id}`
      );

      if (!data?.success) {
        throw new Error("Unable to delete blog.");
      }

      setBlogs(previous =>
        previous.filter(item => item._id !== blog._id)
      );

      if (editingId === blog._id) {
        resetForm();
      }

      setNotice({
        type: "success",
        text: "Blog delete ho gaya."
      });
    } catch (error) {
      setNotice({
        type: "error",
        text: getError(error)
      });
    } finally {
      setBusy(false);
    }
  };

  const published = blogs.filter(
    blog => blog.status === "published"
  ).length;

  const drafts = blogs.filter(
    blog => blog.status !== "published"
  ).length;

  const featured = blogs.filter(
    blog => blog.showOnHome
  ).length;

  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch =
      `${blog.title || ""} ${blog.category || ""} ${blog.status || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return (
      matchesSearch &&
      (
        statusFilter === "all" ||
        blog.status === statusFilter
      )
    );
  });

  const slugPreview = makeSlug(form.slug || form.title);

  const seoTitle =
    form.seoTitle.trim() ||
    (
      form.title.trim()
        ? `${form.title.trim()} | Truee`
        : ""
    );

  const seoDescription =
    form.seoDescription.trim() || form.excerpt.trim();

  const wordCount = form.content.trim()
    ? form.content.trim().split(/\s+/).length
    : 0;

  const checks = [
    [
      "Article title",
      Boolean(form.title.trim() && slugPreview)
    ],
    [
      "Short description",
      Boolean(form.excerpt.trim())
    ],
    [
      "Full article",
      Boolean(form.content.trim())
    ],
    ...(form.status === "published"
      ? [
          [
            "Cover image & alt text",
            Boolean(
              form.coverImage.trim() &&
              form.coverImageAlt.trim()
            )
          ],
          ...(form.logoImage.trim()
            ? [
                [
                  "Logo alt text",
                  Boolean(form.logoAlt.trim())
                ]
              ]
            : [])
        ]
      : [])
  ];

  const completed = checks.filter(
    ([, done]) => done
  ).length;

  const scrollTo = id =>
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  const startNew = () => {
    resetForm();
    setNotice(null);
    scrollTo("blog-editor");
  };

  return (
    <div className="space-y-7 text-slate-900">
      <title>Manage Blogs | Truee</title>
      <meta name="robots" content="noindex, nofollow" />

      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#AA8741]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B69755]" />
            TRUEE JOURNAL · CONTENT STUDIO
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Stories worth sharing.
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Create, refine and publish your brand's next story.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => scrollTo("blog-library")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <LayoutGrid size={15} />
            View library
            <ArrowDown size={13} />
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={startNew}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A98742] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#947638] disabled:opacity-50"
          >
            <Plus size={15} />
            New article
          </button>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          [
            "Total articles",
            blogs.length,
            BookOpen,
            "Your complete journal"
          ],
          [
            "Published",
            published,
            Globe2,
            "Available to your readers"
          ],
          [
            "Drafts",
            drafts,
            FileText,
            "Stories in progress"
          ],
          [
            "Homepage selected",
            featured,
            LayoutGrid,
            "Selected for your homepage"
          ]
        ].map(([label, value, Icon, note]) => (
          <div
            key={label}
            className="rounded-2xl border border-[#E8E9EC] bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-500">
                {label}
              </span>
              <Icon
                size={16}
                className="shrink-0 text-[#AD8C4D]"
              />
            </div>

            <p className="mt-4 text-3xl font-semibold tracking-tight">
              {loading ? "—" : value}
            </p>

            <p className="mt-2 text-[10px] leading-5 text-slate-400">
              {note}
            </p>
          </div>
        ))}
      </div>

      {notice && (
        <div
          role={notice.type === "error" ? "alert" : "status"}
          className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
            notice.type === "error"
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          {notice.type === "error" ? (
            <AlertCircle
              size={18}
              className="mt-0.5 shrink-0"
            />
          ) : (
            <CheckCircle
              size={18}
              className="mt-0.5 shrink-0"
            />
          )}

          <p className="flex-1 leading-6">
            {notice.text}
          </p>

          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss message"
            className="rounded p-1 hover:bg-black/5"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <section
        id="blog-editor"
        className="scroll-mt-28"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-5 w-1 rounded-full bg-[#B69755]" />

            <h2 className="text-lg font-semibold tracking-tight">
              {editingId
                ? "Refine your article"
                : "Create a new article"}
            </h2>

            <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[9px] font-medium uppercase tracking-wider text-slate-400">
              {editingId ? "Editing" : "Unsaved"}
            </span>
          </div>

          <nav
            aria-label="Article editor sections"
            className="flex gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            {[
              ["blog-writing", "01", "Article"],
              ["blog-media", "02", "Media"],
              ["blog-seo", "03", "SEO"]
            ].map(([id, step, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollTo(id)}
                className="rounded-md px-3 py-1.5 text-[11px] text-slate-500 transition hover:bg-[#FAF7EF] hover:text-[#9B7A38]"
              >
                <span className="mr-1.5 text-[9px] text-[#B5A17B]">
                  {step}
                </span>
                {label}
              </button>
            ))}
          </nav>
        </div>

        <form onSubmit={handleSave}>
          <fieldset disabled={busy} className="min-w-0">
            <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
              <div className="min-w-0 space-y-5">
                <EditorSection
                  id="blog-writing"
                  number="01"
                  title="The story"
                  description="Give your article a clear title and bring the story to life."
                  icon={PenLine}
                >
                  <Field
                    label="Blog title *"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    maxLength={200}
                    count={`${form.title.length}/200`}
                  />

                  <Field
                    label="URL slug"
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    maxLength={200}
                    help="Leave blank to generate from the title. Changing a published article's slug changes its link."
                  />

                  {slugPreview && (
                    <p className="-mt-2 break-all text-[11px] text-[#9D813F]">
                      https://truee.in/blog/{slugPreview}
                    </p>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Category"
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      maxLength={100}
                    />

                    <Field
                      label="Author name"
                      name="authorName"
                      value={form.authorName}
                      onChange={handleChange}
                      maxLength={100}
                    />
                  </div>

                  <Field
                    label="Short description *"
                    name="excerpt"
                    value={form.excerpt}
                    onChange={handleChange}
                    multiline
                    rows={3}
                    required
                    maxLength={500}
                    count={`${form.excerpt.length}/500`}
                    help="This summary appears on the article card."
                  />

                  <Field
                    label="Full article *"
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    multiline
                    rows={14}
                    required
                    maxLength={100000}
                    count={`${wordCount.toLocaleString("en-IN")} words`}
                    help="Write in plain text. Leave a blank line between paragraphs."
                  />
                </EditorSection>

                <EditorSection
                  id="blog-media"
                  number="02"
                  title="Visual identity"
                  description="Add a cover that draws readers in, with clear and useful image descriptions."
                  icon={ImageIcon}
                >
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="min-w-0 space-y-4 rounded-xl border border-slate-100 bg-[#FCFCFD] p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <ImageIcon
                          size={15}
                          className="text-[#A98742]"
                        />
                        Article cover
                      </div>

                      <BlogImageUpload
                        key={`cover-${editingId || "new"}`}
                        value={form.coverImage}
                        alt={form.coverImageAlt}
                        label="Choose cover image"
                        disabled={busy}
                        onUploaded={url =>
                          setForm(previous => ({
                            ...previous,
                            coverImage: url
                          }))
                        }
                      />

                      <Field
                        label="Cover image URL / path"
                        name="coverImage"
                        value={form.coverImage}
                        onChange={handleChange}
                        required={form.status === "published"}
                      />

                      <Field
                        label="Cover image alt text"
                        name="coverImageAlt"
                        value={form.coverImageAlt}
                        onChange={handleChange}
                        maxLength={250}
                        required={form.status === "published"}
                        help="Required when publishing."
                      />
                    </div>

                    <div className="min-w-0 space-y-4 rounded-xl border border-slate-100 bg-[#FCFCFD] p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <LayoutGrid
                          size={15}
                          className="text-[#A98742]"
                        />
                        Logo · optional
                      </div>

                      <BlogImageUpload
                        key={`logo-${editingId || "new"}`}
                        value={form.logoImage}
                        alt={form.logoAlt}
                        label="Choose logo"
                        disabled={busy}
                        onUploaded={url =>
                          setForm(previous => ({
                            ...previous,
                            logoImage: url
                          }))
                        }
                      />

                      <Field
                        label="Logo URL / path"
                        name="logoImage"
                        value={form.logoImage}
                        onChange={handleChange}
                      />

                      <Field
                        label="Logo alt text"
                        name="logoAlt"
                        value={form.logoAlt}
                        onChange={handleChange}
                        maxLength={150}
                        required={
                          form.status === "published" &&
                          Boolean(form.logoImage.trim())
                        }
                        help="Required when publishing with a logo."
                      />
                    </div>
                  </div>
                </EditorSection>

                <EditorSection
                  id="blog-seo"
                  number="03"
                  title="Search appearance"
                  description="Choose how your article is described in search results."
                  icon={Search}
                >
                  <Field
                    label="SEO title"
                    name="seoTitle"
                    value={form.seoTitle}
                    onChange={handleChange}
                    maxLength={100}
                    count={`${form.seoTitle.length}/100`}
                  />

                  <Field
                    label="SEO description"
                    name="seoDescription"
                    value={form.seoDescription}
                    onChange={handleChange}
                    multiline
                    rows={3}
                    maxLength={300}
                    count={`${form.seoDescription.length}/300`}
                  />

                  <div className="flex items-start gap-2 rounded-xl border border-[#EEE5D3] bg-[#FBF8F1] p-3 text-[11px] leading-5 text-[#9C834E]">
                    <Search
                      size={14}
                      className="mt-0.5 shrink-0"
                    />
                    <p>
                      Blank SEO fields use the article title
                      and short description in this preview.
                      Google may choose a different title or
                      description in its results.
                    </p>
                  </div>
                </EditorSection>
              </div>

              <aside className="min-w-0 space-y-5 xl:sticky xl:top-24">
                <section className="overflow-hidden rounded-2xl border border-[#E8E9EC] bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                    <h3 className="text-sm font-semibold">
                      Publishing
                    </h3>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[9px] font-medium ${
                        form.status === "published"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-[#FAF6EC] text-[#A18242]"
                      }`}
                    >
                      {form.status === "published"
                        ? "Publish selected"
                        : "Draft selected"}
                    </span>
                  </div>

                  <div className="space-y-5 p-5">
                    <label className="block">
                      <span className="mb-2 block text-xs font-semibold text-slate-600">
                        Article status
                      </span>

                      <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-[#E6E7E9] bg-[#FCFCFD] px-3 py-3 text-sm outline-none focus:border-[#B49759]"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">
                          Published
                        </option>
                      </select>
                    </label>

                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-100 bg-[#FCFCFD] p-3">
                      <input
                        type="checkbox"
                        name="showOnHome"
                        checked={form.showOnHome}
                        onChange={handleChange}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#A98742]"
                      />

                      <span>
                        <span className="block text-xs font-semibold text-slate-600">
                          Feature on homepage
                        </span>

                        <span className="mt-1 block text-[10px] leading-5 text-slate-400">
                          Select this article for your homepage.
                        </span>
                      </span>
                    </label>

                    <div className="border-t border-slate-100 pt-4">
                      <div className="mb-3 flex justify-between text-[10px]">
                        <span className="font-medium text-slate-500">
                          Article checklist
                        </span>

                        <span className="text-[#AA8741]">
                          {completed}/{checks.length}
                        </span>
                      </div>

                      <div className="mb-4 h-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-[#B69755] transition-all"
                          style={{
                            width: `${completed / checks.length * 100}%`
                          }}
                        />
                      </div>

                      <div className="space-y-2.5">
                        {checks.map(([label, done]) => (
                          <div
                            key={label}
                            className="flex items-center gap-2 text-[11px]"
                          >
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full ${
                                done
                                  ? "bg-emerald-50 text-emerald-600"
                                  : "border border-slate-200 text-slate-300"
                              }`}
                            >
                              {done && <Check size={10} />}
                            </span>

                            <span
                              className={
                                done
                                  ? "text-slate-600"
                                  : "text-slate-400"
                              }
                            >
                              {label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A98742] px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#947638] disabled:opacity-50"
                    >
                      <Save size={15} />

                      {busy
                        ? "Saving…"
                        : editingId
                          ? "Save changes"
                          : form.status === "published"
                            ? "Publish article"
                            : "Save draft"}
                    </button>

                    {editingId && (
                      <button
                        type="button"
                        onClick={resetForm}
                        disabled={busy}
                        className="w-full text-center text-xs text-slate-400 transition hover:text-slate-700 disabled:opacity-50"
                      >
                        Cancel editing
                      </button>
                    )}
                  </div>
                </section>

                <section className="overflow-hidden rounded-2xl border border-[#E8E9EC] bg-white shadow-sm">
                  <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
                    <Globe2
                      size={14}
                      className="text-[#A98742]"
                    />

                    <h3 className="text-xs font-semibold text-slate-700">
                      Search preview
                    </h3>
                  </div>

                  <div className="p-5">
                    {seoTitle || seoDescription ? (
                      <>
                        <div className="mb-3 flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F6F2E9] text-[#9B7D3E]">
                            <BookOpen size={13} />
                          </span>

                          <div>
                            <p className="text-[11px] font-medium text-slate-700">
                              TRUEE
                            </p>

                            <p className="mt-0.5 break-all text-[9px] text-slate-400">
                              truee.in/blog/{slugPreview}
                            </p>
                          </div>
                        </div>

                        {seoTitle && (
                          <p className="break-words text-base font-medium leading-6 text-[#284C83]">
                            {seoTitle}
                          </p>
                        )}

                        {seoDescription && (
                          <p className="mt-2 break-words text-[11px] leading-6 text-slate-500">
                            {seoDescription}
                          </p>
                        )}
                      </>
                    ) : (
                      <div className="py-5 text-center">
                        <Search
                          size={23}
                          className="mx-auto text-[#C2B18D]"
                        />

                        <p className="mt-3 text-xs font-medium text-slate-500">
                          Your search preview
                        </p>

                        <p className="mt-2 text-[10px] leading-5 text-slate-400">
                          Add your article or SEO details to
                          see the preview here.
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              </aside>
            </div>
          </fieldset>
        </form>
      </section>

      <section
        id="blog-library"
        className="scroll-mt-28 border-t border-slate-200 pt-7"
      >
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#AA8741]">
              YOUR COLLECTION
            </p>

            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              The journal library
              <span className="ml-1 text-sm font-normal text-slate-400">
                {blogs.length}
              </span>
            </h2>
          </div>

          <label className="block w-full sm:w-64">
            <span className="mb-1.5 block text-[10px] font-medium text-slate-400">
              Search articles
            </span>

            <span className="relative block">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={event =>
                  setSearch(event.target.value)
                }
                aria-label="Search saved blogs"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#B49759]"
              />
            </span>
          </label>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {[
            ["all", "All articles", blogs.length],
            ["published", "Published", published],
            ["draft", "Drafts", drafts]
          ].map(([value, label, count]) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatusFilter(value)}
              aria-pressed={statusFilter === value}
              className={`rounded-lg border px-3 py-2 text-[11px] transition ${
                statusFilter === value
                  ? "border-[#DFD0AE] bg-[#F7F2E7] text-[#967337]"
                  : "border-slate-200 bg-white text-slate-500 hover:border-[#C8B382]"
              }`}
            >
              {label}
              <span className="ml-2 text-[10px] opacity-60">
                {count}
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <div
            role="status"
            aria-label="Loading blogs"
            className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {[1, 2, 3].map(index => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
              >
                <div className="aspect-[16/8] bg-slate-100" />

                <div className="space-y-3 p-5">
                  <div className="h-4 w-3/4 rounded bg-slate-100" />
                  <div className="h-3 w-full rounded bg-slate-50" />
                  <div className="h-3 w-2/3 rounded bg-slate-50" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DDD7C9] bg-white px-6 py-14 text-center">
            <BookOpen
              size={30}
              strokeWidth={1.3}
              className="mx-auto text-[#B7A37A]"
            />

            <h3 className="mt-4 text-base font-medium text-slate-700">
              {blogs.length
                ? "No matching articles"
                : "Your journal starts here"}
            </h3>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              {blogs.length
                ? "Try a different search or article filter."
                : "Write your first story in the editor above."}
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredBlogs.map(blog => (
              <article
                key={blog._id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E6E7E9] bg-white shadow-sm transition hover:border-[#D3C29C] hover:shadow-md"
              >
                <div className="relative aspect-[16/8] overflow-hidden">
                  <BlogCover
                    src={blog.coverImage}
                    title={blog.coverImageAlt || blog.title}
                  />

                  <span
                    className={`absolute left-4 top-4 rounded-full border px-2.5 py-1 text-[9px] font-semibold shadow-sm ${
                      blog.status === "published"
                        ? "border-emerald-100 bg-white/95 text-emerald-700"
                        : "border-[#EDE4D1] bg-white/95 text-[#A18242]"
                    }`}
                  >
                    {blog.status === "published"
                      ? "Published"
                      : "Draft"}
                  </span>

                  {blog.showOnHome && (
                    <span
                      className="absolute right-4 top-4 rounded-lg bg-[#203C34] p-1.5 text-[#E2D4AE]"
                      title="Homepage selected"
                    >
                      <LayoutGrid size={12} />
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[9px]">
                    <span className="font-semibold uppercase tracking-wider text-[#AA8741]">
                      {blog.category || "Uncategorised"}
                    </span>

                    {blog.createdAt && (
                      <time
                        dateTime={blog.createdAt}
                        className="text-slate-400"
                      >
                        {formatBlogDate(blog.createdAt)}
                      </time>
                    )}
                  </div>

                  <h3 className="break-words text-base font-semibold leading-6 tracking-tight text-slate-800">
                    {blog.title}
                  </h3>

                  {blog.excerpt && (
                    <p className="mt-2 line-clamp-2 text-xs leading-6 text-slate-400">
                      {blog.excerpt}
                    </p>
                  )}

                  <p className="mb-5 mt-3 break-all text-[10px] text-slate-400">
                    /blog/{blog.slug}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className="truncate text-[10px] text-slate-400">
                      {blog.authorName || ""}
                    </span>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => editBlog(blog)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE4D7] bg-[#FBF8F1] px-3 py-2 text-[11px] font-medium text-[#9B7B3E] transition hover:bg-[#F4EDDE] disabled:opacity-50"
                      >
                        <PenLine size={12} />
                        Edit article
                      </button>

                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => deleteBlog(blog)}
                        aria-label={`Delete ${blog.title}`}
                        title="Delete article"
                        className="rounded-lg border border-slate-200 p-2 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="flex items-center gap-2 pb-2 text-[10px] text-slate-400">
        <ShieldCheck size={12} />
        TRUEE Management Studio · Journal workspace
      </p>
    </div>
  );
}