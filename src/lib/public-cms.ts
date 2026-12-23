import { supabase } from "@/integrations/supabase/client";
import type { CollegeProfile, GalleryPhoto } from "@/lib/colleges";

const storagePublicUrl = (bucket: string, path: string) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
};

export async function fetchPublicColleges(): Promise<CollegeProfile[]> {
  const [collegesResult, categoriesResult, citiesResult, imagesResult, courseLinksResult, coursesResult] =
    await Promise.all([
      supabase.from("colleges").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("categories").select("id,name").eq("is_active", true),
      supabase.from("cities").select("id,name").eq("is_active", true),
      supabase.from("college_images").select("*").order("sort_order"),
      supabase.from("college_courses").select("college_id,course_id"),
      supabase.from("courses").select("id,title,duration,fee").eq("is_published", true),
    ]);

  const error =
    collegesResult.error ||
    categoriesResult.error ||
    citiesResult.error ||
    imagesResult.error ||
    courseLinksResult.error ||
    coursesResult.error;
  if (error) throw error;

  const categoryMap = new Map((categoriesResult.data ?? []).map((row) => [row.id, row.name]));
  const cityMap = new Map((citiesResult.data ?? []).map((row) => [row.id, row.name]));
  const courseMap = new Map((coursesResult.data ?? []).map((row) => [row.id, row]));
  const links = courseLinksResult.data ?? [];

  return (collegesResult.data ?? []).map((college) => {
    const images = (imagesResult.data ?? [])
      .filter((image) => image.college_id === college.id)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    const primaryLink = links.find((link) => link.college_id === college.id);
    const primaryCourse = primaryLink ? courseMap.get(primaryLink.course_id) : undefined;
    const mainImage = storagePublicUrl("college-images", images[0]?.storage_path ?? "");
    const gallery: GalleryPhoto[] = images.slice(1).map((image, index) => ({
      src: storagePublicUrl("college-images", image.storage_path),
      label: image.alt_text ?? `Campus photo ${index + 1}`,
      caption: image.caption ?? "",
    }));
    const cityName = college.city_id ? (cityMap.get(college.city_id) ?? "") : "";

    return {
      id: college.id,
      name: college.name,
      city: cityName,
      location: college.location_text ?? cityName,
      discipline: college.category_id ? (categoryMap.get(college.category_id) ?? "General") : "General",
      course: primaryCourse?.title ?? "Course information pending",
      fee: college.fee ?? primaryCourse?.fee ?? "Fee pending",
      annualFeeLakhs: college.annual_fee_lakhs ?? 0,
      duration: college.duration ?? primaryCourse?.duration ?? "Duration pending",
      accreditation: college.accreditation ?? "Accreditation pending",
      highlights: [],
      overview: college.overview ?? "",
      defaultTag: "Verified profile",
      baseScore: 0,
      image: mainImage,
      website: college.website ?? "",
      gallery,
    };
  });
}

export async function fetchPublicCities() {
  const { data, error } = await supabase
    .from("cities")
    .select("id,name,state_id,is_active")
    .eq("is_active", true)
    .order("sort_order");
  if (error) throw error;
  return data ?? [];
}
