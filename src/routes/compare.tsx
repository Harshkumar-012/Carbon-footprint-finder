import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/carbon/Header";
import { ScenarioComparison } from "@/components/carbon/ScenarioComparison";
import { useCarbon } from "@/lib/store";
import { SavedScenarios } from "@/components/carbon/SavedScenarios";
import { Recommendations } from "@/components/carbon/Recommendations";

export const Route = createFileRoute("/compare")({
  head: () => ({ meta: [
    { title: "Compare Scenarios — CarbonLens" },
    { name: "description", content: "Compare your current lifestyle with a lower-impact scenario and see the CO₂e difference." },
    { property: "og:title", content: "Compare Scenarios — CarbonLens" },
    { property: "og:description", content: "Current vs lower-impact lifestyle emissions." },
  ] }),
  component: () => {
    const { current, scenarioB, factors } = useCarbon();
    return (
      <>
        <Header eyebrow="Step 3 · What if?" title="Compare Scenarios" description="Adjust Scenario B to see how lifestyle changes affect your weekly emissions. Changes recalculate instantly and are saved." />
        <ScenarioComparison current={current} scenarioB={scenarioB} factors={factors} />
        <div className="mt-6"><SavedScenarios current={current} scenarioB={scenarioB} factors={factors} /></div>
        <div className="mt-6"><Recommendations activities={scenarioB} /></div>
      </>
    );
  },
});
