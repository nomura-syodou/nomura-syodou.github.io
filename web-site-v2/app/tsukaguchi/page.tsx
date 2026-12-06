import type { Metadata } from "next";
import ClassroomView from "@/components/ClassroomView";
import JsonLd from "@/components/JsonLd";
import {
  classroomJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { CLASSROOMS } from "@/lib/site";


export const metadata: Metadata = pageMetadata({
  title: "教室紹介 東塚口教室",
  description: CLASSROOMS[1].summary,
  path: "/tsukaguchi/",
});

export default function TsukaguchiPage() {
  const room = CLASSROOMS[1];
  return (
    <>
      <JsonLd data={classroomJsonLd(room)} />
      <ClassroomView room={room} />
    </>
  );
}
