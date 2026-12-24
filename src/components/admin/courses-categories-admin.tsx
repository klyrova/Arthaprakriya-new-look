import { useEffect, useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";

type Category = { id: string; name: string; sort_order: number; is_active: boolean };
type Course = {
  id: string;
  title: string;
  slug: string | null;
  category_id: string | null;
  duration: string | null;
  fee: string | null;
  annual_fee_lakhs: number | null;
  description: string | null;
  is_published: boolean;
  sort_order: number;
};

const emptyCourse = {
  title: "",
  slug: "",
  category_id: "",
  duration: "",
  fee: "",
  annual_fee_lakhs: "",
  description: "",
  is_published: true,
  sort_order: "0",
};

export function CoursesCategoriesAdmin() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [categoryName, setCategoryName] = useState("");
  const [courseForm, setCourseForm] = useState(emptyCourse);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    const [categoryResult, courseResult] = await Promise.all([
      supabase.from("categories").select("*").order("sort_order"),
      supabase.from("courses").select("*").order("sort_order"),
    ]);
    if (categoryResult.error || courseResult.error) {
      setError(categoryResult.error?.message || courseResult.error?.message || "Could not load courses.");
      setLoading(false);
      return;
    }
    setCategories((categoryResult.data ?? []) as Category[]);
    setCourses((courseResult.data ?? []) as Course[]);
    setLoading(false);
  };

  useEffect(() => {
    void load();
  }, []);

  const addCategory = async (event: FormEvent) => {
    event.preventDefault();
    if (!categoryName.trim()) {
      setError("Category name is required.");
      return;
    }
    setError("");
    setMessage("");
    const { error: insertError } = await supabase.from("categories").insert({
      name: categoryName.trim(),
      is_active: true,
      sort_order: categories.length,
    });
    if (insertError) {
      setError(insertError.message);
      return;
    }
    setCategoryName("");
    setMessage("Category created.");
    await load();
  };

  const deleteCategory = async (category: Category) => {
    if (!window.confirm(`Delete ${category.name}?`)) return;
    const { error: deleteError } = await supabase.from("categories").delete().eq("id", category.id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    setMessage("Category deleted.");
    await load();
  };

  const editCourse = (course: Course) => {
    setEditingId(course.id);
    setCourseForm({
      title: course.title,
      slug: course.slug ?? "",
      category_id: course.category_id ?? "",
      duration: course.duration ?? "",
      fee: course.fee ?? "",
      annual_fee_lakhs: course.annual_fee_lakhs?.toString() ?? "",
      description: course.description ?? "",
      is_published: course.is_published,
      sort_order: course.sort_order.toString(),
    });
  };

  const saveCourse = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!courseForm.title.trim()) {
      setError("Course title is required.");
      return;
    }
    setSaving(true);
    const payload = {
      title: courseForm.title.trim(),
      slug: courseForm.slug.trim() || null,
      category_id: courseForm.category_id || null,
      duration: courseForm.duration.trim() || null,
      fee: courseForm.fee.trim() || null,
      annual_fee_lakhs: courseForm.annual_fee_lakhs ? Number(courseForm.annual_fee_lakhs) : null,
      description: courseForm.description.trim() || null,
      is_published: courseForm.is_published,
      sort_order: Number(courseForm.sort_order || 0),
    };
    const result = editingId
      ? await supabase.from("courses").update(payload).eq("id", editingId)
      : await supabase.from("courses").insert(payload);
    setSaving(false);
    if (result.error) {
      setError(result.error.message);
      return;
    }
    setMessage(editingId ? "Course updated." : "Course created.");
    setEditingId(null);
    setCourseForm(emptyCourse);
    await load();
  };

  const deleteCourse = async (course: Course) => {
    if (!window.confirm(`Delete ${course.title}?`)) return;
    const { error: deleteError } = await supabase.from("courses").delete().eq("id", course.id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    setMessage("Course deleted.");
    await load();
  };

  if (loading) {
    return <main className="admin-module-loading"><Loader2 /> Loading courses…</main>;
  }

  return (
    <section className="admin-module-page course-cms">
      <div className="course-cms-heading">
        <div><p>ACADEMIC CATALOG</p><h1>Courses &amp; Categories</h1><span>Manage undergraduate and postgraduate programs and study categories.</span></div>
      </div>
      {message && <div className="admin-status success" role="status">{message}</div>}
      {error && <div className="admin-status error" role="alert">{error}</div>}
      <div className="course-cms-layout">
        <aside className="course-cms-editor">
          <div className="course-cms-panel-title"><div><span>{editingId ? "Editing" : "New record"}</span><h2>{editingId ? "Edit course" : "Add course"}</h2></div>{editingId && <button type="button" onClick={() => { setEditingId(null); setCourseForm(emptyCourse); }}>Cancel</button>}</div>
          <form className="course-cms-form" onSubmit={saveCourse}>
            <label>Course title<input value={courseForm.title} onChange={(event) => setCourseForm({ ...courseForm, title: event.target.value })} required placeholder="e.g. B.E. Computer Science & AI" /></label>
            <label>Slug<input value={courseForm.slug} onChange={(event) => setCourseForm({ ...courseForm, slug: event.target.value })} placeholder="b-e-cse-ai" /></label>
            <label>Category<select value={courseForm.category_id} onChange={(event) => setCourseForm({ ...courseForm, category_id: event.target.value })}><option value="">Select category</option>{categories.map((category) => <option value={category.id} key={category.id}>{category.name}</option>)}</select></label>
            <div className="course-cms-grid">
              <label>Duration<input value={courseForm.duration} onChange={(event) => setCourseForm({ ...courseForm, duration: event.target.value })} placeholder="4 Years" /></label>
              <label>Annual fee<input value={courseForm.fee} onChange={(event) => setCourseForm({ ...courseForm, fee: event.target.value })} placeholder="₹2.1L / year" /></label>
            </div>
            <label>Fee in lakhs (numeric)<input type="number" min="0" step="0.01" value={courseForm.annual_fee_lakhs} onChange={(event) => setCourseForm({ ...courseForm, annual_fee_lakhs: event.target.value })} /></label>
            <label>Description<textarea rows={4} value={courseForm.description} onChange={(event) => setCourseForm({ ...courseForm, description: event.target.value })} /></label>
            <label className="course-cms-published"><input type="checkbox" checked={courseForm.is_published} onChange={(event) => setCourseForm({ ...courseForm, is_published: event.target.checked })} /> Published</label>
            <button type="submit" disabled={saving}>{saving ? "Saving…" : editingId ? "Update course" : "Create course"}</button>
          </form>
        </aside>
        <div className="course-cms-directory">
          <div className="course-cms-directory-heading"><div><h2>Courses</h2><span>{courses.length} records</span></div></div>
          <div className="course-cms-table">
            <div className="course-cms-table-head"><span>Course</span><span>Category</span><span>Duration</span><span>Fee</span><span>Status</span><span>Actions</span></div>
            {courses.map((course) => (
              <div className="course-cms-table-row" key={course.id}>
                <div><strong>{course.title}</strong><small>{course.slug ?? "—"}</small></div>
                <span>{categories.find((category) => category.id === course.category_id)?.name ?? "—"}</span>
                <span>{course.duration ?? "—"}</span>
                <strong>{course.fee ?? "—"}</strong>
                <span><i className={course.is_published ? "published" : ""} />{course.is_published ? "Published" : "Draft"}</span>
                <div className="course-cms-actions"><button type="button" onClick={() => editCourse(course)}>Edit</button><button type="button" className="danger" onClick={() => deleteCourse(course)}>Delete</button></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="course-cms-categories">
        <h2>Course Categories</h2>
        <form onSubmit={addCategory}><input value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="New category name" required /><button type="submit">Add category</button></form>
        <div>{categories.map((category) => <div key={category.id}><span>{category.name}</span><button type="button" onClick={() => deleteCategory(category)}>×</button></div>)}</div>
      </div>
    </section>
  );
}
