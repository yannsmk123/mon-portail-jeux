import { keywordDrills } from "#shared/tutorial/keywordDrills";
import { tutorialLessons } from "#shared/tutorial/tutorialLessons";
import { rulePracticeLessons } from "#shared/tutorial/rulePracticeLessons";
export function findTutorialLesson(id) {
    if (typeof id !== "string") {
        return undefined;
    }
    return [...tutorialLessons, ...keywordDrills, ...rulePracticeLessons].find((lesson) => lesson.id === id);
}
//# sourceMappingURL=findTutorialLesson.js.map