import { useEffect, useRef, useState, type FormEvent } from "react";
import { Loader2, Trash2, Upload } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";

type StateRow = { id: string; name: string; sort_order: number; is_active: boolean };
type CityRow = { id: string; state_id: string | null; name: string; sort_order: number; is_active: boolean };
type CategoryRow = { id: string; name: string; sort_order: number; is_active: boolean };
type CollegeRow = {
  id: string;
  name: string;
  slug: string | null;
  city_id: string | null;
  location_text: string | null;
  category_id: string | null;
  overview: string | null;
  fee: string | null;
  annual_fee_lakhs: number | null;
  duration: string | null;
  accreditation: string | null;
  website: string | null;
  is_published: boolean;
  sort_order: number;
};
type CollegeImageRow = {
  id: string;
  college_id: string;
  storage_path: string;
  alt_text: string | null;
  caption: string | null;
  sort_order: number | null;
};

const emptyCollege = {
  name: "",
  slug: "",
  city_id: "",
  location_text: "",
  category_id: "",
  overview: "",
  fee: "",
  annual_fee_lakhs: "",
  duration: "",
  accreditation: "",
  website: "",
  is_published: true,
  sort_order: "0",
};

export function CollegesCitiesAdmin() {
  const [states, setStates] = useState<StateRow[]>([]);
  const [cities, setCities] = useState<CityRow[]>([]);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [colleges, setColleges] = useState<CollegeRow[]>([]);
  const [images, setImages] = useState<Record<string, CollegeImageRow[]>>({});
  const [collegeForm, setCollegeForm] = useState(emptyCollege);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [cityName, setCityName] = useState("");
  const [cityStateId, setCityStateId] = useState("");
  const [cityEditingId, setCityEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    setError("");
    const [statesResult, citiesResult, categoriesResult, collegesResult, imagesResult] =
      await Promise.all([
        supabase.from("states").select("*").order("sort_order"),
        supabase.from("cities").select("*").order("sort_order"),
        supabase.from("categories").select("*").order("sort_order"),
        supabase.from("colleges").select("*").order("sort_order"),
        supabase.from("college_images").select("*").order("sort_order"),
      ]);
    const firstError =
      statesResult.error ||
      citiesResult.error ||
      categoriesResult.error ||
      collegesResult.error ||
      imagesResult.error;
    if (firstError) {
      setError(firstError.message);
      setLoading(false);
      return;
    }
    setStates((statesResult.data ?? []) as StateRow[]);
    setCities((citiesResult.data ?? []) as CityRow[]);
    setCategories((categoriesResult.data ?? []) as CategoryRow[]);
    setColleges((collegesResult.data ?? []) as CollegeRow[]);
    const grouped: Record<string, CollegeImageRow[]> = {};
    for (const image of (imagesResult.data ?? []) as CollegeImageRow[]) {
      grouped[image.college_id] = [...(grouped[image.college_id] ?? []), image];
    }
    setImages(grouped);
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  const saveCollege = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!collegeForm.name.trim()) {
      setError("College name is required.");
      return;
    }
    setSaving(true);
    const payload = {
      name: collegeForm.name.trim(),
      slug: collegeForm.slug.trim() || null,
      city_id: collegeForm.city_id || null,
      location_text: collegeForm.location_text.trim() || null,
      category_id: collegeForm.category_id || null,
      overview: collegeForm.overview.trim() || null,
      fee: collegeForm.fee.trim() || null,
      annual_fee_lakhs: collegeForm.annual_fee_lakhs ? Number(collegeForm.annual_fee_lakhs) : null,
      duration: collegeForm.duration.trim() || null,
      accreditation: collegeForm.accreditation.trim() || null,
      website: collegeForm.website.trim() || null,
      is_published: collegeForm.is_published,
      sort_order: Number(collegeForm.sort_order || 0),
    };
    const result = editingId
      ? await supabase.from("colleges").update(payload).eq("id", editingId)
      : await supabase.from("colleges").insert(payload);
    setSaving(false);
    if (result.error) {
      setError(result.error.message);
      return;
    }
    setMessage(editingId ? "College updated." : "College created.");
    setEditingId(null);
    setCollegeForm(emptyCollege);
    await load();
  };

  const editCollege = (college: CollegeRow) => {
    setEditingId(college.id);
    setCollegeForm({
      name: college.name,
      slug: college.slug ?? "",
      city_id: college.city_id ?? "",
      location_text: college.location_text ?? "",
      category_id: college.category_id ?? "",
      overview: college.overview ?? "",
      fee: college.fee ?? "",
      annual_fee_lakhs: college.annual_fee_lakhs?.toString() ?? "",
      duration: college.duration ?? "",
      accreditation: college.accreditation ?? "",
      website: college.website ?? "",
      is_published: college.is_published,
      sort_order: college.sort_order.toString(),
    });
  };

  const deleteCollege = async (college: CollegeRow) => {
    if (!window.confirm(`Delete ${college.name}? This cannot be undone.`)) return;
    setError("");
    const { error: deleteError } = await supabase.from("colleges").delete().eq("id", college.id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    setMessage("College deleted.");
    await load();
  };

  const saveCity = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!cityName.trim()) {
      setError("City name is required.");
      return;
    }
    const payload = {
      name: cityName.trim(),
      state_id: cityStateId || null,
      is_active: true,
      sort_order: cities.length,
    };
    const result = cityEditingId
      ? await supabase.from("cities").update(payload).eq("id", cityEditingId)
      : await supabase.from("cities").insert(payload);
    if (result.error) {
      setError(result.error.message);
      return;
    }
    setCityEditingId(null);
    setCityName("");
    setCityStateId("");
    setMessage(cityEditingId ? "City updated." : "City created.");
    await load();
  };

  const deleteCity = async (city: CityRow) => {
    if (!window.confirm(`Delete ${city.name}?`)) return;
    const { error: deleteError } = await supabase.from("cities").delete().eq("id", city.id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    setMessage("City deleted.");
    await load();
  };

  const uploadImage = async (collegeId: string, file: File) => {
    setUploadingId(collegeId);
    setError("");
    setMessage("");
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "-");
    const path = `${collegeId}/${Date.now()}-${safeName}`;
    const upload = await supabase.storage.from("college-images").upload(path, file, { upsert: false });
    if (upload.error) {
      setError(upload.error.message);
      setUploadingId(null);
      return;
    }
    const insert = await supabase.from("college_images").insert({
      college_id: collegeId,
      storage_path: path,
      alt_text: file.name,
      sort_order: (images[collegeId]?.length ?? 0),
    });
    setUploadingId(null);
    if (insert.error) {
      setError(insert.error.message);
      return;
    }
    setMessage("Image uploaded.");
    await load();
  };

  const removeImage = async (image: CollegeImageRow) => {
    if (!window.confirm("Remove this image?")) return;
    const { error: storageError } = await supabase.storage.from("college-images").remove([image.storage_path]);
    if (storageError) {
      setError(storageError.message);
      return;
    }
    const { error: rowError } = await supabase.from("college_images").delete().eq("id", image.id);
    if (rowError) {
      setError(rowError.message);
      return;
    }
    setMessage("Image removed.");
    await load();
  };

  const replaceImage = async (image: CollegeImageRow, file: File) => {
    setUploadingId(image.college_id);
    setError("");
    setMessage("");
    const upload = await supabase.storage
      .from("college-images")
      .upload(image.storage_path, file, { upsert: true });
    setUploadingId(null);
    if (upload.error) {
      setError(upload.error.message);
      return;
    }
    setMessage("Image replaced.");
  };

  const imageUrl = (path: string) =>
    /^https?:\/\//i.test(path)
      ? path
      : supabase.storage.from("college-images").getPublicUrl(path).data.publicUrl;

  if (loading) {
    return <main className="admin-module-loading"><Loader2 /> Loading colleges and cities…</main>;
  }

  return (
    <section className="admin-module-page">
      <div className="admin-module-heading">
        <p>DIRECTORY MANAGEMENT</p>
        <h1>Colleges &amp; Cities</h1>
        <span>Manage institutions, locations and college media.</span>
      </div>
      {message && <div className="admin-status success" role="status">{message}</div>}
      {error && <div className="admin-status error" role="alert">{error}</div>}
      <div className="admin-college-layout">
        <form className="admin-module-card admin-college-form" onSubmit={saveCollege}>
          <h2>{editingId ? "Edit College" : "Add College"}</h2>
          <label>College name<input value={collegeForm.name} onChange={(e) => setCollegeForm({ ...collegeForm, name: e.target.value })} required /></label>
          <label>Slug<input value={collegeForm.slug} onChange={(e) => setCollegeForm({ ...collegeForm, slug: e.target.value })} placeholder="atria-institute" /></label>
          <label>City<select value={collegeForm.city_id} onChange={(e) => setCollegeForm({ ...collegeForm, city_id: e.target.value })}><option value="">Select city</option>{cities.map((city) => <option value={city.id} key={city.id}>{city.name}</option>)}</select></label>
          <label>Location text<input value={collegeForm.location_text} onChange={(e) => setCollegeForm({ ...collegeForm, location_text: e.target.value })} /></label>
          <label>Study area<select value={collegeForm.category_id} onChange={(e) => setCollegeForm({ ...collegeForm, category_id: e.target.value })}><option value="">Select study area</option>{categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select></label>
          <label>Overview<textarea value={collegeForm.overview} onChange={(e) => setCollegeForm({ ...collegeForm, overview: e.target.value })} /></label>
          <div className="admin-form-grid">
            <label>Annual fee<input value={collegeForm.fee} onChange={(e) => setCollegeForm({ ...collegeForm, fee: e.target.value })} /></label>
            <label>Fee lakhs numeric<input type="number" min="0" step="0.01" value={collegeForm.annual_fee_lakhs} onChange={(e) => setCollegeForm({ ...collegeForm, annual_fee_lakhs: e.target.value })} /></label>
          </div>
          <div className="admin-form-grid">
            <label>Duration<input value={collegeForm.duration} onChange={(e) => setCollegeForm({ ...collegeForm, duration: e.target.value })} /></label>
            <label>Accreditation<input value={collegeForm.accreditation} onChange={(e) => setCollegeForm({ ...collegeForm, accreditation: e.target.value })} /></label>
          </div>
          <label>Website<input type="url" value={collegeForm.website} onChange={(e) => setCollegeForm({ ...collegeForm, website: e.target.value })} /></label>
          <label className="admin-checkbox"><input type="checkbox" checked={collegeForm.is_published} onChange={(e) => setCollegeForm({ ...collegeForm, is_published: e.target.checked })} /> Published</label>
          <button type="submit" disabled={saving}>{saving ? <><Loader2 className="admin-login-spinner" /> Saving…</> : editingId ? "Update College" : "Create College"}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setCollegeForm(emptyCollege); }}>Cancel edit</button>}
        </form>

        <div className="admin-module-card admin-colleges-list">
          <div className="admin-module-list-heading"><h2>Colleges</h2><span>{colleges.length} shown</span></div>
          {colleges.map((college) => (
            <article className="admin-college-row" key={college.id}>
              <div>
                <h3>{college.name}</h3>
                <p>{college.location_text || cities.find((city) => city.id === college.city_id)?.name || "Location pending"}</p>
                <strong>{categories.find((category) => category.id === college.category_id)?.name || "Study area pending"}</strong>
              </div>
              <div className="admin-college-row-meta"><strong>{college.fee || "Fee pending"}</strong></div>
              <div className="admin-row-actions"><button type="button" onClick={() => editCollege(college)}>Edit</button><button type="button" onClick={() => deleteCollege(college)}>Delete</button></div>
              <div className="admin-college-images">
                {(images[college.id] ?? []).map((image) => (
                  <div key={image.id}>
                    <img src={imageUrl(image.storage_path)} alt={image.alt_text ?? college.name} />
                    <button type="button" aria-label={`Replace ${image.alt_text || "college image"}`} onClick={() => {
                      if (replaceInputRef.current) replaceInputRef.current.dataset.imageId = image.id;
                      replaceInputRef.current?.click();
                    }}>Replace</button>
                    <button type="button" aria-label={`Remove ${image.alt_text || "college image"}`} onClick={() => removeImage(image)}><Trash2 size={14} /></button>
                  </div>
                ))}
                <button type="button" onClick={() => { if (fileInputRef.current) fileInputRef.current.dataset.collegeId = college.id; fileInputRef.current?.click(); }}>
                  {uploadingId === college.id ? <Loader2 className="admin-login-spinner" /> : <Upload size={15} />}
                  Upload
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          const collegeId = fileInputRef.current?.dataset.collegeId;
          const file = event.target.files?.[0];
          if (collegeId && file) void uploadImage(collegeId, file);
          event.target.value = "";
        }}
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          const imageId = replaceInputRef.current?.dataset.imageId;
          const file = event.target.files?.[0];
          const image = Object.values(images).flat().find((item) => item.id === imageId);
          if (image && file) void replaceImage(image, file);
          event.target.value = "";
        }}
      />
      <div className="admin-module-card admin-cities-card">
        <h2>Cities &amp; States</h2>
        <form onSubmit={saveCity}>
          <input value={cityName} onChange={(event) => setCityName(event.target.value)} placeholder="City name" required />
          <select value={cityStateId} onChange={(event) => setCityStateId(event.target.value)}><option value="">State (optional)</option>{states.map((state) => <option value={state.id} key={state.id}>{state.name}</option>)}</select>
          <button type="submit">{cityEditingId ? "Update city" : "Create city"}</button>
        </form>
        <div className="admin-city-chips">
          {cities.map((city) => (
            <div key={city.id}>
              <button type="button" onClick={() => { setCityEditingId(city.id); setCityName(city.name); setCityStateId(city.state_id ?? ""); }}>{city.name}</button>
              <button type="button" onClick={() => deleteCity(city)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
