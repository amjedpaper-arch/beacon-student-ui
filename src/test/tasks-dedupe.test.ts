import { dedupeTasks } from "@/components/tasks/useTasks";
import { sampleTasks } from "@/lib/tasks";

describe("dedupeTasks", () => {
  it("removes repeated copies of the same task", () => {
    const copy = { ...sampleTasks[0]!, id: "other-id" };
    expect(dedupeTasks([...sampleTasks, ...sampleTasks, copy])).toHaveLength(sampleTasks.length);
  });
});
