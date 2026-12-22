import { Float, Scene } from "./scene";

/* Every label below is taken from the tese.io role in the CV. */
const STEPS = [
  { name: "Tenant set up", state: "Done" },
  { name: "Users and roles", state: "Done" },
  { name: "ESG data collection", state: "Done" },
  { name: "Reporting frameworks", state: "In progress" },
  { name: "First reporting cycle", state: "Next" },
];
const LINKS = ["REST API", "JSON pipeline", "MCP, OAuth 2.1"];

const stateStyle = (state: string) =>
  state === "Done"
    ? "bg-ok-bg text-ok"
    : state === "In progress"
      ? "bg-warn-bg text-warn"
      : "bg-surface text-muted";

/** A client onboarding console with floating cards, tilted as a presentation scene. */
export function OnboardingScene() {
  return (
    <Scene className="pb-14 sm:pb-16">
      <div className="relative mr-8 sm:mr-14" style={{ transformStyle: "preserve-3d" }}>
        <div className="mock">
          <div className="mock-bar">
            <span>Client onboarding</span>
            <span className="flex gap-1.5">
              <i className="mock-line w-10" />
              <i className="mock-line w-6" />
            </span>
          </div>
          <div className="grid sm:grid-cols-[6.5rem_1fr]">
            <div className="hidden space-y-3 border-r border-rule p-4 sm:block">
              {[70, 55, 80, 45, 60, 50].map((w, i) => (
                <i key={i} className="mock-line block" style={{ width: `${w}%` }} />
              ))}
            </div>
            <div className="space-y-3 p-4">
              <div>
                <p className="text-[0.8rem] font-semibold">Onboarding plan</p>
                <i className="mock-line mt-2 block w-2/5" />
              </div>
              <ol className="divide-y divide-rule rounded-lg border border-rule">
                {STEPS.map((step, i) => (
                  <li
                    key={step.name}
                    className="flex items-center justify-between gap-3 px-3 py-2"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full border border-rule text-[0.65rem] font-medium">
                        {i + 1}
                      </span>
                      {step.name}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${stateStyle(step.state)}`}
                    >
                      {step.state}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <Float depth={70} className="-right-8 top-10 w-44 sm:-right-14 sm:w-48">
          <div className="mock shadow-float">
            <div className="mock-bar">Integrations</div>
            <ul className="divide-y divide-rule">
              {LINKS.map((link) => (
                <li
                  key={link}
                  className="flex items-center justify-between gap-2 px-3 py-2"
                >
                  <span className="font-medium">{link}</span>
                  <span className="size-1.5 rounded-full bg-ok" />
                </li>
              ))}
            </ul>
          </div>
        </Float>

        <Float depth={120} className="-bottom-10 left-6 sm:left-20">
          <div className="mock shadow-float flex items-center gap-3 px-3 py-2.5">
            <span className="grid size-7 place-items-center rounded-full bg-lime">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2.5 6.2 5 8.5l4.5-5"
                  stroke="#000"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>
              <span className="block font-semibold">ESG data collection</span>
              <span className="block text-[0.65rem] text-ok">Configured</span>
            </span>
          </div>
        </Float>
      </div>
    </Scene>
  );
}
