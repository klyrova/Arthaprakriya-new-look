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
  const [cityStateName, setCityStateName] = useState("");
  const [cityEditingId, setCityEditingId] = useState<string | null>(null);
  const [panelMode, setPanelMode] = useState<"colleges" | "cities">("colleges");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collegeSearch, setCollegeSearch] = useState("");
  const [disciplineFilter, setDisciplineFilter] = useState("All areas");
  const [cityFilter, setCityFilter] = useState("All cities");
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
    setDrawerOpen(true);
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
    let resolvedStateId = cityStateId || null;
    const stateName = cityStateName.trim();
    if (stateName) {
      const existingState = states.find((state) => state.name.toLowerCase() === stateName.toLowerCase());
      if (existingState) {
        resolvedStateId = existingState.id;
      } else {
        const { data: createdState, error: stateError } = await supabase
          .from("states")
          .insert({ name: stateName, is_active: true, sort_order: states.length })
          .select("id")
          .single();
        if (stateError) {
          setError(stateError.message);
          return;
        }
        resolvedStateId = createdState.id;
        setStates((rows) => [...rows, { id: createdState.id, name: stateName, sort_order: states.length, is_active: true }]);
      }
    }

    const payload = {
      name: cityName.trim(),
      state_id: resolvedStateId,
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
    setCityStateName("");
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

  const filteredColleges = colleges.filter((college) => {
    const cityName = cities.find((city) => city.id === college.city_id)?.name ?? "";
    const area = categories.find((category) => category.id === college.category_id)?.name ?? "";
    return `${college.name} ${college.slug ?? ""}`.toLowerCase().includes(collegeSearch.toLowerCase())
      && (disciplineFilter === "All areas" || area === disciplineFilter)
      && (cityFilter === "All cities" || cityName === cityFilter);
  });

  const openNew = () => {
    setEditingId(null);
    setCollegeForm(emptyCollege);
    setDrawerOpen(true);
  };

  return (
    <section className="admin-module-page cc-reference">
      <div className="cc-title-row">
        <div>
          <p>DIRECTORY MANAGEMENT</p>
          <h1>Colleges &amp; Cities</h1>
          <span>View, filter, and manage institutions or city locations in one place.</span>
        </div>
        {panelMode === "colleges" && <button type="button" className="cc-primary-action" onClick={openNew}>+ Add college</button>}
      </div>

      {message && <div className="admin-status success" role="status">{message}</div>}
      {error && <div className="admin-status error" role="alert">{error}</div>}

      <div className="cc-tabs">
        <button type="button" className={panelMode === "colleges" ? "active" : ""} onClick={() => setPanelMode("colleges")}>
          Colleges <b>{colleges.length}</b>
        </button>
        <button type="button" className={panelMode === "cities" ? "active" : ""} onClick={() => setPanelMode("cities")}>
          Cities &amp; States <b>{cities.length}</b>
        </button>
      </div>

      {panelMode === "colleges" ? (
        <div className="cc-workspace">
          <div className="cc-toolbar">
            <input value={collegeSearch} onChange={(event) => setCollegeSearch(event.target.value)} placeholder="Search colleges by name or slug..." />
            <select value={disciplineFilter} onChange={(event) => setDisciplineFilter(event.target.value)}>
              <option>All areas</option>
              {categories.map((category) => <option key={category.id}>{category.name}</option>)}
            </select>
            <select value={cityFilter} onChange={(event) => setCityFilter(event.target.value)}>
              <option>All cities</option>
              {cities.map((city) => <option key={city.id}>{city.name}</option>)}
            </select>
          </div>
          <div className="cc-desktop-table">
            <div className="cc-table-head">
              <span>Institution</span><span>City</span><span>Study area</span><span>Annual fee</span><span>Status</span><span>Actions</span>
            </div>
            {filteredColleges.map((college) => {
              const cityName = cities.find((city) => city.id === college.city_id)?.name ?? "—";
              const area = categories.find((category) => category.id === college.category_id)?.name ?? "—";
              const photoCount = (images[college.id] ?? []).length;
              return (
                <div className="cc-table-row" key={college.id}>
                  <div className="cc-institution">
                    <div>
                      <strong>{college.name}</strong>
                      <small>{college.slug ? `${college.slug} · ` : ""}<span aria-hidden="true">▣</span> {photoCount} {photoCount === 1 ? "photo" : "photos"}</small>
                    </div>
                  </div>
                  <span>{cityName}</span>
                  <span><i className="cc-area-pill">{area}</i></span>
                  <strong className={college.fee ? "cc-fee" : "cc-fee cc-fee-missing"}>
                    {college.fee || "Check fee"}
                  </strong>
                  <span><i className={`cc-status ${college.is_published ? "published" : ""}`} />{college.is_published ? "Published" : "Draft"}</span>
                  <div className="cc-actions"><button type="button" onClick={() => editCollege(college)}>Edit</button><button type="button" className="danger" onClick={() => deleteCollege(college)}>Delete</button></div>
                </div>
              );
            })}
          </div>
          <div className="cc-mobile-list">
            {filteredColleges.map((college) => {
              const cityName = cities.find((city) => city.id === college.city_id)?.name ?? "—";
              const area = categories.find((category) => category.id === college.category_id)?.name ?? "—";
              return (
                <article className="cc-mobile-card" key={college.id}>
                  <div className="cc-mobile-card-top"><div className="cc-institution-icon">🏛</div><div><h3>{college.name}</h3><p>{cityName} · <i>{area}</i></p></div></div>
                  <div className="cc-mobile-card-foot"><strong>{college.fee || "—"}</strong><span>{(images[college.id] ?? []).length} photos</span><div className="cc-actions"><button type="button" onClick={() => editCollege(college)}>Edit</button><button type="button" className="danger" onClick={() => deleteCollege(college)}>Delete</button></div></div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="cc-cities-reference">
          <div className="cc-cities-form">
            <h2>New city</h2>
            <form onSubmit={saveCity}>
              <input value={cityName} onChange={(event) => setCityName(event.target.value)} placeholder="City name" required />
              <input value={cityStateName} onChange={(event) => setCityStateName(event.target.value)} placeholder="State" />
              <button type="submit">{cityEditingId ? "Update city" : "Add city"}</button>
            </form>
          </div>
          <div className="cc-city-chips">
            {cities.map((city) => <div key={city.id}><button type="button" onClick={() => { setCityEditingId(city.id); setCityName(city.name); setCityStateId(city.state_id ?? ""); setCityStateName(states.find((state) => state.id === city.state_id)?.name ?? ""); }}>{city.name}</button><button type="button" onClick={() => deleteCity(city)}>×</button></div>)}
          </div>
        </div>
      )}

      {drawerOpen && (
        <>
          <button type="button" className="cc-drawer-backdrop" aria-label="Close editor" onClick={() => setDrawerOpen(false)} />
          <aside className="cc-record-drawer">
            <div className="cc-drawer-heading"><div><span>{editingId ? "EDIT RECORD" : "NEW RECORD"}</span><h2>{editingId ? "Edit college" : "Add college"}</h2></div><button type="button" onClick={() => setDrawerOpen(false)}>×</button></div>
            <form className="cc-drawer-form" onSubmit={async (event) => { await saveCollege(event); setDrawerOpen(false); }}>
              <label>College name<input value={collegeForm.name} onChange={(event) => setCollegeForm({ ...collegeForm, name: event.target.value })} required placeholder="Institution name" /></label>
              <label>Slug<input value={collegeForm.slug} onChange={(event) => setCollegeForm({ ...collegeForm, slug: event.target.value })} placeholder="institution-name" /></label>
              <div className="cc-drawer-grid">
                <label>City<select value={collegeForm.city_id} onChange={(event) => setCollegeForm({ ...collegeForm, city_id: event.target.value })}><option value="">Select city</option>{cities.map((city) => <option value={city.id} key={city.id}>{city.name}</option>)}</select></label>
                <label>Study area<select value={collegeForm.category_id} onChange={(event) => setCollegeForm({ ...collegeForm, category_id: event.target.value })}><option value="">Select area</option>{categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select></label>
              </div>
              <label>Overview<textarea rows={4} value={collegeForm.overview} onChange={(event) => setCollegeForm({ ...collegeForm, overview: event.target.value })} placeholder="Brief institution highlights..." /></label>
              <div className="cc-drawer-grid">
                <label>Annual fee<input value={collegeForm.fee} onChange={(event) => setCollegeForm({ ...collegeForm, fee: event.target.value })} placeholder="₹2.4L / year" /></label>
                <label>Accreditation<input value={collegeForm.accreditation} onChange={(event) => setCollegeForm({ ...collegeForm, accreditation: event.target.value })} /></label>
              </div>
              <label>Website<input type="url" value={collegeForm.website} onChange={(event) => setCollegeForm({ ...collegeForm, website: event.target.value })} placeholder="https://" /></label>
              <label className="cc-campus-upload">Campus photos<button type="button" onClick={() => { if (editingId && fileInputRef.current) fileInputRef.current.dataset.collegeId = editingId; fileInputRef.current?.click(); }}>Upload campus images (JPG, PNG)</button></label>
              {editingId && (images[editingId] ?? []).length > 0 && <div className="cc-drawer-images">{(images[editingId] ?? []).map((image) => <div key={image.id}><img src={imageUrl(image.storage_path)} alt="" /><button type="button" onClick={() => removeImage(image)}>×</button></div>)}</div>}
              <label className="cc-published"><input type="checkbox" checked={collegeForm.is_published} onChange={(event) => setCollegeForm({ ...collegeForm, is_published: event.target.checked })} />Published on public website</label>
              <div className="cc-drawer-actions"><button type="button" onClick={() => setDrawerOpen(false)}>Cancel</button><button type="submit" disabled={saving}>{saving ? "Saving…" : editingId ? "Save changes" : "Create college"}</button></div>
            </form>
          </aside>
        </>
      )}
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
    </section>
  );
}
