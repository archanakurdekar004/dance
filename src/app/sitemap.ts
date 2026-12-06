import type { MetadataRoute } from "next";
import { facultyData } from "@/data/faculty";
import { testimonialsData } from "@/data/testimonials";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://brundavanakalanikethana.in";
  const routes = [
    "",
    "/about",
    "/founder",
    "/training/courses",
    "/training/examinations",
    "/performances",
    "/gallery",
    "/admissions",
  ];

  if (facultyData.length > 0) routes.push("/faculty");
  if (testimonialsData.length > 0) routes.push("/testimonials");

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/performances" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
