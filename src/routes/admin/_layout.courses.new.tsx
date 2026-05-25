import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CourseForm } from "@/components/course/CourseForm";
import { CurriculumBuilder } from "@/components/course/CurriculumBuilder";
import { PublishBar } from "@/components/course/PublishBar";
import { PageHeader } from "@/components/admin/PageHeader";
import { useCourseStore } from "@/lib/course-store";

export const Route = createFileRoute("/admin/_layout/courses/new")({
  component: AddCoursePage,
});

function AddCoursePage() {
  useEffect(() => {
    useCourseStore.getState().reset();
  }, []);

  return (
    <div className="pb-24">
      <PageHeader
        title="Add New Course"
        description="Create a course and add its videos. Each level is its own course — no sections, just a clean video playlist."
      />
      <div className="space-y-8">
        <CourseForm />
        <CurriculumBuilder />
      </div>
      <PublishBar />
    </div>
  );
}