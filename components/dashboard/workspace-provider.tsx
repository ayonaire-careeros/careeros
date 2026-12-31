"use client";

import * as Dialog from "@radix-ui/react-dialog";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
} from "react";
import type { WorkspaceData } from "@/types/dashboard";
import {
  initialState,
  workspaceReducer,
  type WorkspaceAction,
  type WorkspaceState,
} from "./workspace-reducer";

interface WorkspaceApi {
  data: WorkspaceData;
  state: WorkspaceState;
  dispatch: Dispatch<WorkspaceAction>;
  // Short message at the bottom of the screen
  toast: (message: string) => void;
  // Show a dialog
  openModal: (body: ReactNode) => void;
  closeModal: () => void;
  // Whether the mobile sidebar is open
  navOpen: boolean;
  setNavOpen: (open: boolean) => void;
}

const WorkspaceContext = createContext<WorkspaceApi | null>(null);

const TOAST_MS = 2600;

export function useWorkspace(): WorkspaceApi {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used inside <WorkspaceProvider>");
  return ctx;
}

// Holds the workspace records, the dialog and the toast for every page inside one workspace
export const WorkspaceProvider = ({
  data,
  children,
}: {
  data: WorkspaceData;
  children: ReactNode;
}) => {
  const [state, dispatch] = useReducer(workspaceReducer, data, initialState);
  const [message, setMessage] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const [modal, setModal] = useState<ReactNode>(null);
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toast = useCallback((text: string) => {
    setMessage(text);
    setToastOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastOn(false), TOAST_MS);
  }, []);
  const openModal = useCallback((body: ReactNode) => setModal(body), []);
  const closeModal = useCallback(() => setModal(null), []);

  const api = useMemo<WorkspaceApi>(
    () => ({ data, state, dispatch, toast, openModal, closeModal, navOpen, setNavOpen }),
    [data, state, toast, openModal, closeModal, navOpen],
  );

  return (
    <WorkspaceContext.Provider value={api}>
      <div
        ref={setRoot}
        className={navOpen ? "ap-root nav" : "ap-root"}
        data-app={data.kind}
        data-workspace
      >
        {children}
        <Dialog.Root open={modal !== null} onOpenChange={(open) => !open && setModal(null)}>
          <Dialog.Portal container={root}>
            <Dialog.Overlay className="ap-md" />
            <Dialog.Content className="ap-mbox" aria-describedby={undefined}>
              <Dialog.Close className="ap-mx" aria-label="Close">
                ×
              </Dialog.Close>
              <div>{modal}</div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <div className={toastOn ? "ap-toast on" : "ap-toast"} role="status" aria-live="polite">
          {message}
        </div>
      </div>
    </WorkspaceContext.Provider>
  );
};

// Heading of a dialog; also its accessible name
export const ModalTitle = ({ children, sub }: { children: ReactNode; sub?: ReactNode }) => {
  return (
    <>
      <Dialog.Title asChild>
        <h3>{children}</h3>
      </Dialog.Title>
      {sub ? <p className="sub">{sub}</p> : null}
    </>
  );
};
