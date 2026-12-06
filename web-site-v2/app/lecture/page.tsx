import type { Metadata } from "next";
import ClassroomView from "@/components/ClassroomView";
import JsonLd from "@/components/JsonLd";
import {
  classroomJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { CLASSROOMS } from "@/lib/site";


export const metadata: Metadata = pageMetadata({
  title: "教室紹介 伊丹野間教室",
  description: CLASSROOMS[0].summary,
  path: "/lecture/",
});

export default function LecturePage() {
  const room = CLASSROOMS[0];
  return (
    <>
      <JsonLd data={classroomJsonLd(room)} />
      <ClassroomView room={room} />
    </>
  );
}
