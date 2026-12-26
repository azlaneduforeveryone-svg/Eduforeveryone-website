// Checks that need no database. Run: npm run test:unit
import test from "node:test";
import assert from "node:assert/strict";
import { closeCutAnswer, separateLists } from "../lib/courses/tutorText";
import { imageSize } from "../lib/courses/imageSize";
import { buildExam } from "../lib/courses/examEngine";
import { EXAM_COURSES } from "../lib/courses/examCourses";
import type { CourseMcq } from "../lib/courses/accountingSyllabus";
import { oLevelAccountingMcqs } from "../lib/courses/oLevelAccountingMcqs";

test("a cut tutor answer ends cleanly", () => {
  const out = closeCutAnswer("**Cell** is a unit of life. It has parts. **Mito");
  assert.match(out, /^\*\*Cell\*\* is a unit of life\. It has parts\.\n\n/);
  assert.equal((out.match(/\*\*/g) ?? []).length % 2, 0);
});

test("bullets directly under text become a separate list", () => {
  assert.equal(separateLists("Parts\n- one\n- two\nEnd"), "Parts\n\n- one\n- two\n\nEnd");
});

test("diagram sizes are known", () => {
  assert.deepEqual(imageSize("/images/biology/1-1-animal-cell.svg"), { width: 860, height: 420 });
  assert.deepEqual(imageSize("/images/not-there.svg"), {});
});

test("a practice exam has the right length, no repeats and correct answers", () => {
  const course = EXAM_COURSES.find((c) => c.id === "accounting")!;
  const level = course.levels[0];
  for (let i = 0; i < 25; i++) {
    const exam = buildExam(oLevelAccountingMcqs as CourseMcq[], course, level);
    assert.equal(exam.length, level.questions);
    assert.equal(new Set(exam.map((x) => x.original)).size, exam.length);
    for (const x of exam) {
      assert.equal(x.q.options[x.q.answer], x.original.options[x.original.answer], "shuffling changed the right answer");
    }
  }
});
