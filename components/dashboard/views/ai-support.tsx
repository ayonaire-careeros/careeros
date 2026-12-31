"use client";

import { useState } from "react";
import { AI_TOOLS, type AiTool } from "@/constants/dashboard-copy";
import { DashIcon } from "@/components/dashboard/icons";
import { Bt } from "@/components/dashboard/parts";
import { ModalTitle, useWorkspace } from "@/components/dashboard/workspace-provider";

function AiTool({ tool }: { tool: AiTool }) {
  const [shown, setShown] = useState(false);
  return (
    <>
      <ModalTitle sub={tool.prompt}>{tool.title}</ModalTitle>
      <label className="ap-vh" htmlFor="ai-in">
        {tool.prompt}
      </label>
      <textarea id="ai-in" className="in" placeholder={`${tool.prompt}…`} />
      <div className="mf" style={{ marginTop: 12 }}>
        <Bt onClick={() => setShown(true)}>
          <DashIcon name="spark" size={16} /> Get suggestions
        </Bt>
      </div>
      {shown ? (
        <>
          <div className="out">{tool.output}</div>
          <p className="mut" style={{ marginTop: 8, fontSize: 13 }}>
            Sample output. Review and edit before using it.
          </p>
        </>
      ) : null}
    </>
  );
}

export const AiSupport = () => {
  const { openModal } = useWorkspace();
  return (
    <>
      <div className="hello">
        <div>
          <h2>A little help can make the next step easier</h2>
          <p>
            Use AI-powered support to work through your profile, project applications, pricing and
            client communication.
          </p>
        </div>
      </div>
      <div className="g g2">
        {AI_TOOLS.map((tool) => (
          <button
            type="button"
            key={tool.title}
            className="ai"
            onClick={() => openModal(<AiTool tool={tool} />)}
          >
            <span className="eico">
              <DashIcon name={tool.icon} />
            </span>
            <b>{tool.title}</b>
            <p>{tool.text}</p>
            <span style={{ color: "#C88D14", fontWeight: 600, fontSize: 14 }}>Open tool →</span>
          </button>
        ))}
      </div>
    </>
  );
};
