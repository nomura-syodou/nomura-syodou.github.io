import type { Metadata } from "next";
import ClassroomView from "@/components/ClassroomView";
import JsonLd from "@/components/JsonLd";
import {
  classroomJsonLd,
  pageMetadata,
} from "@/lib/seo";
import { CLASSROOMS } from "@/lib/site";


export const metadata: Metadata = pageMetadata({
  title: "教室紹介 西宮北口教室",
  description: CLASSROOMS[2].summary,
  path: "/nishikita/",
});

export default function NishikitaPage() {
  const room = CLASSROOMS[2];
  return (
    <>
      <JsonLd data={classroomJsonLd(room)} />
      <ClassroomView room={room} />
    </>
  );
}
