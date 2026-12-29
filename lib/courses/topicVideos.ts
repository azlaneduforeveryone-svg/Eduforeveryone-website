// YouTube lesson for each course topic. This is the only place to add a video:
// use the topicId from the syllabus file, then the title, upload date and length
// (in seconds) exactly as YouTube shows them.
// Titles and dates checked against YouTube on 29 December 2026.

export interface TopicVideo {
  id: string;
  title: string;
  uploadDate: string;
  seconds: number;
}

export const TOPIC_VIDEOS: Record<string, TopicVideo> = {
  // Biology
  "o5090-1.1": { id: "yjz_PRzb2V0", title: "1.1 Cell Structure and Function | O Level Biology 5090", uploadDate: "2026-12-20T08:46:46-08:00", seconds: 267 },
  "o5090-1.2": { id: "OTRNAANmdgw", title: "1.2 Specialised Cells, Tissues and Organs | O Level Biology 5090 & IGCSE 0610", uploadDate: "2026-12-21T00:50:44-08:00", seconds: 427 },
  "o5090-2.1": { id: "_70rjLotSi0", title: "2.1 Concept and Use of a Classification System | O Level Biology 5090 & IGCSE 0610", uploadDate: "2026-12-21T22:14:09-08:00", seconds: 560 },
  "o5090-2.2": { id: "GfLMLCzIYwE", title: "Biology 2.2 Features of Organisms | O Level 5090 & IGCSE 0610", uploadDate: "2026-12-22T21:47:15-08:00", seconds: 524 },
  "o5090-3.1": { id: "xjkx1-7km4U", title: "Biology 3.1 Diffusion and Osmosis | Exam Marking Lesson for O Level and IGCSE", uploadDate: "2026-12-26T02:45:53-08:00", seconds: 419 },
  // Accounting
  "o7707-1.1": { id: "BeHKL5dy_gY", title: "1.1 The Purpose of Accounting | O Level Accounting 7707 & IGCSE 0452", uploadDate: "2026-12-21T04:03:26-08:00", seconds: 384 },
  "o7707-1.2": { id: "-79HnTJSOn4", title: "1.2 The Accounting Equation | O Level Accounting 7707 & IGCSE 0452", uploadDate: "2026-12-21T22:15:52-08:00", seconds: 464 },
  "o7707-2.1": { id: "XCls6tILL8M", title: "Double Entry Made Easy | DEAD CLIC | O Level & IGCSE Accounting 2.1", uploadDate: "2026-12-22T21:53:30-08:00", seconds: 481 },
  "o7707-2.2": { id: "3oK_0JcTyf4", title: "Accounting 2.2 Business Documents | Invoice, Credit & Debit Notes | O Level & IGCSE Accounting", uploadDate: "2026-12-26T02:48:02-08:00", seconds: 371 },
  // Physics
  "p0625-1.1": { id: "9h3vKvxSkmM", title: "1.1 Physical Quantities and Measurement | O Level Physics 5054 & IGCSE 0625", uploadDate: "2026-12-21T04:16:39-08:00", seconds: 430 },
  "p0625-1.2": { id: "JaBW7fX8Y0g", title: "Motion: Speed, Velocity, Graphs and Acceleration | O Level Physics 5054 & IGCSE 0625", uploadDate: "2026-12-21T22:17:07-08:00", seconds: 495 },
  "p0625-1.3": { id: "h2yu-aAWrIc", title: "Mass vs Weight | W = mg Explained | O Level 5054 & IGCSE 0625 Physics", uploadDate: "2026-12-22T21:59:00-08:00", seconds: 468 },
  "p0625-1.4": { id: "GglmQsHwd1k", title: "Physics 1.4 Density | O Level Physics 5054 and IGCSE Physics 0625", uploadDate: "2026-12-26T02:47:09-08:00", seconds: 462 },
  // Mathematics
  "m0580-1.1": { id: "Rtg9aOO8Bdc", title: "1.1 Types of Number | O Level Mathematics 4024 & IGCSE 0580", uploadDate: "2026-12-21T04:19:44-08:00", seconds: 477 },
  "m0580-1.2": { id: "_ghRy2OLvqo", title: "1.2 Sets and Venn Diagrams | O Level Mathematics 4024 & IGCSE 0580", uploadDate: "2026-12-21T22:18:13-08:00", seconds: 450 },
  "m0580-1.3": { id: "ygAMIzynel0", title: "Mathematics 1.3 Powers and Roots | Squares, Cubes and Roots | O Level 4024 and IGCSE 0580", uploadDate: "2026-12-26T02:55:23-08:00", seconds: 518 },
  "m0580-1.4": { id: "ir3azp_3JYw", title: "Mathematics 1.4 Fractions, Decimals and Percentages | O Level and IGCSE Maths", uploadDate: "2026-12-26T02:48:54-08:00", seconds: 512 },
};

/** Fills in videoId on every topic that has a lesson in TOPIC_VIDEOS. */
export function attachTopicVideos(sections: { topics: { topicId: string; videoId?: string }[] }[]): void {
  for (const section of sections) {
    for (const topic of section.topics) {
      const video = TOPIC_VIDEOS[topic.topicId];
      if (video) topic.videoId = video.id;
    }
  }
}

/** VideoObject data for search engines, or null for a video that is not listed above. */
export function videoSchema(videoId: string): Record<string, unknown> | null {
  const video = Object.values(TOPIC_VIDEOS).find((v) => v.id === videoId);
  if (!video) return null;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: `Free EduForEveryone video lesson: ${video.title}.`,
    thumbnailUrl: [`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`],
    uploadDate: video.uploadDate,
    duration: `PT${Math.floor(video.seconds / 60)}M${video.seconds % 60}S`,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
  };
}
