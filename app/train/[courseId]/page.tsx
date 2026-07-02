"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Course } from "@/types";
import { getCourseById } from "@/lib/courses";
import { addRecord, generateId } from "@/lib/storage";
import Trainer from "@/components/training/Trainer";

export default function TrainPage() {
  const params = useParams();
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);

  useEffect(() => {
    const id = params.courseId as string;
    const found = getCourseById(id);
    if (found) {
      setCourse(found);
    } else {
      router.replace("/");
    }
  }, [params.courseId, router]);

  const handleComplete = () => {
    if (!course) return;

    addRecord({
      id: generateId(),
      date: new Date().toISOString().split("T")[0],
      courseId: course.id,
      courseName: course.name,
      duration: course.duration,
      completed: true,
    });

    router.push("/history");
  };

  const handleExit = () => {
    if (!course) {
      router.push("/");
      return;
    }

    // Save partial record if some progress was made
    addRecord({
      id: generateId(),
      date: new Date().toISOString().split("T")[0],
      courseId: course.id,
      courseName: course.name,
      duration: 0,
      completed: false,
    });

    router.push("/");
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
      </div>
    );
  }

  return (
    <Trainer
      course={course}
      onComplete={handleComplete}
      onExit={handleExit}
    />
  );
}
